import { test } from '@playwright/test';
import { ROUTES } from '../utils/data';
import { BasePage } from '../pages/basePage';
import { SearchPage } from '@pages/searchPage';

let basePage: BasePage;
let searchPage: SearchPage;


test.beforeEach(async ({ page }) => {
    basePage = new BasePage(page);
    searchPage = new SearchPage(page);

    await basePage.navigateTo(ROUTES.search);
});


test.describe('Search functionality', async () => {

    test('Search Success', async () => {
        const word = 'test for automation';

        await searchPage.searchFor(word);
        await searchPage.verifyResult(searchPage.successMessage, word);
    })


    test('Search Empty', async () => {
        const word = '';

        await searchPage.searchFor(word);
        await searchPage.verifyResult(searchPage.errorForEmptyMessage);
    })

})











