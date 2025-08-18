import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './basePage';


export class OrderPage extends BasePage {
    readonly orderConfirmation: Locator;
    readonly orderNumber: Locator;

    constructor(page: Page) {
        super(page);
        this.orderConfirmation = page.locator('#order-confirmation');
        this.orderNumber = page.locator('[data-id="ordernumber"]')
    }

    async assertOrderNumber(){
        await expect(this.orderNumber).toHaveText(/Order Number:\s*\d+/);
    }

}