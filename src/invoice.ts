import { formatMoney } from './money.js';

export function invoiceLine(sku: string, cents: number): string {
  return `${sku}: ${formatMoney(cents, "USD")}`;
}
