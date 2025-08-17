import { Page, Locator } from '@playwright/test';
import { BasePage } from './basePage';

export class LoginPage extends BasePage{
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly signInBtn: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = page.locator('#username');
    this.passwordInput = page.locator('#password');
    this.signInBtn     = page.locator('#signin-button');
  }

  async login(user: { username: string; password: string }) {
    await this.usernameInput.fill(user.username);
    await this.passwordInput.fill(user.password);
    await this.signInBtn.click();
  }
}