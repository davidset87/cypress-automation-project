describe("Cart", () => {
  it("should add a product to the cart", () => {
    cy.visit("https://www.automationexercise.com/products");
    cy.get('.productinfo a[data-product-id]').first().click({ force: true });
    cy.contains("View Cart").click();
    cy.get(".cart_description").should("have.length.greaterThan", 0);
  });

  it("should remove a product from the cart", () => {
    cy.visit("https://www.automationexercise.com/view_cart");
    cy.get("body").then(($body) => {
      if ($body.find('a.cart_quantity_delete').length > 0) {
        cy.get('a.cart_quantity_delete').first().click();
        cy.contains("Cart is empty!").should("be.visible");
      } else {
        cy.log("Cart already empty - skipping delete test");
      }
    });
  });
});
