// Direct selectors definition to fix undefined errors
const selectors = {
  loginEmail: 'input[data-qa="login-email"]',
  loginPassword: 'input[data-qa="login-password"]',
  loginButton: 'button[data-qa="login-button"]',
  signupName: 'input[data-qa="signup-name"]',
  signupEmail: 'input[data-qa="signup-email"]',
  signupButton: 'button[data-qa="signup-button"]',
  accountGender: '#id_gender1',
  accountPassword: 'input[data-qa="password"]',
  accountFirstName: 'input[data-qa="first_name"]',
  accountLastName: 'input[data-qa="last_name"]',
  accountAddress: 'input[data-qa="address"]',
  accountCountry: 'select[data-qa="country"]',
  accountState: 'input[data-qa="state"]',
  accountCity: 'input[data-qa="city"]',
  accountZipcode: 'input[data-qa="zipcode"]',
  accountMobile: 'input[data-qa="mobile_number"]',
  createAccountButton: 'button[data-qa="create-account"]',
};

export interface LoginData {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  address: string;
  state: string;
  city: string;
  zipcode: string;
  mobile: string;
}

declare global {
  namespace Cypress {
    interface Chainable {
      login(data: LoginData): Chainable<void>;
      registerAccount(data: RegisterData): Chainable<void>;
    }
  }
}

Cypress.Commands.add("login", (data: LoginData) => {
  cy.visit("https://www.automationexercise.com/login");
  cy.get(selectors.loginEmail).type(data.email);
  cy.get(selectors.loginPassword).type(data.password);
  cy.get(selectors.loginButton).click();
});

Cypress.Commands.add("registerAccount", (data: RegisterData) => {
  cy.visit("https://www.automationexercise.com/login");
  cy.get(selectors.signupName).type(data.name);
  cy.get(selectors.signupEmail).type(data.email);
  cy.get(selectors.signupButton).click();
  cy.get(selectors.accountGender).check();
  cy.get(selectors.accountPassword).type(data.password);
  cy.get(selectors.accountFirstName).type(data.firstName);
  cy.get(selectors.accountLastName).type(data.lastName);
  cy.get(selectors.accountAddress).type(data.address);
  cy.get(selectors.accountCountry).select("Canada");
  cy.get(selectors.accountState).type(data.state);
  cy.get(selectors.accountCity).type(data.city);
  cy.get(selectors.accountZipcode).type(data.zipcode);
  cy.get(selectors.accountMobile).type(data.mobile);
  cy.get(selectors.createAccountButton).click();
});
