
const L = require('./logic');

function createBookingFlow({ listBookings, saveBooking }) {
  return function book(input, now = new Date()) {

    // Validasi data booking
    const error = L.validateBookingInput(input, now);

    if (error) {
      return { ok: false, message: error };
    }

    // Ambil jadwal booking yang sudah ada
    const existing = listBookings(input.court_id, input.date);

    const start = parseInt(input.start_time, 10);
    const duration = Number(input.duration);

    // Periksa bentrok jadwal
    const conflict = existing.some(b =>
      L.overlaps(
        start,
        duration,
        parseInt(b.start_time, 10),
        b.duration
      )
    );

    if (conflict) {
      return { ok: false, message: 'Jadwal bentrok.' };
    }

    // Siapkan data booking
    const booking = {
      ...input,
      duration,
      total_price: L.calcTotal(
        input.price_per_hour,
        duration
      )
    };

    // Simpan booking
    const saved = saveBooking(booking);

    return { ok: true, booking: saved };
  };
}

module.exports = { createBookingFlow };
