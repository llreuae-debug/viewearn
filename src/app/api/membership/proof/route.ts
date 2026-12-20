import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSession, generateCode } from "@/lib/auth";
import { PaymentMethod } from "@prisma/client";

const proofSchema = z.object({
  role: z.enum(["PUBLISHER", "ADVERTISER"]).default("PUBLISHER"),
  registeredEmail: z.string().email("A valid registered email ID is required."),
  method: z.nativeEnum(PaymentMethod),
  gatewayTxnId: z.string().min(4, "Enter a valid Transaction ID / TID.").max(80),
  amountPkr: z.coerce.number().min(1000, "Amount must match the Rs. 1,000 registration fee."),
  payerName: z.string().min(2, "Sender name is required.").max(100),
  payerAccount: z.string().min(6, "Sender account/mobile number is required.").max(60),
  paymentDate: z.string().min(1),
  proofUrl: z.string().optional().default(""),
});

export async function POST(req: Request) {
  try {
    const session = await getSession();
    const body = await req.json();
    const parsed = proofSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid payment proof details." },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const paymentReference = generateCode("VE-REG-", 6);
    const emailSnapshot = (session?.email || d.registeredEmail).toLowerCase().trim();

    if (process.env.DATABASE_URL && session && !session.userId.startsWith("google:") && !session.userId.startsWith("preview:")) {
      try {
        const dup = await prisma.membershipPayment.findUnique({
          where: { gatewayTxnId: d.gatewayTxnId.trim() },
        });
        if (dup) {
          return NextResponse.json(
            { error: "This Transaction ID has already been submitted. Duplicate proofs are not allowed." },
            { status: 409 }
          );
        }

        const record = await prisma.membershipPayment.create({
          data: {
            userId: session.userId,
            role: d.role,
            registeredEmailSnapshot: emailSnapshot,
            paymentReference,
            amountPkr: d.amountPkr,
            method: d.method,
            gateway: "MANUAL",
            gatewayTxnId: d.gatewayTxnId.trim(),
            payerName: d.payerName.trim(),
            payerAccount: d.payerAccount.trim(),
            proofUrl: d.proofUrl || null,
          },
        });

        return NextResponse.json(
          {
            ok: true,
            payment: record,
            paymentReference,
            registeredEmail: emailSnapshot,
            status: "UNDER_REVIEW",
          },
          { status: 201 }
        );
      } catch (dbErr) {
        console.warn("Membership proof DB fallback:", dbErr);
      }
    }

    return NextResponse.json(
      {
        ok: true,
        paymentReference,
        registeredEmail: emailSnapshot,
        status: "UNDER_REVIEW",
        gatewayTxnId: d.gatewayTxnId.trim(),
        role: d.role,
        note: "Preview logged. Connect PostgreSQL DATABASE_URL on Hostinger for permanent storage.",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Membership proof error:", err);
    return NextResponse.json({ error: "Could not submit payment proof." }, { status: 500 });
  }
}
