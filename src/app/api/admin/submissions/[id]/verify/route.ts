import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireAdmin, generateCode } from "@/lib/auth";
import {
  calculateCampaignChargePkr,
  calculatePlatformMarginPkr,
  calculateRewardPkr,
} from "@/lib/calculations";
import { recordAuditLog } from "@/lib/audit";
import {
  CampaignStatus,
  ReferralStatus,
  SubmissionStatus,
  TransactionStatus,
  TransactionType,
  VerificationMethod,
  VerificationStatus,
} from "@prisma/client";

const verifySchema = z.object({
  status: z.nativeEnum(SubmissionStatus),
  eligibleViews: z.coerce.number().int().min(0).max(500_000_000),
  reportedViews: z.coerce.number().int().min(0).max(500_000_000).optional(),
  method: z.nativeEnum(VerificationMethod).default(VerificationMethod.MANUAL_ADMIN),
  notes: z.string().max(1000).optional().default(""),
  fraudIndicators: z.array(z.string()).optional().default([]),
});

export async function POST(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const admin = await requireAdmin();
    const { id } = await context.params;
    const body = await req.json();
    const parsed = verifySchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid verification payload." },
        { status: 400 }
      );
    }

    const d = parsed.data;

    const result = await prisma.$transaction(async (tx) => {
      const submission = await tx.submission.findUnique({
        where: { id },
        include: {
          campaign: true,
          user: { include: { wallet: true } },
        },
      });

      if (!submission) {
        throw new Error("NOT_FOUND");
      }

      const campaign = submission.campaign;
      const wallet = submission.user.wallet;
      if (!wallet) {
        throw new Error("WALLET_MISSING");
      }

      // Compute incremental unpaid eligible views (anti-double-pay rule)
      let deltaViews = 0;
      let rewardDeltaPkr = 0;
      let chargeDeltaPkr = 0;
      let marginDeltaPkr = 0;
      let budgetCapped = false;
      let campaignAutoPaused = false;

      if (d.status === SubmissionStatus.APPROVED) {
        const cappedTotalEligible = Math.min(d.eligibleViews, campaign.maxPayableViewsPerPost);
        const rawDeltaViews = Math.max(0, cappedTotalEligible - submission.paidViews);

        if (rawDeltaViews > 0) {
          const remainingBudget = Math.max(0, campaign.budgetPkr - campaign.spentPkr);
          const maxViewsByBudget =
            campaign.campaignChargePerMillion > 0
              ? Math.floor((remainingBudget / campaign.campaignChargePerMillion) * 1_000_000)
              : rawDeltaViews;

          if (rawDeltaViews > maxViewsByBudget) {
            deltaViews = Math.max(0, maxViewsByBudget);
            budgetCapped = true;
          } else {
            deltaViews = rawDeltaViews;
          }

          rewardDeltaPkr = calculateRewardPkr(deltaViews, campaign.promoterRewardPerMillion);
          chargeDeltaPkr = calculateCampaignChargePkr(deltaViews, campaign.campaignChargePerMillion);
          marginDeltaPkr = calculatePlatformMarginPkr(deltaViews, campaign.platformMarginPerMillion);

          // Ensure charge never exceeds remaining budget due to rounding
          if (chargeDeltaPkr > remainingBudget) {
            chargeDeltaPkr = remainingBudget;
          }
        }
      }

      const newVerifiedViews =
        d.status === SubmissionStatus.APPROVED
          ? Math.max(submission.verifiedViews, submission.paidViews + deltaViews)
          : submission.verifiedViews;
      const newPaidViews = submission.paidViews + deltaViews;

      // Update submission
      const updatedSubmission = await tx.submission.update({
        where: { id: submission.id },
        data: {
          status: d.status,
          verifiedViews: newVerifiedViews,
          paidViews: newPaidViews,
          rewardEarnedPkr: { increment: rewardDeltaPkr },
          campaignChargePkr: { increment: chargeDeltaPkr },
          platformMarginPkr: { increment: marginDeltaPkr },
          adminNotes: d.notes || submission.adminNotes,
          fraudFlags: d.fraudIndicators.length > 0 ? d.fraudIndicators : submission.fraudFlags,
        },
      });

      // Record verification history entry
      await tx.viewVerification.create({
        data: {
          submissionId: submission.id,
          verifiedById: admin.id,
          method: d.method,
          previousViews: submission.verifiedViews,
          reportedViews: d.reportedViews ?? d.eligibleViews,
          eligibleViews: newVerifiedViews,
          deltaViews,
          rewardCreditedPkr: rewardDeltaPkr,
          fraudIndicators: d.fraudIndicators,
          notes:
            d.notes ||
            (budgetCapped
              ? "Verified and capped to remaining campaign budget."
              : "Admin verification recorded."),
          status:
            d.status === SubmissionStatus.APPROVED
              ? VerificationStatus.VERIFIED
              : d.status === SubmissionStatus.FLAGGED
              ? VerificationStatus.FLAGGED
              : VerificationStatus.REJECTED,
        },
      });

      // Update campaign spend and auto-stop on budget exhausted OR target views reached
      if (deltaViews > 0 || chargeDeltaPkr > 0) {
        const newSpent = Math.round((campaign.spentPkr + chargeDeltaPkr) * 100) / 100;
        const newTotalViews = campaign.verifiedViewsTotal + deltaViews;
        const hitBudget = campaign.autoStopOnBudget && newSpent >= campaign.budgetPkr;
        const hitTarget = campaign.autoStopOnTarget && newTotalViews >= campaign.targetViews;
        campaignAutoPaused = hitBudget || hitTarget;

        const nextStatus = hitTarget
          ? CampaignStatus.AUTO_STOPPED_TARGET
          : hitBudget
          ? CampaignStatus.AUTO_PAUSED_BUDGET
          : undefined;

        await tx.campaign.update({
          where: { id: campaign.id },
          data: {
            spentPkr: newSpent,
            verifiedViewsTotal: { increment: deltaViews },
            ...(nextStatus
              ? {
                  status: nextStatus,
                  stoppedReason: hitTarget
                    ? "Auto-stopped: target verified views reached."
                    : "Auto-paused: approved campaign budget exhausted.",
                }
              : {}),
          },
        });

        if (nextStatus) {
          await tx.campaignStatusHistory.create({
            data: {
              campaignId: campaign.id,
              fromStatus: campaign.status,
              toStatus: nextStatus,
              actorEmail: "system",
              reason: hitTarget
                ? `Target views reached (${newTotalViews.toLocaleString("en-PK")} / ${campaign.targetViews.toLocaleString("en-PK")})`
                : `Campaign budget exhausted (Rs. ${newSpent} / Rs. ${campaign.budgetPkr})`,
            },
          });
        }
      }

      // Update promoter wallet & record transaction
      const estInitialPending = calculateRewardPkr(
        Math.min(submission.initialViews, campaign.maxPayableViewsPerPost),
        campaign.promoterRewardPerMillion
      );
      const pendingDecrement =
        submission.status === SubmissionStatus.UNDER_REVIEW
          ? Math.min(wallet.pendingEarningsPkr, estInitialPending)
          : 0;

      if (rewardDeltaPkr > 0 || pendingDecrement > 0) {
        const updatedWallet = await tx.wallet.update({
          where: { id: wallet.id },
          data: {
            totalEarningsPkr: { increment: rewardDeltaPkr },
            approvedEarningsPkr: { increment: rewardDeltaPkr },
            withdrawableBalancePkr: { increment: rewardDeltaPkr },
            pendingEarningsPkr: { decrement: pendingDecrement },
          },
        });

        if (rewardDeltaPkr > 0) {
          await tx.transaction.create({
            data: {
              referenceId: generateCode("TXN-", 8),
              userId: submission.userId,
              walletId: wallet.id,
              type: TransactionType.CAMPAIGN_REWARD,
              amountPkr: rewardDeltaPkr,
              balanceAfterPkr: updatedWallet.withdrawableBalancePkr,
              status: TransactionStatus.COMPLETED,
              description: `Verified ${deltaViews.toLocaleString("en-PK")} eligible views on ${campaign.title}`,
              submissionId: submission.id,
              metadata: {
                campaignId: campaign.id,
                deltaViews,
                ratePerMillion: campaign.promoterRewardPerMillion,
                campaignChargePkr: chargeDeltaPkr,
                platformMarginPkr: marginDeltaPkr,
              },
            },
          });
        }
      }

      // If this user was referred and referral is still REGISTERED, approve & pay referrer bonus
      if (d.status === SubmissionStatus.APPROVED && rewardDeltaPkr > 0) {
        const referral = await tx.referral.findUnique({
          where: { referredUserId: submission.userId },
          include: { referrer: { include: { wallet: true } } },
        });
        if (referral && referral.status === ReferralStatus.REGISTERED && referral.referrer.wallet) {
          const settings = await tx.platformSetting.findUnique({ where: { id: "default" } });
          const bonus = settings?.referralBonusPkr ?? referral.bonusAmountPkr ?? 250;
          if (bonus > 0) {
            const refWallet = await tx.wallet.update({
              where: { id: referral.referrer.wallet.id },
              data: {
                totalEarningsPkr: { increment: bonus },
                approvedEarningsPkr: { increment: bonus },
                withdrawableBalancePkr: { increment: bonus },
              },
            });
            await tx.referral.update({
              where: { id: referral.id },
              data: { status: ReferralStatus.PAID, bonusAmountPkr: bonus, paidAt: new Date() },
            });
            await tx.transaction.create({
              data: {
                referenceId: generateCode("TXN-", 8),
                userId: referral.referrerId,
                walletId: refWallet.id,
                type: TransactionType.REFERRAL_BONUS,
                amountPkr: bonus,
                balanceAfterPkr: refWallet.withdrawableBalancePkr,
                status: TransactionStatus.COMPLETED,
                description: `Referral bonus credited — ${submission.user.fullName} completed first verified campaign`,
              },
            });
          }
        }
      }

      return {
        submission: updatedSubmission,
        deltaViews,
        rewardDeltaPkr,
        chargeDeltaPkr,
        marginDeltaPkr,
        budgetCapped,
        campaignAutoPaused,
      };
    });

    await recordAuditLog({
      actorId: admin.id,
      actorEmail: admin.email,
      actorRole: admin.role,
      action: "VERIFY_SUBMISSION_VIEWS",
      entityType: "Submission",
      entityId: id,
      details: {
        status: d.status,
        deltaViews: result.deltaViews,
        rewardDeltaPkr: result.rewardDeltaPkr,
        budgetCapped: result.budgetCapped,
        campaignAutoPaused: result.campaignAutoPaused,
      },
    });

    return NextResponse.json(result);
  } catch (err) {
    if (err instanceof Error && (err.message === "UNAUTHORIZED" || err.message === "FORBIDDEN")) {
      return NextResponse.json({ error: "Admin access required." }, { status: 403 });
    }
    if (err instanceof Error && err.message === "NOT_FOUND") {
      return NextResponse.json({ error: "Submission not found." }, { status: 404 });
    }
    console.error("Verify submission error:", err);
    return NextResponse.json({ error: "Failed to verify submission." }, { status: 500 });
  }
}
