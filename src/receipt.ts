import { formatMoney } from './money.js';

export function receiptTotal(cents: number, currency: string): string {
  return `Total: ${formatMoney(cents, currency)}`;
}
