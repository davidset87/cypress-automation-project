describe("Products Page", () => {
  beforeEach(() => {
    cy.visit("https://www.automationexercise.com/products");
  });

  it("should display the products list", () => {
    cy.get(".productinfo").should("have.length.greaterThan", 0);
  });

  it("should search for a product and show results", () => {
    cy.get('input[id="search_product"]').type("T-shirt");
    cy.get('button[id="submit_search"]').click();
    cy.contains("Searched Products").should("be.visible");
    cy.get(".productinfo").should("have.length.greaterThan", 0);
  });
});
