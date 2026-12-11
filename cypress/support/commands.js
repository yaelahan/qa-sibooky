// Mengisi dan mengirim form login di /masuk
Cypress.Commands.add('login', (email, password) => {
  cy.visit('/masuk');
  if (email) cy.get('#login-form input[name="email"]').type(email);
  if (password) cy.get('#login-form input[name="password"]').type(password, { log: false });
  cy.get('#login-form button[type="submit"]').click();
});

// Login sebagai member dan simpan sesinya (cy.session) supaya tidak login ulang di tiap test.
// akun: 'utama' (akun pembanding, sudah punya riwayat) | 'fresh' (akun baru, tidak boleh dipakai membaca/favorit)
Cypress.Commands.add('loginMember', (akun) => {
  const keys = akun === 'fresh' ? ['FRESH_EMAIL', 'FRESH_PASSWORD'] : ['LOGIN_EMAIL', 'LOGIN_PASSWORD'];
  cy.env(keys, { log: false }).then((env) => {
    const [email, password] = keys.map((k) => env[k]);
    expect(email, `${keys[0]} di cypress.env.json`).to.be.a('string').and.not.be.empty;
    cy.session(email, () => {
      cy.login(email, password);
      cy.location('pathname', { timeout: 20000 }).should('include', '/member');
    }, {
      validate: () => cy.request({ url: '/member/dashboard', followRedirect: false }).its('status').should('eq', 200),
    });
  });
});
