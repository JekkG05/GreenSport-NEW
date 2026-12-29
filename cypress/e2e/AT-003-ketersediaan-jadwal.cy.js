
describe('AT-003 - FS-005 Ketersediaan Jadwal', () => {

  it('Pelanggan melihat slot jadwal Green Arena Futsal', () => {

    // 1. Login menggunakan akun testing
    cy.visit('/#/login', {
      onBeforeLoad(win) {
        win.localStorage.removeItem('token');
      }
    });

    cy.get('#f input[name="email"]')
      .type('customer@greensport.test');

    cy.get('#f input[name="password"]')
      .type('Customer123!', { log: false });

    cy.intercept('POST', '**/api/auth/login').as('login');
    cy.get('#f').submit();

    cy.wait('@login')
      .its('response.statusCode')
      .should('eq', 200);

    // 2. Membuka daftar lapangan
    cy.visit('/#/courts');

    // 3. Memilih Green Arena Futsal
    cy.contains('#result a.court', 'Green Arena Futsal')
      .click();

    // 4. Memantau API ketersediaan jadwal
    cy.intercept('GET', '**/api/courts/*/slots?date=*')
      .as('slots');

    // 5. Membuka halaman jadwal
    cy.contains('a', 'Lihat Jadwal & Booking')
      .click();

    // Menunggu jadwal pertama dimuat
    cy.wait('@slots')
      .its('response.statusCode')
      .should('eq', 200);

    // 6. Menentukan tanggal 7 hari ke depan
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 7);

    const year = targetDate.getFullYear();
    const month = String(targetDate.getMonth() + 1)
      .padStart(2, '0');
    const day = String(targetDate.getDate())
      .padStart(2, '0');

    const date = `${year}-${month}-${day}`;

    cy.get('#date')
      .invoke('val', date)
      .trigger('change');

    // 7. Memastikan jadwal berhasil dimuat
    cy.wait('@slots')
      .its('response.statusCode')
      .should('eq', 200);

    // 8. Memastikan seluruh slot waktu tampil
    cy.get('#slots button.slot')
      .should('have.length', 14);

    // 9. Memastikan slot pertama sesuai
    cy.get('#slots button.slot')
      .first()
      .should('contain.text', '08.00 - 09.00');

    // 10. Menyimpan screenshot
    cy.screenshot('AT-003-ketersediaan-jadwal');

  });

});
