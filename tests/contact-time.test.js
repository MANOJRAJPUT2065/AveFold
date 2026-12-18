import test from 'node:test';
import assert from 'node:assert/strict';
import { createVCard, safeContactFilename } from '../src/utils/createVCard.js';
import { isWorkingTime, resolveTimeZone, formatHour } from '../src/utils/time.js';

test('vCard escapes text and produces a safe filename', () => {
  const card = createVCard({ name: 'Manoj, Singh', role: 'Engineer', email: 'test@example.com', bio: 'One\nTwo', links: [] });
  assert.match(card, /FN:Manoj\\, Singh\r\n/);
  assert.match(card, /NOTE:One\\nTwo\r\n/);
  assert.ok(card.startsWith('BEGIN:VCARD\r\nVERSION:3.0\r\n'));
  assert.ok(card.endsWith('END:VCARD\r\n'));
  assert.equal(safeContactFilename('../../CON'), 'contact-CON.vcf');
  assert.equal(safeContactFilename('///'), 'contact.vcf');
});

test('vCard folds long UTF-8 lines without splitting characters', () => {
  const card = createVCard({ name: '名'.repeat(60), links: [] });
  for (const line of card.split('\r\n')) assert.ok(Buffer.byteLength(line) <= 75);
  assert.ok(card.replace(/\r\n /g, '').includes('FN:' + '名'.repeat(60)));
});

test('working hours include overnight shifts and exclude the end boundary', () => {
  const hours = { days: [1], start: 22, end: 6 };
  assert.equal(isWorkingTime(new Date('2026-12-21T23:00:00Z'), 'UTC', hours), true);
  assert.equal(isWorkingTime(new Date('2026-12-22T05:59:00Z'), 'UTC', hours), true);
  assert.equal(isWorkingTime(new Date('2026-12-22T06:00:00Z'), 'UTC', hours), false);
  assert.equal(isWorkingTime(new Date('2026-12-21T05:00:00Z'), 'UTC', hours), false);
});

test('invalid zones use the visitor zone and invalid hours are away', () => {
  assert.equal(resolveTimeZone('Invalid/Zone'), new Intl.DateTimeFormat().resolvedOptions().timeZone);
  assert.equal(isWorkingTime(new Date(), 'Invalid/Zone', null), false);
  assert.equal(formatHour(10.5), '10:30 AM');
});
