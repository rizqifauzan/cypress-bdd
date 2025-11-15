const { Given, When, Then } = require('@badeball/cypress-cucumber-preprocessor');
const LoginPage = require('../pages/LoginPage');

const loginPage = new LoginPage();

Given('I am on the SauceDemo login page', () => {
  loginPage.visit();
});

When('I enter username {string}', (username) => {
  loginPage.enterUsername(username);
});

When('I enter password {string}', (password) => {
  loginPage.enterPassword(password);
});

When('I click the login button', () => {
  loginPage.clickLogin();
});

Then('I should be redirected to the inventory page', () => {
  cy.url().should('include', '/inventory.html');
});

Then('I should see the products header', () => {
  cy.get('.title').should('be.visible').and('contain', 'Products');
});

Then('I should see an error message {string}', (errorMessage) => {
  loginPage.getErrorMessage().should('be.visible').and('contain', errorMessage);
});
