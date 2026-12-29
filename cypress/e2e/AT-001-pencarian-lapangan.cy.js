
describe('AT-001 - Pencarian Lapangan', () => {

  it('Pengguna dapat mencari lapangan berdasarkan nama', () => {

    // Membuka halaman daftar lapangan
    cy.visit('/#/courts');

    // Memastikan kolom pencarian tampil
    cy.get('#q').should('be.visible');

    // Memasukkan nama lapangan
    cy.get('#q').type('Green Arena Futsal');

    // Memeriksa hasil pencarian
    cy.get('#result')
      .should('contain.text', 'Green Arena Futsal');

    // Menyimpan screenshot
    cy.screenshot('AT-001-pencarian-lapangan');

  });

});
