import { test as setup } from '@playwright/test';
import { LoginPage } from '@pages/loginPage';
import { CREDENTIALS, ROUTES } from '@utils/data';
import { BasePage } from '@pages/basePage';
import fs from 'fs/promises';

const STORAGE_STATE = 'storage/auth.json';

setup('Global login', async ({ page, context }) => {
    await fs.mkdir('storage', { recursive: true });

    const loginPage = new LoginPage(page);
    const basePage = new BasePage(page);

    await basePage.navigateTo(ROUTES.login);
    await loginPage.login(CREDENTIALS.validUser);

    await context.storageState({ path: STORAGE_STATE });
});
