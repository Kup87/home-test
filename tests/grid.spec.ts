import { expect, test } from '@playwright/test';
import { ROUTES } from '../utils/data';
import { BasePage } from '../pages/basePage';
import { FormPage } from '@pages/formPage';
import { OrderPage } from '@pages/orderPage';
import { GridPage } from '@pages/gridPage';

let basePage: BasePage;
let gridPage: GridPage;
// let formPage: FormPage;
// let orderPage: OrderPage;


test.beforeEach(async ({ page }) => {
    basePage = new BasePage(page);
    gridPage = new GridPage(page);
    //   formPage = new FormPage(page);
    //   orderPage = new OrderPage(page);

    await basePage.navigateTo(ROUTES.grid);
});

test.describe('Menu - Grid visualization', () => {

    /* 
   
Grid All Items Test

Assert that all the items have a non empty title, price, image and a button.
    */

    test('Check a specific item', async () => {
        const item = gridPage.getItem(7);

        await expect(item.menuItemName).toHaveText(/Super Pepperoni/i);
        await expect(item.menuItemPrice).toHaveText('$10');
    });

    test('All items have non-empty title, price, image and button', async () => {
        await gridPage.assertAllItemsValid();
    });

})