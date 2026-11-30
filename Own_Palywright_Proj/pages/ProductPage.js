class ProductPage {
  constructor(page) {
    this.page = page;
    this.main = page.getByRole('main');
  }

  async open() {
    await this.page.goto('products.php', { waitUntil: 'domcontentloaded' });
  }
}

module.exports = ProductPage;
