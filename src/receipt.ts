import { formatMoney } from './money.js';

export function receiptTotal(cents: number): string {
  return `Total: ${formatMoney(cents, 'USD')}`;
}
