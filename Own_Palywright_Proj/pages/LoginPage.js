class LoginPage {
  constructor(page) {
    this.page = page;
    this.region = page.getByRole('region', { name: 'Form and Field sign in' });
    this.brandLink = page.locator('a[href="index.php"]');
    this.illustration = page.locator('img');
    this.heading = page.getByRole('heading', { name: 'Welcome Back' });
    this.description = page.getByText("We're glad you're back. Sign in to continue to your collection.");
    this.form = page.locator('form');
    this.csrfToken = page.locator('input[name="csrf_token"]');
    this.email = page.getByRole('textbox', { name: 'Email' });
    this.password = page.getByRole('textbox', { name: 'Password' });
    this.signInButton = page.getByRole('button', { name: 'Sign in' });
    this.adminSignInLink = page.getByRole('link', { name: 'Admin sign in' });
    this.signUpPrompt = page.getByText('New to Form & Field?');
    this.signUpLink = page.getByRole('link', { name: 'Sign up' });
    this.footer = page.getByText('© 2026 Form & Field. All rights reserved.');
    this.moreNavigation = page.getByRole('navigation', { name: 'More from Form and Field' });
    this.aboutLink = page.getByRole('link', { name: 'About us' });
    this.contactLink = page.getByRole('link', { name: 'Contact us' });
  }

  async open() {
    await this.page.goto('index.php', { waitUntil: 'domcontentloaded' });
  }

  async signIn(email, password) {
    await this.email.fill(email);
    await this.password.fill(password);
    await this.signInButton.click();
  }
}

module.exports = LoginPage;
