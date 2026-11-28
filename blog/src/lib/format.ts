/**
 * Compact human-readable count: 959 → "959", 1581 → "1.6K", 18121821 → "18.1M".
 * Used for stars, downloads and view counts on the Projects and Speaking pages.
 */
export function compactNumber(n: number): string {
  return new Intl.NumberFormat("en-US", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(n);
}

/**
 * Groups items by the year of the date returned by `getDate`,
 * newest year first, keeping the input order inside each year.
 */
export function groupByYear<T>(
  items: readonly T[],
  getDate: (item: T) => Date
): { year: number; items: T[] }[] {
  const groups = new Map<number, T[]>();
  for (const item of items) {
    const year = getDate(item).getUTCFullYear();
    const group = groups.get(year) ?? [];
    group.push(item);
    groups.set(year, group);
  }
  return [...groups.entries()]
    .sort(([a], [b]) => b - a)
    .map(([year, items]) => ({ year, items }));
}

/** "Jul 2025" — month and year only, in UTC so build machines agree. */
export function monthYear(d: Date): string {
  return d.toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}
