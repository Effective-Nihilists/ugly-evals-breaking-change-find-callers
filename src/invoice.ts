import { formatMoney } from './money.js';

export function invoiceLine(sku: string, cents: number, currency: string): string {
  return `${sku}: ${formatMoney(cents, currency)}`;
}
