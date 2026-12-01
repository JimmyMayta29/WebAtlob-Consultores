export function cycleShowcaseIndex(
  currentIndex: number,
  direction: -1 | 1,
  total: number
): number {
  if (total <= 0) return 0;
  return (currentIndex + direction + total) % total;
}

export function formatShowcaseCounter(index: number, total: number): string {
  const safeTotal = Math.max(1, total);
  const safeCurrent = Math.min(Math.max(0, index), safeTotal - 1) + 1;
  return `${String(safeCurrent).padStart(2, '0')} / ${String(safeTotal).padStart(2, '0')}`;
}
