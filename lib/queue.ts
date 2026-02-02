import { prisma } from "./prisma";

export async function enqueueTranscription(actionCardId: string) {
  return prisma.transcriptionJob.create({
    data: {
      actionCardId,
    },
  });
}

export async function claimNextJob() {
  const job = await prisma.transcriptionJob.findFirst({
    where: { status: "pending" },
    orderBy: { createdAt: "asc" },
  });
  if (!job) return null;
  return prisma.transcriptionJob.update({
    where: { id: job.id },
    data: { status: "processing", attempts: { increment: 1 } },
  });
}

export async function completeJob(id: string) {
  return prisma.transcriptionJob.update({
    where: { id },
    data: { status: "done" },
  });
}

export async function failJob(id: string, error: string) {
  return prisma.transcriptionJob.update({
    where: { id },
    data: { status: "error", lastError: error },
  });
}
