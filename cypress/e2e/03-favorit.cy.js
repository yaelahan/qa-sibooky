// Fitur 3: Favorit (tombol "Tambah ke Favorit" di detail buku, daftar di /member/favorit)
describe('Fitur Favorit', () => {
  beforeEach(() => {
    cy.fixture('buku').as('data');
  });

  it('TC-FAV-01 (-) Akun baru: halaman favorit kosong', () => {
    cy.loginMember('fresh');
    cy.visit('/member/favorit');
    cy.contains('Belum ada buku favorit.').should('be.visible');
  });

  it('TC-FAV-02 (+) Menambahkan buku ke favorit menampilkannya di halaman favorit', function () {
    const buku = this.data.bukuFavorit;
    const tombol = () => cy.contains('button', /Tambah ke Favorit|Tersimpan di Favorit/);
    cy.loginMember('utama');
    cy.intercept('POST', '/member/favorit/toggle').as('toggleFavorit');

    // Persiapan: pastikan buku belum jadi favorit (sisa run sebelumnya yang gagal)
    cy.visit(`/katalog/${buku.slug}`);
    tombol().then(($b) => {
      if ($b.text().includes('Tersimpan')) {
        cy.wrap($b).click();
        cy.wait('@toggleFavorit');
      }
    });
    tombol().should('contain', 'Tambah ke Favorit');

    // Tambah ke favorit
    tombol().click();
    cy.wait('@toggleFavorit').its('response.body.favorited').should('eq', true);
    tombol().should('contain', 'Tersimpan di Favorit');

    // Assertion: buku muncul di halaman favorit
    cy.visit('/member/favorit');
    cy.contains(buku.judul).should('be.visible');
    cy.contains('Belum ada buku favorit.').should('not.exist');

    // Bersih-bersih: hapus lagi dari favorit supaya test bisa diulang
    cy.visit(`/katalog/${buku.slug}`);
    tombol().click();
    cy.wait('@toggleFavorit').its('response.body.favorited').should('eq', false);
    tombol().should('contain', 'Tambah ke Favorit');
  });
});
