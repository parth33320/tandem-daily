/** Puzzle #1 is 2025-01-01 (UTC); one puzzle per day after that. */
export const EPOCH_START = new Date("2025-01-01T00:00:00Z");

export function getPuzzleNumber(date: Date = new Date()): number {
  const diff = date.getTime() - EPOCH_START.getTime();
  return Math.floor(diff / (1000 * 60 * 60 * 24)) + 1;
}
