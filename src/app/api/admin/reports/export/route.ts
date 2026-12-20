import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

function csvEscape(val: unknown): string {
  const s = String(val ?? "");
  if (s.includes(",") || s.includes('"') || s.includes("\n")) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

export async function GET(req: Request) {
  try {
    await requireAdmin();
    const { searchParams } = new URL(req.url);
    const type = searchParams.get("type") || "financial";

    let headers: string[] = [];
    let rows: unknown[][] = [];
    let filename = `viewearn-${type}-report.csv`;

    if (type === "submissions") {
      const subs = await prisma.submission.findMany({
        include: {
          user: { select: { promoterId: true, fullName: true, email: true } },
          campaign: { select: { title: true, brandName: true } },
        },
        orderBy: { createdAt: "desc" },
      });
      headers = [
        "Submission Code",
        "Promoter ID",
        "Promoter Name",
        "Campaign",
        "Platform",
        "Post URL",
        "Initial Views",
        "Verified Views",
        "Paid Views",
        "Promoter Reward (PKR)",
        "Campaign Charge (PKR)",
        "Platform Margin (PKR)",
        "Status",
        "Fraud Score",
        "Created At",
      ];
      rows = subs.map((s) => [
        s.submissionCode,
        s.user.promoterId,
        s.user.fullName,
        s.campaign.title,
        s.platform,
        s.postUrl,
        s.initialViews,
        s.verifiedViews,
        s.paidViews,
        s.rewardEarnedPkr,
        s.campaignChargePkr,
        s.platformMarginPkr,
        s.status,
        s.fraudScore,
        s.createdAt.toISOString(),
      ]);
    } else if (type === "withdrawals") {
      const wds = await prisma.withdrawal.findMany({
        include: { user: { select: { promoterId: true, fullName: true, email: true } } },
        orderBy: { createdAt: "desc" },
      });
      headers = [
        "Transaction Ref",
        "Promoter ID",
        "Promoter Name",
        "Method",
        "Account Holder",
        "Account Number",
        "Bank Name",
        "Amount (PKR)",
        "Status",
        "Admin Note",
        "Created At",
      ];
      rows = wds.map((w) => [
        w.transactionRef,
        w.user.promoterId,
        w.user.fullName,
        w.method,
        w.accountHolderName,
        w.accountNumber,
        w.bankName || "",
        w.amountPkr,
        w.status,
        w.adminNote || "",
        w.createdAt.toISOString(),
      ]);
    } else if (type === "members") {
      const users = await prisma.user.findMany({
        include: { wallet: true },
        orderBy: { createdAt: "desc" },
      });
      headers = [
        "Promoter ID",
        "Full Name",
        "Email",
        "Mobile",
        "City",
        "Role",
        "Status",
        "Total Earnings (PKR)",
        "Withdrawable Balance (PKR)",
        "Total Withdrawals (PKR)",
        "Joined At",
      ];
      rows = users.map((u) => [
        u.promoterId,
        u.fullName,
        u.email,
        u.mobileNumber,
        u.city,
        u.role,
        u.status,
        u.wallet?.totalEarningsPkr ?? 0,
        u.wallet?.withdrawableBalancePkr ?? 0,
        u.wallet?.totalWithdrawalsPkr ?? 0,
        u.createdAt.toISOString(),
      ]);
    } else {
      // Financial report by campaign
      const campaigns = await prisma.campaign.findMany({
        include: { submissions: true },
        orderBy: { createdAt: "desc" },
      });
      headers = [
        "Campaign Title",
        "Brand",
        "Status",
        "Budget (PKR)",
        "Spent (PKR)",
        "Remaining Budget (PKR)",
        "Verified Views",
        "Promoter Payouts (PKR)",
        "Platform Margin (PKR)",
        "Rate / 1M Charge (PKR)",
        "Rate / 1M Promoter (PKR)",
      ];
      rows = campaigns.map((c) => {
        const payout = c.submissions.reduce((s, x) => s + x.rewardEarnedPkr, 0);
        const margin = c.submissions.reduce((s, x) => s + x.platformMarginPkr, 0);
        return [
          c.title,
          c.brandName,
          c.status,
          c.budgetPkr,
          c.spentPkr,
          Math.max(0, c.budgetPkr - c.spentPkr),
          c.verifiedViewsTotal,
          payout,
          margin,
          c.campaignChargePerMillion,
          c.promoterRewardPerMillion,
        ];
      });
    }

    // Add UTF-8 BOM so Microsoft Excel opens Pakistani Rupee & UTF-8 cleanly
    const csv =
      "\uFEFF" +
      [headers.map(csvEscape).join(","), ...rows.map((r) => r.map(csvEscape).join(","))].join("\n");

    return new NextResponse(csv, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="${filename}"`,
      },
    });
  } catch (err) {
    if (err instanceof Error && (err.message === "UNAUTHORIZED" || err.message === "FORBIDDEN")) {
      return NextResponse.json({ error: "Admin access required." }, { status: 403 });
    }
    return NextResponse.json({ error: "Failed to export report." }, { status: 500 });
  }
}
