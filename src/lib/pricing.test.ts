import test from 'node:test';
import assert from 'node:assert/strict';
import { unitPrice, earliestDelivery, formatPrice } from './pricing.ts';

const groups = { size: [{ id: 'standard', add: 0 }, { id: 'grand', add: 120000 }], wrap: [{ id: 'box', add: 15000 }] };

test('unitPrice adds chosen surcharges and ignores unknown ones', () => {
  assert.equal(unitPrice(280000, groups, { size: 'grand', wrap: 'box' }), 415000);
  assert.equal(unitPrice(280000, groups, { size: 'nope' }), 280000);
  assert.equal(unitPrice(280000, {}, { size: 'grand' }), 280000);
});

test('earliestDelivery is tomorrow, across month and year ends', () => {
  assert.equal(earliestDelivery(new Date(2026, 11, 5, 23, 59)), '2026-12-06');
  assert.equal(earliestDelivery(new Date(2026, 11, 31, 10)), '2027-01-01');
});

test('formatPrice shows whole won', () => {
  assert.equal(formatPrice(280000, 'ko', 'KRW'), '₩280,000');
});
