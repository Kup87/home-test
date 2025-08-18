import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './basePage';
import { BILLING_ADDRESS, CREDENTIALS, CREDIT_CARD } from '@utils/data';

export class FormPage extends BasePage {
    // Form
    readonly fullName: Locator;
    readonly email: Locator;
    readonly address: Locator;
    readonly city: Locator;
    readonly state: Locator;
    readonly zip: Locator;
    readonly cardName: Locator;
    readonly cardNumber: Locator;
    readonly expMonth: Locator;
    readonly expYear: Locator;
    readonly cvv: Locator;
    readonly shippingAddressCheckbox: Locator;
    readonly formSubmissionButton: Locator;

    // Cart
    readonly cartItems: Locator;
    readonly cartTotal: Locator;

    constructor(page: Page) {
        super(page);

        // Form
        this.fullName = page.locator('#fname');
        this.email = page.locator('#email');
        this.address = page.locator('#adr');
        this.city = page.locator('#city');
        this.state = page.locator('#state');
        this.zip = page.locator('#zip');
        this.cardName = page.locator('#cname');
        this.cardNumber = page.locator('#ccnum');
        this.expMonth = page.locator('#expmonth');
        this.expYear = page.locator('#expyear');
        this.cvv = page.locator('#cvv');
        this.shippingAddressCheckbox = page.locator('input[name="sameadr"]');
        this.formSubmissionButton = page.locator('button.btn');

        // Cart
        this.cartItems = page.locator('.container p:has(a) .price');
        this.cartTotal = page.locator('.container p:has-text("Total") .price');

    }

    async fillFormCompletely() {
        await this.fullName.fill(CREDENTIALS.validUser.fullName);
        await this.email.fill(CREDENTIALS.validUser.email);
        await this.address.fill(BILLING_ADDRESS.fullAddress);
        await this.city.fill(BILLING_ADDRESS.city);
        await this.state.fill(BILLING_ADDRESS.state);
        await this.zip.fill(BILLING_ADDRESS.zipCode);

        await this.cardName.fill(CREDIT_CARD.nameOnCard);
        await this.cardNumber.fill(CREDIT_CARD.cardNumber);
        await this.expMonth.selectOption(CREDIT_CARD.expMonth);
        await this.expYear.fill(CREDIT_CARD.expYear);
        await this.cvv.fill(CREDIT_CARD.cvv);
    }

    async sumCartItems(): Promise<number> {
        const prices = await this.cartItems.allTextContents();

        return prices
            .map(price => parseFloat(price.replace('$', '')))
            .reduce((acc, val) => acc + val, 0);
    }

    async getCartTotal(): Promise<number> {
        const totalText = await this.cartTotal.textContent();
        return parseFloat(totalText?.replace('$', '') ?? '0');
    }
}