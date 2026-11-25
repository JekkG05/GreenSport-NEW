
const test = require('node:test');
const assert = require('node:assert/strict');
const { validateBookingInput } = require('./logic');

// Waktu acuan tetap agar pengujian bisa diulang kapan saja.
const now = new Date(2030, 4, 30, 9, 0);
const validInput = { date: '2030-06-01', start_time: '10:00', duration: 2 };

test('TC-01: tanggal salah ditolak', () => {
  // Arrange
  const input = { ...validInput, date: '2030/06/01' };

  // Act
  const actual = validateBookingInput(input, now);

  // Assert
  assert.equal(actual, 'Tanggal tidak valid.');
});

test('TC-02: format jam salah ditolak', () => {
  // Arrange
  const input = { ...validInput, start_time: '10:30' };

  // Act
  const actual = validateBookingInput(input, now);

  // Assert
  assert.equal(actual, 'Jam mulai tidak valid.');
});

test('TC-03: durasi 4 jam ditolak', () => {
  // Arrange
  const input = { ...validInput, duration: 4 };

  // Act
  const actual = validateBookingInput(input, now);

  // Assert
  assert.equal(actual, 'Durasi harus antara 1 sampai 3 jam.');
});

test('TC-04: booking melewati jam tutup ditolak', () => {
  // Arrange
  const input = { ...validInput, start_time: '21:00', duration: 2 };

  // Act
  const actual = validateBookingInput(input, now);

  // Assert
  assert.equal(actual, 'Jam booking harus berada dalam jam operasional (08.00 - 22.00).');
});

test('TC-05: booking pada waktu lampau ditolak', () => {
  // Arrange
  const input = { ...validInput, date: '2030-05-29' };

  // Act
  const actual = validateBookingInput(input, now);

  // Assert
  assert.equal(actual, 'Tanggal dan jam booking tidak boleh di masa lalu.');
});

test('TC-06: data booking valid diterima', () => {
  // Arrange
  const input = { ...validInput };

  // Act
  const actual = validateBookingInput(input, now);

  // Assert
  assert.equal(actual, null);
});
