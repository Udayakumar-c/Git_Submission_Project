// Signup / Login page
module.exports = {
  loginHeading: 'h2:has-text("Login to your account")',
  loginEmail: '[data-qa="login-email"]',
  loginPassword: '[data-qa="login-password"]',
  loginButton: '[data-qa="login-button"]',
  loginError: '.login-form p:has-text("Your email or password is incorrect!")',

  signupHeading: 'h2:has-text("New User Signup!")',
  signupName: '[data-qa="signup-name"]',
  signupEmail: '[data-qa="signup-email"]',
  signupButton: '[data-qa="signup-button"]',
};
