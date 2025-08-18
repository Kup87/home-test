import { Page, Locator, expect } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  readonly welcomeUser: Locator;

  constructor(page: Page) {
    this.page = page;
     this.welcomeUser = page.locator('#welcome-message [data-id="username"]');
  }

  async assertLoggedUser(username: string) {
    await expect(this.welcomeUser).toHaveText(username);
  }
  
}