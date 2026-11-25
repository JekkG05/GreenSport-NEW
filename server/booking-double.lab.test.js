
const test = require('node:test');
const assert = require('node:assert/strict');

const { createBookingFlow } = require('./booking-flow');

const now = new Date(2030, 4, 30, 9, 0);

const input = {
  court_id: 1,
  date: '2030-06-01',
  start_time: '10:00',
  duration: 2,
  price_per_hour: 100000
};

// TEST DOUBLE 1: STUB
test('Stub: jadwal bentrok harus ditolak', () => {

  // Arrange
  const listBookingsStub = () => [
    { start_time: '10:00', duration: 2 }
  ];

  let saveCount = 0;

  const book = createBookingFlow({
    listBookings: listBookingsStub,
    saveBooking: () => { saveCount++; }
  });

  // Act
  const result = book(input, now);

  // Assert
  assert.equal(result.ok, false);
  assert.equal(result.message, 'Jadwal bentrok.');
  assert.equal(saveCount, 0);
});

// TEST DOUBLE 2: SPY
test('Spy: booking valid harus disimpan', () => {

  // Arrange
  const calls = [];

  const saveBookingSpy = (booking) => {
    calls.push(booking);
    return { id: 101, ...booking };
  };

  const book = createBookingFlow({
    listBookings: () => [],
    saveBooking: saveBookingSpy
  });

  // Act
  const result = book(input, now);

  // Assert
  assert.equal(result.ok, true);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].court_id, 1);
  assert.equal(calls[0].total_price, 200000);
  assert.equal(result.booking.id, 101);
});
