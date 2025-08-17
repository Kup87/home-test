import { test } from '@playwright/test';
import { ROUTES } from '../utils/data';
import { BasePage } from '../pages/basePage';
import { LoginPage } from '../pages/loginPage';
import { HomePage } from '../pages/homePage';

let basePage: BasePage;
let loginPage: LoginPage;
let homePage: HomePage;

test.beforeEach(async ({ page }) => {
  basePage = new BasePage(page);
  loginPage = new LoginPage(page);
  homePage = new HomePage(page);

  await basePage.navigateTo(ROUTES.form);
});

test.describe('Check out flow', () => {
  test('Checkout Form Order Success', async () => {
    await basePage.waitForUrl(ROUTES.form)
  });



});