
describe('AT-002 - FS-001 Login Pelanggan', () => {

  it('Pelanggan berhasil login dan masuk ke Dashboard', () => {

    // 1. Membuka halaman login dari kondisi logout
    cy.visit('/#/login', {
      onBeforeLoad(win) {
        win.localStorage.removeItem('token');
      }
    });

    // 2. Memastikan form login muncul
    cy.get('#f').should('be.visible');

    // 3. Mengisi email pelanggan testing
    cy.get('#f input[name="email"]')
      .type('customer@greensport.test');

    // 4. Mengisi password pelanggan testing
    cy.get('#f input[name="password"]')
      .type('Customer123!', { log: false });

    // 5. Memantau permintaan login
    cy.intercept('POST', '**/api/auth/login').as('login');

    // 6. Menekan tombol login
    cy.get('#f').submit();

    // 7. Memastikan server menerima login
    cy.wait('@login')
      .its('response.statusCode')
      .should('eq', 200);

    // 8. Memastikan pengguna masuk ke Dashboard
    cy.location('hash')
      .should('eq', '#/dashboard');

    // 9. Memastikan isi Dashboard ditampilkan
    cy.contains('Booking aktif')
      .should('be.visible');

    // 10. Screenshot bukti
    cy.screenshot('AT-002-login-pelanggan');

  });

});
