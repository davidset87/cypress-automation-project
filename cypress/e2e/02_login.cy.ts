describe("Login Flow", () => {
  it("should register and then login successfully", () => {
    const uniqueEmail = `user_${Date.now()}@test.com`;
    const password = "Test1234!";
    
    // Step 1: Register new user
    cy.visit("https://www.automationexercise.com/login");
    cy.get('input[data-qa="signup-name"]').type("Test User");
    cy.get('input[data-qa="signup-email"]').type(uniqueEmail);
    cy.get('button[data-qa="signup-button"]').click();
    
    cy.get('#id_gender1').check();
    cy.get('input[data-qa="password"]').type(password);
    cy.get('input[data-qa="first_name"]').type("Test");
    cy.get('input[data-qa="last_name"]').type("User");
    cy.get('input[data-qa="address"]').type("123 Test Street");
    cy.get('select[data-qa="country"]').select("Canada");
    cy.get('input[data-qa="state"]').type("Ontario");
    cy.get('input[data-qa="city"]').type("Toronto");
    cy.get('input[data-qa="zipcode"]').type("M5V1A1");
    cy.get('input[data-qa="mobile_number"]').type("6471234567");
    cy.get('button[data-qa="create-account"]').click();
    cy.contains("Account Created!").should("be.visible");
    cy.get('a[data-qa="continue-button"]').click();
    
    // Step 2: Logout
    cy.get('a[href="/logout"]').click();
    
    // Step 3: Login with same credentials
    cy.get('input[data-qa="login-email"]').type(uniqueEmail);
    cy.get('input[data-qa="login-password"]').type(password);
    cy.get('button[data-qa="login-button"]').click();
    
    // Step 4: Verify login successful
    cy.contains("Logged in as").should("be.visible");
  });

  it("should show error with invalid credentials", () => {
    cy.visit("https://www.automationexercise.com/login");
    cy.get('input[data-qa="login-email"]').type("invalid@test.com");
    cy.get('input[data-qa="login-password"]').type("wrongpass");
    cy.get('button[data-qa="login-button"]').click();
    cy.contains("Your email or password is incorrect!").should("be.visible");
  });
});
