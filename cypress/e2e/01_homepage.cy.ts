describe("Homepage", () => {
  beforeEach(() => {
    cy.visit("https://www.automationexercise.com/");
  });

  it("should load the homepage and display navbar links", () => {
    cy.get('a[href="/products"]').should("be.visible");
    cy.get('a[href="/view_cart"]').should("be.visible");
    cy.get('a[href="/login"]').should("be.visible");
  });

  it("should display the slider/banner on homepage", () => {
    cy.get("#slider").should("be.visible");
  });
});
