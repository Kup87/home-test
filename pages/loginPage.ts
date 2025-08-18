import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './basePage';

export class LoginPage extends BasePage{
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly signInBtn: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = page.locator('#username');
    this.passwordInput = page.locator('#password');
    this.signInBtn     = page.locator('#signin-button');
    this.errorMessage = page.locator('#message')
  }

  async login(user: { username: string; password: string }) {
    await this.usernameInput.fill(user.username);
    await this.passwordInput.fill(user.password);
    await this.signInBtn.click();
  }

  async assertErrorMessage(message: string) {
    await expect(this.errorMessage).toHaveText(message);
  }

}