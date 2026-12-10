'use strict';

// Лаборатори 15 — Алхам 3: торгуулийн хилийн утгын тест (TC-08, TC-10)
// Дүрэм: хугацаа хэтэрсэн өдөр бүрт 100 ₮, нийт торгууль 5 000 ₮-өөс хэтрэхгүй.
//   0 хоног: 0 ₮ | 1…50 хоног: хоног × 100 ₮ | 51+ хоног: 5 000 ₮ (дээд хязгаар)

const test = require('node:test');
const assert = require('node:assert');
const { calculateFine } = require('../src/fine');

const DUE = '2026-11-10';

// DUE-ээс `days` хоногийн дараах огноог 'YYYY-MM-DD' хэлбэрээр буцаана
function returnAfter(days) {
  const d = new Date(`${DUE}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

const cases = [
  // [хэтэрсэн хоног, хүлээгдэж буй ₮, тайлбар]
  [-1, 0, 'хугацаанаас өмнө буцаасан'],
  [0, 0, 'хил: яг хугацаандаа'],
  [1, 100, 'хил: 1 хоног'],
  [10, 1000, 'ангилал: 1…50-ийн дундаас'],
  [49, 4900, 'хил орчим: дээд хязгаараас 1 хоногийн өмнө'],
  [50, 5000, 'хил: дээд хязгаарт яг хүрнэ'],
  [51, 5000, 'хил: дээд хязгаараас хэтэрнэ'],
  [100, 5000, 'ангилал: 51+ хоног'],
];

for (const [days, expected, note] of cases) {
  test(`TC-08: ${days} хоног хэтэрвэл ${expected} ₮ (${note})`, () => {
    assert.strictEqual(calculateFine(DUE, returnAfter(days)), expected);
  });
}

test('TC-10: буруу огноо оруулбал TypeError', () => {
  assert.throws(() => calculateFine('abc', '2026-11-12'), TypeError);
  assert.throws(() => calculateFine(DUE, 'xyz'), TypeError);
});
