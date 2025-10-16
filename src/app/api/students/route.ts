import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { z } from "zod";

const StudentSchema = z.object({
  name: z.string().min(1, "Имя обязательно"),
  email: z.string().email("Неверный email"),
  groupName: z.string().optional().nullable(),
});

export async function GET() {
  try {
    const students = await prisma.student.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json({ ok: true, data: students });
  } catch (error) {
    return NextResponse.json(
      { ok: false, error: String(error) },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const parsed = StudentSchema.safeParse(json);

    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const created = await prisma.student.create({
      data: {
        name: parsed.data.name,
        email: parsed.data.email,
        groupName: parsed.data.groupName ?? null,
      },
    });

    return NextResponse.json({ ok: true, data: created }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { ok: false, error: String(error) },
      { status: 500 }
    );
  }
}



