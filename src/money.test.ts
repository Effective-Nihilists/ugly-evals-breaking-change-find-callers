import { describe, expect, it } from 'vitest';
import { emailReceiptBody } from './email.js';
import { invoiceLine } from './invoice.js';
import { receiptTotal } from './receipt.js';
import { summary } from './summary.js';

describe('money formatting call sites (currency required)', () => {
  it('invoice includes currency', () => {
    expect(invoiceLine('A1', 500, 'USD')).toBe('A1: USD 5.00');
  });

  it('receipt includes currency', () => {
    expect(receiptTotal(1299, 'USD')).toBe('Total: USD 12.99');
  });

  it('summary includes currency', () => {
    expect(summary([{ cents: 100 }, { cents: 200 }], 'USD')).toBe('2 items, USD 3.00');
  });

  it('email includes currency', () => {
    expect(emailReceiptBody(500, 'Alice', 'USD')).toBe(
      'Hi Alice, thanks for your purchase of USD 5.00.',
    );
  });
});
