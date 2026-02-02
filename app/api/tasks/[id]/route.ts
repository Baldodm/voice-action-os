import { NextResponse } from "next/server";
import { prisma } from "../../../../lib/prisma";
import { getCurrentUserId } from "../../../../lib/auth";

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  const userId = await getCurrentUserId(request.headers);
  const body = await request.json();
  const task = await prisma.task.update({
    where: { id: params.id, userId },
    data: {
      status: body.status,
      title: body.title,
      priority: body.priority,
      dueAt: body.dueAt ? new Date(body.dueAt) : undefined,
    },
  });
  return NextResponse.json({ task });
}
