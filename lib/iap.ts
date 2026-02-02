export type PlanName = "FREE" | "PRO" | "TEAM";

export async function verifyReceipt(payload: unknown): Promise<{ plan: PlanName; valid: boolean }> {
  console.info("[iap] verifyReceipt stub", payload);
  return { plan: "FREE", valid: false };
}
