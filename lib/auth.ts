import { prisma } from "./prisma";

export async function getCurrentUserId(headers: Headers): Promise<string> {
  const headerId = headers.get("x-user-id");
  if (headerId) return headerId;
  const fallback = process.env.DEV_USER_ID;
  if (fallback) return fallback;
  const existing = await prisma.user.findFirst();
  if (!existing) {
    const user = await prisma.user.create({
      data: {
        name: "Demo User",
        email: "demo@example.com",
        uiLanguage: "it",
      },
    });
    return user.id;
  }
  return existing.id;
}
