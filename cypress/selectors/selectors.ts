export const selectors = {
  // Navbar
  navSignup: 'a[href="/login"]',
  navProducts: 'a[href="/products"]',
  navCart: 'a[href="/view_cart"]',
  navLogout: 'a[href="/logout"]',

  // Login / Register page
  loginEmail: 'input[data-qa="login-email"]',
  loginPassword: 'input[data-qa="login-password"]',
  loginButton: 'button[data-qa="login-button"]',

  signupName: 'input[data-qa="signup-name"]',
  signupEmail: 'input[data-qa="signup-email"]',
  signupButton: 'button[data-qa="signup-button"]',

  // Registration form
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

  // Products
  searchInput: 'input[id="search_product"]',
  searchButton: 'button[id="submit_search"]',
  productCard: '.productinfo',
  addToCartBtn: 'a[data-product-id]',

  // Cart
  cartTable: '#cart_info_table',
  cartProduct: '.cart_description',
  deleteProduct: 'a.cart_quantity_delete',

  // Contact
  contactName: 'input[data-qa="name"]',
  contactEmail: 'input[data-qa="email"]',
  contactSubject: 'input[data-qa="subject"]',
  contactMessage: 'textarea[data-qa="message"]',
  contactSubmit: 'input[data-qa="submit-button"]',
};
