import { prisma } from "./prisma";
import { startOfDay } from "date-fns";

export async function getUsageForToday(userId: string, now = new Date()) {
  const date = startOfDay(now);
  return prisma.userUsageDaily.upsert({
    where: { userId_date: { userId, date } },
    create: { userId, date },
    update: {},
  });
}

export async function incrementAudioCount(userId: string) {
  const usage = await getUsageForToday(userId);
  return prisma.userUsageDaily.update({
    where: { id: usage.id },
    data: { audioCount: { increment: 1 } },
  });
}

export async function incrementExpandCount(userId: string) {
  const usage = await getUsageForToday(userId);
  return prisma.userUsageDaily.update({
    where: { id: usage.id },
    data: { expandCount: { increment: 1 } },
  });
}

export async function incrementRewardedUsed(userId: string) {
  const usage = await getUsageForToday(userId);
  return prisma.userUsageDaily.update({
    where: { id: usage.id },
    data: { rewardedAdsUsed: { increment: 1 } },
  });
}

export async function incrementInterstitialShown(userId: string) {
  const usage = await getUsageForToday(userId);
  return prisma.userUsageDaily.update({
    where: { id: usage.id },
    data: { interstitialsShown: { increment: 1 } },
  });
}
