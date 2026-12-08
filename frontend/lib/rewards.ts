export function nextMilestone(streak: number) {
  return Math.ceil((streak + 1) / 7) * 7;
}

export function nextRewardAmt(streak: number): string {
  const n = nextMilestone(streak);
  if (n >= 49) return "0.05";
  if (n >= 35) return "0.025";
  if (n >= 14) return "0.012";
  return "0.005";
}

/** Days filled in the current 7-day cycle (7 on a milestone day, 0 with no streak). */
export function daysInCycle(streak: number): number {
  return streak % 7 || (streak > 0 ? 7 : 0);
}

/** Mirrors Kibo.recoverStreak(): brokenStreak × MIN_DEPOSIT, capped at 0.1 cUSD. */
export function recoveryFee(brokenStreak: number): number {
  return Math.min(brokenStreak * 0.0001, 0.1);
}
