class AdminDashboardPage {
  constructor(page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'Owner dashboard' });
    this.appearanceHeading = page.getByRole('heading', { name: 'Storefront appearance' });
    this.themeOptions = page.locator('input[name="site_theme"]');
    this.selectedTheme = page.locator('input[name="site_theme"]:checked');
    this.saveThemeButton = page.getByRole('button', { name: 'Save default theme' });
  }

  themeOption(theme) {
    return this.page.locator(`input[name="site_theme"][value="${theme}"]`);
  }
}

module.exports = AdminDashboardPage;
