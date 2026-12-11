// Mengisi dan mengirim form login di /masuk
Cypress.Commands.add('login', (email, password) => {
  cy.visit('/masuk');
  if (email) cy.get('#login-form input[name="email"]').type(email);
  if (password) cy.get('#login-form input[name="password"]').type(password, { log: false });
  cy.get('#login-form button[type="submit"]').click();
});
