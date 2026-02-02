import { prisma } from "../lib/prisma";

async function main() {
  const user = await prisma.user.upsert({
    where: { email: "demo@example.com" },
    create: {
      email: "demo@example.com",
      name: "Demo User",
      uiLanguage: "it",
      plan: "FREE",
      workspaces: {
        create: [
          { type: "personal", enabled: true },
          { type: "work", enabled: true },
          { type: "study", enabled: false },
        ],
      },
      profiles: {
        create: [
          { workspaceType: "personal", roleCustom: "Founder" },
          { workspaceType: "work", roleCustom: "Product" },
        ],
      },
    },
    update: {},
  });

  await prisma.actionCard.create({
    data: {
      userId: user.id,
      workspaceType: "personal",
      status: "ready",
      contextTag: "today",
      transcriptText: "Mock transcript",
      outputA: "Mock output A",
    },
  });

  await prisma.task.create({
    data: {
      userId: user.id,
      workspaceType: "personal",
      title: "Invia recap",
      priority: "p1",
      status: "today",
    },
  });
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
