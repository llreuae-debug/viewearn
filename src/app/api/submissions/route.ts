import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireAuth, generateCode } from "@/lib/auth";
import { normalizePostUrl, runFraudHeuristics, calculateRewardPkr, isSafeExternalUrl } from "@/lib/calculations";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { recordAuditLog } from "@/lib/audit";
import { CampaignStatus, SocialPlatform, SubmissionStatus, VerificationMethod, VerificationStatus } from "@prisma/client";

const submitSchema = z.object({
  campaignId: z.string().min(1, "Please select a campaign"),
  platform: z.nativeEnum(SocialPlatform),
  postUrl: z.string().url("Please enter a valid published post URL"),
  socialUsername: z.string().min(2, "Enter your social media username").max(80),
  screenshotUrl: z.string().optional().default(""),
  initialViews: z.coerce.number().int().min(0).max(500_000_000),
  publishedAt: z.string().min(1, "Publication date is required"),
  notes: z.string().max(1000).optional().default(""),
});

export async function GET(req: Request) {
  try {
    const user = await requireAuth();
    const { searchParams } = new URL(req.url);
    const scope = searchParams.get("scope");
    const statusFilter = searchParams.get("status") as SubmissionStatus | null;

    const isAdminScope = user.role === "ADMIN" && scope === "all";

    const submissions = await prisma.submission.findMany({
      where: {
        ...(isAdminScope ? {} : { userId: user.id }),
        ...(statusFilter ? { status: statusFilter } : {}),
      },
      include: {
        campaign: {
          select: {
            id: true,
            title: true,
            brandName: true,
            promoterRewardPerMillion: true,
            campaignChargePerMillion: true,
            platformMarginPerMillion: true,
            maxPayableViewsPerPost: true,
            budgetPkr: true,
            spentPkr: true,
            status: true,
          },
        },
        user: {
          select: {
            id: true,
            fullName: true,
            email: true,
            promoterId: true,
          },
        },
        verifications: {
          orderBy: { createdAt: "desc" },
          take: 5,
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ submissions });
  } catch (err) {
    if (err instanceof Error && err.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ error: "Failed to fetch submissions." }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const user = await requireAuth();
    const ip = getClientIp(req);
    const rl = checkRateLimit(`submit:${user.id}`, 15, 60_000);
    if (!rl.allowed) {
      return NextResponse.json(
        { error: "Submission rate limit reached. Please wait a minute before submitting again." },
        { status: 429 }
      );
    }

    const body = await req.json();
    const parsed = submitSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid submission fields." },
        { status: 400 }
      );
    }

    const d = parsed.data;
    if (!isSafeExternalUrl(d.postUrl)) {
      return NextResponse.json(
        { error: "Post URL must be a valid public HTTP/HTTPS social media link." },
        { status: 400 }
      );
    }
    const campaign = await prisma.campaign.findUnique({ where: { id: d.campaignId } });
    if (!campaign) {
      return NextResponse.json({ error: "Selected campaign does not exist." }, { status: 404 });
    }
    if (campaign.status !== CampaignStatus.ACTIVE) {
      return NextResponse.json(
        { error: "This campaign is not currently active for new submissions." },
        { status: 400 }
      );
    }
    if (campaign.spentPkr >= campaign.budgetPkr) {
      return NextResponse.json(
        { error: "This campaign's approved budget has been exhausted." },
        { status: 400 }
      );
    }
    if (!campaign.allowedPlatforms.includes(d.platform)) {
      return NextResponse.json(
        { error: `Platform ${d.platform} is not enabled for this campaign.` },
        { status: 400 }
      );
    }

    // Duplicate URL prevention
    const normalizedUrl = normalizePostUrl(d.postUrl);
    const duplicate = await prisma.submission.findUnique({
      where: { normalizedUrl },
    });
    if (duplicate) {
      return NextResponse.json(
        {
          error:
            "Duplicate post URL detected. This published link has already been submitted and cannot be rewarded twice.",
        },
        { status: 409 }
      );
    }

    const publishedDate = new Date(d.publishedAt);
    const { fraudScore, fraudFlags } = runFraudHeuristics({
      postUrl: d.postUrl,
      platform: d.platform,
      initialViews: d.initialViews,
      publishedAt: publishedDate,
    });

    const initialStatus = fraudScore >= 60 ? SubmissionStatus.FLAGGED : SubmissionStatus.UNDER_REVIEW;
    const estimatedPendingPkr = calculateRewardPkr(
      Math.min(d.initialViews, campaign.maxPayableViewsPerPost),
      campaign.promoterRewardPerMillion
    );

    const submission = await prisma.$transaction(async (tx) => {
      const created = await tx.submission.create({
        data: {
          submissionCode: generateCode("SUB-", 6),
          userId: user.id,
          campaignId: campaign.id,
          platform: d.platform,
          postUrl: d.postUrl.trim(),
          normalizedUrl,
          socialUsername: d.socialUsername.trim(),
          screenshotUrl: d.screenshotUrl || null,
          initialViews: d.initialViews,
          publishedAt: publishedDate,
          notes: d.notes || null,
          status: initialStatus,
          fraudScore,
          fraudFlags,
        },
        include: { campaign: true },
      });

      await tx.viewVerification.create({
        data: {
          submissionId: created.id,
          method: VerificationMethod.AUTOMATED_FRAUD_CHECK,
          previousViews: 0,
          reportedViews: d.initialViews,
          eligibleViews: 0,
          deltaViews: 0,
          rewardCreditedPkr: 0,
          fraudIndicators: fraudFlags,
          notes:
            fraudFlags.length > 0
              ? `Automated screening flagged submission (risk score ${fraudScore}/100).`
              : `Initial submission queued for admin view verification (risk score ${fraudScore}/100).`,
          status: fraudScore >= 60 ? VerificationStatus.FLAGGED : VerificationStatus.VERIFIED,
        },
      });

      // Track estimated pending earnings separately (never withdrawable until verified)
      if (user.wallet && estimatedPendingPkr > 0 && initialStatus === SubmissionStatus.UNDER_REVIEW) {
        await tx.wallet.update({
          where: { id: user.wallet.id },
          data: { pendingEarningsPkr: { increment: estimatedPendingPkr } },
        });
      }

      return created;
    });

    await recordAuditLog({
      actorId: user.id,
      actorEmail: user.email,
      actorRole: user.role,
      action: "SUBMIT_PROMOTIONAL_POST",
      entityType: "Submission",
      entityId: submission.id,
      details: {
        campaignId: campaign.id,
        platform: d.platform,
        initialViews: d.initialViews,
        fraudScore,
      },
      ipAddress: ip,
    });

    return NextResponse.json(
      {
        submission,
        statusLabel: initialStatus === SubmissionStatus.FLAGGED ? "Flagged for Verification" : "Under Review",
        message:
          initialStatus === SubmissionStatus.FLAGGED
            ? "Post submitted and flagged for additional verification review."
            : "Post submitted successfully. Status: Under Review.",
      },
      { status: 201 }
    );
  } catch (err) {
    if (err instanceof Error && err.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Please log in to submit a post." }, { status: 401 });
    }
    console.error("Submit post error:", err);
    return NextResponse.json({ error: "Failed to submit promotional post." }, { status: 500 });
  }
}
