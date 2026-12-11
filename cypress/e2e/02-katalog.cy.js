// Fitur 2: Katalog buku (/katalog)
describe('Fitur Katalog', () => {
  beforeEach(() => {
    cy.fixture('buku').as('data');
  });

  it('TC-KAT-01 (+) Halaman katalog menampilkan daftar buku & info jumlah hasil', () => {
    cy.visit('/katalog');
    cy.get('.perpus-card').should('have.length.greaterThan', 0);
    // Assertion: teks "Menampilkan 1 sampai 24 dari N hasil" (default 24 per halaman)
    cy.contains('p', /Menampilkan\s+1\s+sampai\s+24\s+dari\s+\d+\s+hasil/).should('exist');
    cy.get('.perpus-card').should('have.length', 24);
  });

  it('TC-KAT-02 (+) Cari judul yang ada menampilkan buku yang sesuai', function () {
    cy.visit('/katalog');
    cy.get('input[name="q"]').first().type(`${this.data.kataKunciAda}{enter}`);
    cy.location('search').should('include', `q=${this.data.kataKunciAda}`);
    // Assertion: minimal satu kartu buku berjudul mengandung kata kunci
    cy.get('.perpus-card img[alt]').then(($imgs) => {
      const judul = [...$imgs].map((i) => i.alt.toLowerCase());
      expect(judul.some((j) => j.includes(this.data.kataKunciAda.toLowerCase()))).to.eq(true);
    });
  });
});
