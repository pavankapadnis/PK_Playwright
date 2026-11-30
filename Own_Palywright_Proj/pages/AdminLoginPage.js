class AdminLoginPage {
  constructor(page) {
    this.page = page;
    this.region = page.getByRole('region', { name: 'Website owner sign in' });
    this.heading = page.getByRole('heading', { name: 'Owner sign in' });
    this.email = page.getByRole('textbox', { name: 'Email' });
    this.password = page.getByRole('textbox', { name: 'Password' });
    this.signInButton = page.getByRole('button', { name: 'Sign in to admin' });
    this.returnToStorefrontLink = page.getByRole('link', { name: 'Return to the storefront' });
  }

  async signIn(email, password) {
    await this.email.fill(email);
    await this.password.fill(password);
    await this.signInButton.click();
  }
}

module.exports = AdminLoginPage;
