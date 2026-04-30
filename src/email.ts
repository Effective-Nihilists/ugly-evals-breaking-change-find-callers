import { formatMoney } from './money.js';

export function emailReceiptBody(cents: number, currency: string, name: string): string {
  return `Hi ${name}, thanks for your purchase of ${formatMoney(cents, currency)}.`;
}
