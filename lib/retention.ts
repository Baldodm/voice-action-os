import { addDays } from "date-fns";
import { Plan } from "@prisma/client";

export function getAudioRetentionExpiry(plan: Plan, now = new Date()): Date {
  const days = plan === Plan.FREE ? 1 : 90;
  return addDays(now, days);
}
