import { formatMoney } from './money.js';

export function summary(items: { cents: number }[], currency: string): string {
  const total = items.reduce((s, i) => s + i.cents, 0);
  return `${items.length} items, ${formatMoney(total, currency)}`;
}
