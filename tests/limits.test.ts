import { describe, it, expect } from "vitest";
import { Plan } from "@prisma/client";
import { canCreateAudio, canGenerateOutputA, canGenerateOutputB } from "../lib/limits";
import { getAudioRetentionExpiry } from "../lib/retention";

describe("free plan limits", () => {
  it("blocks fourth audio", () => {
    const result = canCreateAudio({ plan: Plan.FREE, audioCount: 3, durationSec: 10 });
    expect(result.allowed).toBe(false);
    expect(result.reason).toBe("FREE_AUDIO_LIMIT");
  });

  it("blocks long audio", () => {
    const result = canCreateAudio({ plan: Plan.FREE, audioCount: 0, durationSec: 31 });
    expect(result.allowed).toBe(false);
    expect(result.reason).toBe("FREE_MAX_DURATION");
  });

  it("allows pro audio without limits", () => {
    const result = canCreateAudio({ plan: Plan.PRO, audioCount: 999, durationSec: 999 });
    expect(result.allowed).toBe(true);
  });

  it("requires interstitial for output A", () => {
    const result = canGenerateOutputA({ plan: Plan.FREE, interstitialShown: false });
    expect(result.allowed).toBe(false);
  });

  it("allows expand after rewarded", () => {
    const result = canGenerateOutputB({
      plan: Plan.FREE,
      expandCount: 1,
      rewardedAdsUsed: 0,
      rewardedCompleted: true,
    });
    expect(result.allowed).toBe(true);
    expect(result.useRewarded).toBe(true);
  });
});

describe("retention", () => {
  it("free plan expires in 1 day", () => {
    const now = new Date("2024-01-01T00:00:00Z");
    const expiry = getAudioRetentionExpiry(Plan.FREE, now);
    expect(expiry.toISOString()).toBe("2024-01-02T00:00:00.000Z");
  });

  it("pro plan expires in 90 days", () => {
    const now = new Date("2024-01-01T00:00:00Z");
    const expiry = getAudioRetentionExpiry(Plan.PRO, now);
    expect(expiry.toISOString()).toBe("2024-03-31T00:00:00.000Z");
  });
});
