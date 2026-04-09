describe("Navigation", () => {
  beforeEach(() => {
    cy.visit("https://www.automationexercise.com/");
  });

  it("should navigate to Products page", () => {
    cy.get('a[href="/products"]').first().click();
    cy.url().should("include", "/products");
  });

  it("should navigate to Cart page", () => {
    cy.get('a[href="/view_cart"]').first().click();
    cy.url().should("include", "/view_cart");
  });

  it("should navigate to Login page", () => {
    cy.get('a[href="/login"]').first().click();
    cy.url().should("include", "/login");
  });
});
