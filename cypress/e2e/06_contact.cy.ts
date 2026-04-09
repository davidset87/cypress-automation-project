describe("Contact Us", () => {
  it("should submit the contact form successfully", () => {
    cy.visit("https://www.automationexercise.com/contact_us");
    cy.get('input[data-qa="name"]').type("John Test");
    cy.get('input[data-qa="email"]').type("john@test.com");
    cy.get('input[data-qa="subject"]').type("Test Subject");
    cy.get('textarea[data-qa="message"]').type("This is a test message from Cypress.");
    cy.get('input[data-qa="submit-button"]').click();
    cy.contains("Success! Your details have been submitted successfully.").should("be.visible");
  });
});
