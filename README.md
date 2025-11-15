# Cypress + Cucumber BDD - SauceDemo Login Tests

This project demonstrates automated testing using Cypress with Cucumber (BDD) for the SauceDemo login functionality.

## Tech Stack

- **Cypress**: Modern end-to-end testing framework
- **Cucumber**: BDD framework for writing human-readable tests
- **Mocha**: Test runner (comes bundled with Cypress)
- **Page Object Model**: Design pattern for better test maintainability

## Project Structure

```
cypress-cucumber/
├── cypress/
│   ├── e2e/
│   │   ├── login.feature          # Cucumber feature file with test scenarios
│   │   └── login.js               # Step definitions for feature file
│   ├── pages/
│   │   └── LoginPage.js           # Page Object for login page
│   └── support/
│       └── e2e.js                 # Global configuration and setup
├── cypress.config.js              # Cypress configuration
├── .cypress-cucumber-preprocessorrc.json  # Cucumber preprocessor config
├── package.json                   # Dependencies and scripts
└── README.md                      # This file
```

## Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

## Installation

1. Install dependencies:

```bash
npm install
```

## Test Scenarios

The project includes the following test scenarios for SauceDemo login:

1. **Successful login with valid credentials**
   - Tests login with username: `standard_user`
   - Password: `secret_sauce`

2. **Failed login with invalid credentials**
   - Tests error handling for wrong username/password

3. **Failed login with locked out user**
   - Tests error message for `locked_out_user`

4. **Failed login with empty credentials**
   - Tests validation for missing username

## Running Tests

### Headless mode (CI/CD):
```bash
npm test
```

### Headed mode (see browser):
```bash
npm run test:headed
```

### Interactive mode (Cypress Test Runner):
```bash
npm run cy:open
```

## Feature File Example

The test scenarios are written in Gherkin syntax (BDD):

```gherkin
Feature: SauceDemo Login

  Scenario: Successful login with valid credentials
    Given I am on the SauceDemo login page
    When I enter username "standard_user"
    And I enter password "secret_sauce"
    And I click the login button
    Then I should be redirected to the inventory page
    And I should see the products header
```

## Page Object Model

The project uses the Page Object Model pattern for better maintainability:

- **LoginPage.js**: Contains all selectors and methods for the login page
- This pattern separates test logic from page interactions
- Makes tests easier to maintain when UI changes

## Key Features

- BDD approach using Cucumber for readable test scenarios
- Page Object Model for maintainable code
- Multiple test scenarios covering happy and unhappy paths
- Configured for both headless and headed test execution
- Ready for CI/CD integration

## Valid Test Users

SauceDemo provides the following test users:

- **standard_user**: Standard user with full access
- **locked_out_user**: User that has been locked out
- **problem_user**: User with buggy behavior
- **performance_glitch_user**: User with slow performance

All users use the password: `secret_sauce`

## Troubleshooting

If you encounter issues:

1. Make sure all dependencies are installed: `npm install`
2. Clear Cypress cache: `npx cypress cache clear`
3. Verify Node.js version: `node --version` (should be 16+)
4. Check if port 443 is not blocked by firewall

## Additional Resources

- [Cypress Documentation](https://docs.cypress.io)
- [Cucumber Documentation](https://cucumber.io/docs/cucumber/)
- [SauceDemo Site](https://www.saucedemo.com)
- [@badeball/cypress-cucumber-preprocessor](https://github.com/badeball/cypress-cucumber-preprocessor)
