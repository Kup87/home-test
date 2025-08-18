import { test } from '@playwright/test';
import { ROUTES, CREDENTIALS } from '../utils/data';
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

  await basePage.navigateTo(ROUTES.login);
});

test.describe('Login flow', () => {
  test('Login Success', async () => {
    await loginPage.login(CREDENTIALS.validUser);
    await homePage.assertLoggedUser(CREDENTIALS.validUser.username);
  });

  test('Login Failure A — wrong username/password', async () => {
    await loginPage.login(CREDENTIALS.invalidUser);
    await loginPage.assertErrorMessage('Wrong credentials')
  });

  test('Login Failure B — blank username & password', async () => {
    await loginPage.login({ username: '', password: '' });
    await loginPage.assertErrorMessage('Fields can not be empty')
  });

});