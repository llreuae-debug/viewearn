export interface NextPayoutInfo {
  nextPayoutDate: Date;
  cutoffDate: Date;
  daysRemaining: number;
  label: string;
  cutoffLabel: string;
  minPayoutPkr: number;
}

/**
 * Computes the next scheduled payout date (1st or 15th of the month in Asia/Karachi PKT),
 * shifting weekends to the next business day (Monday).
 */
export function getNextPayoutInfo(
  now = new Date(),
  cutoffDaysBefore = 5,
  minPayoutPkr = 1000
): NextPayoutInfo {
  const year = now.getUTCFullYear();
  const month = now.getUTCMonth();
  const day = now.getUTCDate();

  let target: Date;
  if (day < 1) {
    target = new Date(Date.UTC(year, month, 1));
  } else if (day < 15) {
    target = new Date(Date.UTC(year, month, 15));
  } else {
    target = new Date(Date.UTC(year, month + 1, 1));
  }

  // Shift Saturday (6) -> Monday (+2), Sunday (0) -> Monday (+1)
  const dow = target.getUTCDay();
  if (dow === 6) target.setUTCDate(target.getUTCDate() + 2);
  if (dow === 0) target.setUTCDate(target.getUTCDate() + 1);

  const cutoff = new Date(target.getTime() - cutoffDaysBefore * 86400 * 1000);
  const daysRemaining = Math.max(0, Math.ceil((target.getTime() - now.getTime()) / 86400000));

  const fmt = new Intl.DateTimeFormat("en-PK", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Karachi",
  });

  return {
    nextPayoutDate: target,
    cutoffDate: cutoff,
    daysRemaining,
    label: fmt.format(target),
    cutoffLabel: fmt.format(cutoff),
    minPayoutPkr,
  };
}
