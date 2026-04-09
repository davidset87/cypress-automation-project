import { RegisterData } from "../support/interfaces";

describe("Registration", () => {
  it("should register a new account successfully", () => {
    const uniqueEmail = `user_${Date.now()}@test.com`;

    const userData: RegisterData = {
      name: "John Cypress",
      email: uniqueEmail,
      password: "Test1234!",
      firstName: "John",
      lastName: "Cypress",
      address: "123 Test Street",
      state: "Ontario",
      city: "Toronto",
      zipcode: "M5V1A1",
      mobile: "6471234567",
    };

    cy.registerAccount(userData);
    cy.contains("Account Created!").should("be.visible");
  });
});
