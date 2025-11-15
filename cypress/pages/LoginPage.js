class LoginPage {
  constructor() {
    this.usernameInput = '[data-test="username"]';
    this.passwordInput = '[data-test="password"]';
    this.loginButton = '[data-test="login-button"]';
    this.errorMessage = '[data-test="error"]';
  }

  visit() {
     // Reset session biar tidak conflict di run kedua
    cy.clearCookies();
    cy.clearLocalStorage();

    // Disable cache (ini yang paling penting)
    cy.window().then((win) => {
      if (win.caches) {
        win.caches.keys().then((keys) => {
          keys.forEach((key) => {
            win.caches.delete(key);
          });
        });
      }
    });

    cy.visit('/');
  }

  enterUsername(username) {
    cy.get(this.usernameInput).clear().type(username);
  }

  enterPassword(password) {
    cy.get(this.passwordInput).clear().type(password);
  }

  clickLogin() {
    cy.get(this.loginButton).click();
  }

  getErrorMessage() {
    return cy.get(this.errorMessage);
  }
}

module.exports = LoginPage;
