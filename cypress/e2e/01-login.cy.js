// Fitur 1: Login (/masuk)
describe('Fitur Login', () => {
  // Cypress 16: kredensial dibaca lewat cy.env() dari cypress.env.json (tidak di-commit)
  let email;
  let password;
  before(() => {
    cy.env(['LOGIN_EMAIL', 'LOGIN_PASSWORD'], { log: false }).then((env) => {
      email = env.LOGIN_EMAIL;
      password = env.LOGIN_PASSWORD;
    });
  });

  it('TC-LOG-01 (-) Login dengan password salah ditolak', () => {
    cy.login(email || 'akun.tidak.terdaftar.qa@contoh.com', 'PasswordSalah123!');
    // Assertion: tetap di /masuk dan ada pesan error tampil
    cy.location('pathname').should('eq', '/masuk');
    cy.get('#login-form').should('be.visible');
    cy.contains(/salah|tidak sesuai|tidak cocok|gagal|invalid|credentials/i).should('be.visible');
  });

  it('TC-LOG-02 (-) Login dengan field kosong tidak terkirim (validasi required)', () => {
    cy.login('', '');
    cy.location('pathname').should('eq', '/masuk');
    // Assertion: browser menandai field email kosong sebagai tidak valid
    cy.get('#login-form input[name="email"]').then(($el) => {
      expect($el[0].validity.valueMissing).to.eq(true);
      expect($el[0].validationMessage).to.not.be.empty;
    });
  });

  it('TC-LOG-03 (+) Login dengan email & password valid berhasil masuk', function () {
    if (!email || !password) {
      cy.log('LOGIN_EMAIL / LOGIN_PASSWORD belum diisi di cypress.env.json -> BLOCKED');
      this.skip();
    }
    cy.login(email, password);
    // Assertion: keluar dari halaman /masuk dan tidak ada form login lagi
    cy.location('pathname', { timeout: 20000 }).should('not.eq', '/masuk');
    cy.get('#login-form').should('not.exist');
  });
});
