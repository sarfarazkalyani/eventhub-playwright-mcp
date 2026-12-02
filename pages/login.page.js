const { expect } = require('@playwright/test');

class LoginPage {
  constructor(page) {
    this.page = page;
    this.email = page.getByRole('textbox', { name: 'Email', exact: true });
    this.password = page.getByRole('textbox', { name: 'Password', exact: true });
    this.signIn = page.getByRole('button', { name: 'Sign In', exact: true });
  }

  async open() {
    await this.page.goto('/login');
  }

  async signInWith(email, password) {
    await this.email.fill(email);
    await this.password.fill(password);
    await this.signIn.click();
  }

  async verifySignedIn() {
    await expect(this.page.getByRole('button', { name: 'Logout' })).toBeVisible();
  }

  async verifyLoginPage() {
    await expect(this.page).toHaveURL(/\/login$/);
    await expect(this.signIn).toBeVisible();
  }
}

module.exports = { LoginPage };
