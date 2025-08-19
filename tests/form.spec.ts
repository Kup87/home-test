import { test } from '@playwright/test';
import { ROUTES } from '../utils/data';
import { BasePage } from '../pages/basePage';
import { FormPage } from '@pages/formPage';
import { OrderPage } from '@pages/orderPage';

let basePage: BasePage;
let formPage: FormPage;
let orderPage: OrderPage;

test.beforeEach(async ({ page }) => {
  basePage = new BasePage(page);
  formPage = new FormPage(page);
  orderPage = new OrderPage(page);

  await basePage.navigateTo(ROUTES.form);
});

test.describe('Check out flow', () => {

  test('Checkout Form Order Success', async () => {
    await formPage.fillFormCompletely();
    await basePage.ensureCheckboxChecked(formPage.shippingAddressCheckbox);
    await formPage.formSubmissionButton.click();
    await orderPage.assertOrderNumber();
  });

  test('Checkout Form Alert', async () => {
    await formPage.fillFormCompletely();
    await basePage.ensureCheckboxUnchecked(formPage.shippingAddressCheckbox);
    const assertAlertDialog = basePage.assertAlertMessage('Shipping address same as billing checkbox must be selected.');
    await formPage.formSubmissionButton.click();
    await assertAlertDialog;
  });

});

test.describe('Cart functionality', () => {

  test('Cart Total Test', async () => {
    const sumOfProducts = await formPage.sumCartItems();
    const total = await formPage.getCartTotal();
    await basePage.assertNumberEqual(sumOfProducts,total)
  });

});