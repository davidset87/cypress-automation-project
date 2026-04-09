describe("Subscription", () => {
  it("should subscribe with a valid email on homepage", () => {
    cy.visit("https://www.automationexercise.com/");
    cy.scrollTo("bottom");
    cy.get('input[id="susbscribe_email"]').type("testsubscribe@test.com");
    cy.get('button[id="subscribe"]').click();
    cy.contains("You have been successfully subscribed!").should("be.visible");
  });
});
