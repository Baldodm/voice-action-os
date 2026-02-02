import { Plan } from "@prisma/client";

export const FREE_AUDIO_PER_DAY = 3;
export const FREE_MAX_DURATION_SEC = 30;
export const FREE_EXPAND_PER_DAY = 1;
export const FREE_REWARDED_PER_DAY = 1;

export function canCreateAudio({
  plan,
  audioCount,
  durationSec,
}: {
  plan: Plan;
  audioCount: number;
  durationSec: number;
}): { allowed: boolean; reason?: string } {
  if (plan !== Plan.FREE) return { allowed: true };
  if (durationSec > FREE_MAX_DURATION_SEC) {
    return { allowed: false, reason: "FREE_MAX_DURATION" };
  }
  if (audioCount >= FREE_AUDIO_PER_DAY) {
    return { allowed: false, reason: "FREE_AUDIO_LIMIT" };
  }
  return { allowed: true };
}

export function canGenerateOutputA({
  plan,
  interstitialShown,
}: {
  plan: Plan;
  interstitialShown: boolean;
}): { allowed: boolean; reason?: string } {
  if (plan !== Plan.FREE) return { allowed: true };
  if (!interstitialShown) return { allowed: false, reason: "INTERSTITIAL_REQUIRED" };
  return { allowed: true };
}

export function canGenerateOutputB({
  plan,
  expandCount,
  rewardedAdsUsed,
  rewardedCompleted,
}: {
  plan: Plan;
  expandCount: number;
  rewardedAdsUsed: number;
  rewardedCompleted: boolean;
}): { allowed: boolean; reason?: string; useRewarded?: boolean } {
  if (plan !== Plan.FREE) return { allowed: true };
  if (expandCount < FREE_EXPAND_PER_DAY) {
    return { allowed: true };
  }
  if (rewardedAdsUsed < FREE_REWARDED_PER_DAY && rewardedCompleted) {
    return { allowed: true, useRewarded: true };
  }
  return { allowed: false, reason: "EXPAND_LIMIT" };
}
