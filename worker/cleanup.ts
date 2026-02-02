import { prisma } from "../lib/prisma";
import { deleteObject } from "../lib/storage";

async function cleanupExpiredAudio() {
  const now = new Date();
  const expired = await prisma.actionCard.findMany({
    where: { audioExpiresAt: { lte: now }, audioObjectKey: { not: null } },
  });

  for (const card of expired) {
    if (card.audioObjectKey) {
      await deleteObject(card.audioObjectKey);
    }
    await prisma.actionCard.update({
      where: { id: card.id },
      data: { audioObjectKey: null },
    });
  }

  console.info(`[cleanup] deleted ${expired.length} expired audio objects`);
}

cleanupExpiredAudio()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
