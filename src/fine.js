'use strict';

const MS_PER_DAY = 24 * 60 * 60 * 1000;
const MAX_FINE = 5000; // FR-10: нийт торгуулийн дээд хязгаар (₮)

/**
 * Хугацаа хэтэрсэн торгуулийг тооцно.
 * @param {string|Date} dueDate      буцаах ёстой огноо
 * @param {string|Date} returnDate   бодитоор буцаасан огноо
 * @param {number} ratePerDay        өдрийн торгууль (₮)
 * @param {number} maxFine           нийт торгуулийн дээд хязгаар (₮)
 * @returns {number} торгуулийн дүн
 */
function calculateFine(dueDate, returnDate, ratePerDay = 100, maxFine = MAX_FINE) {
  const due = new Date(dueDate);
  const ret = new Date(returnDate);
  if (Number.isNaN(due.getTime()) || Number.isNaN(ret.getTime())) {
    throw new TypeError('Огноо буруу');
  }
  const lateDays = Math.ceil((ret - due) / MS_PER_DAY);
  return lateDays > 0 ? Math.min(lateDays * ratePerDay, maxFine) : 0;
}

module.exports = { calculateFine, MAX_FINE };
