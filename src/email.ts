import { formatMoney } from './money.js';

export function emailReceiptBody(cents: number, name: string, currency: string): string {
  return `Hi ${name}, thanks for your purchase of ${formatMoney(cents, currency)}.`;
}
