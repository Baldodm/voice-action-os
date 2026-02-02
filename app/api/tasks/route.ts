import { NextResponse } from "next/server";
import { prisma } from "../../../lib/prisma";
import { getCurrentUserId } from "../../../lib/auth";

export async function POST(request: Request) {
  const userId = await getCurrentUserId(request.headers);
  const body = await request.json();
  const task = await prisma.task.create({
    data: {
      userId,
      workspaceType: body.workspaceType,
      title: body.title,
      priority: body.priority ?? "p2",
      dueAt: body.dueAt ? new Date(body.dueAt) : undefined,
      sourceActionCardId: body.sourceActionCardId,
    },
  });
  return NextResponse.json({ task });
}

export async function GET(request: Request) {
  const userId = await getCurrentUserId(request.headers);
  const { searchParams } = new URL(request.url);
  const workspaceType = searchParams.get("workspace");
  const tasks = await prisma.task.findMany({
    where: { userId, ...(workspaceType ? { workspaceType } : {}) },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json({ tasks });
}
