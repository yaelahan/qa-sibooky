import './commands';

// Error JS dari aplikasi (misal script pihak ketiga) jangan menggagalkan test,
// kecuali memang itu yang sedang diuji.
Cypress.on('uncaught:exception', () => false);

// PENGAMAN: test ini jalan di server produksi. Sebelum setiap test:
// - request statistik (view/read counter) di-stub supaya angka dilihat/dibaca buku tidak ikut naik
// - file PDF buku di-stub supaya tidak mengunduh berkas besar berulang-ulang
beforeEach(() => {
  cy.intercept('POST', '/katalog/view', { statusCode: 200, body: { stubbed: true } }).as('metrikView');
  cy.intercept('POST', '/katalog/read', { statusCode: 200, body: { stubbed: true } }).as('metrikRead');
  cy.intercept('GET', '/katalog/*/berkas/pdf*', { statusCode: 204, body: '' }).as('pdf');
});
