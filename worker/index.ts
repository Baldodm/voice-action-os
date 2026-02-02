import { prisma } from "../lib/prisma";
import { claimNextJob, completeJob, failJob } from "../lib/queue";
import { MockSTTProvider } from "../lib/stt";
import { generateOutputA } from "../lib/outputGenerator";
import { canGenerateOutputA } from "../lib/limits";

const stt = new MockSTTProvider();

async function processJob() {
  const job = await claimNextJob();
  if (!job) return;

  try {
    const actionCard = await prisma.actionCard.findUnique({ where: { id: job.actionCardId } });
    if (!actionCard) throw new Error("ActionCard not found");

    const user = await prisma.user.findUnique({ where: { id: actionCard.userId } });
    if (!user) throw new Error("User not found");

    const transcript = await stt.transcribe(actionCard.audioObjectKey ?? "");
    const allowOutputA = canGenerateOutputA({
      plan: user.plan,
      interstitialShown: true,
    });

    const outputA = allowOutputA.allowed
      ? generateOutputA({ transcript: transcript.text, language: user.uiLanguage as "it" | "en" | "es" })
      : null;

    await prisma.actionCard.update({
      where: { id: actionCard.id },
      data: {
        transcriptText: transcript.text,
        transcriptLanguage: transcript.language,
        outputA,
        status: "ready",
      },
    });

    await completeJob(job.id);
  } catch (error) {
    await failJob(job.id, (error as Error).message);
    await prisma.actionCard.update({
      where: { id: job.actionCardId },
      data: { status: "error" },
    });
  }
}

async function loop() {
  while (true) {
    await processJob();
    await new Promise((resolve) => setTimeout(resolve, 1500));
  }
}

loop();
