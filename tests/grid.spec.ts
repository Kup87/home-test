import { expect, test } from '@playwright/test';
import { ROUTES } from '../utils/data';
import { BasePage } from '../pages/basePage';
import { GridPage } from '@pages/gridPage';

let basePage: BasePage;
let gridPage: GridPage;

test.beforeEach(async ({ page }) => {
    basePage = new BasePage(page);
    gridPage = new GridPage(page);

    await basePage.navigateTo(ROUTES.grid);
});

test.describe('Menu - Grid visualization', () => {

    test('Check a specific item', async () => {
        const item = gridPage.getItem(7);
        await expect(item.menuItemName).toHaveText(/Super Pepperoni/i);
        await expect(item.menuItemPrice).toHaveText('$10');
    });

    test('All items have non-empty title, price, image and button', async () => {
        await gridPage.assertAllItemsValid();
    });

})