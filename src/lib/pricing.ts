export type Opt = { id: string; add: number };

/** Base price plus the surcharge of each chosen option. Unknown or missing choices add nothing. */
export function unitPrice(base: number, groups: Record<string, readonly Opt[]>, chosen: Record<string, string | undefined>): number {
  return base + Object.entries(groups).reduce((sum, [key, opts]) => sum + (opts.find((o) => o.id === chosen[key])?.add ?? 0), 0);
}

/** First date a customer may pick, as YYYY-MM-DD in the shop's local time: the day after `now`. */
export function earliestDelivery(now: Date): string {
  const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function formatPrice(amount: number, locale: string, currency: string): string {
  return new Intl.NumberFormat(locale === 'ko' ? 'ko-KR' : 'en-US', { style: 'currency', currency, currencyDisplay: 'narrowSymbol', maximumFractionDigits: 0 }).format(amount);
}
