import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

const ticketSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  subject: z.string().min(3).max(160),
  message: z.string().min(10).max(2000),
});

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ tickets: [] });
  const tickets = await prisma.supportTicket.findMany({
    where: user.role === "ADMIN" ? {} : { userId: user.id },
    orderBy: { createdAt: "desc" },
    take: 50,
  });
  return NextResponse.json({ tickets });
}

export async function POST(req: Request) {
  try {
    const user = await getCurrentUser();
    const body = await req.json();
    const parsed = ticketSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Please complete all fields." },
        { status: 400 }
      );
    }

    const ticket = await prisma.supportTicket.create({
      data: {
        userId: user?.id ?? null,
        name: parsed.data.name.trim(),
        email: parsed.data.email.trim().toLowerCase(),
        subject: parsed.data.subject.trim(),
        message: parsed.data.message.trim(),
      },
    });

    return NextResponse.json({ ticket, message: "Support ticket submitted." }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to submit support ticket." }, { status: 500 });
  }
}
