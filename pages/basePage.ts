import { Locator, Page, expect } from '@playwright/test';

export class BasePage {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async navigateTo(path: string) {
        await this.page.goto(path);
    }

    async waitForUrl(partial: RegExp | string) {
        await expect(this.page).toHaveURL(partial);
    }

    async ensureCheckboxChecked(checkbox: Locator) {
        await checkbox.setChecked(true, { force: true });
    }

    async ensureCheckboxUnchecked(checkbox: Locator) {
        await checkbox.setChecked(false, { force: true });
    }

    async assertAlertMessage(expectedMessage: string): Promise<void> {
        const dialog = await this.page.waitForEvent('dialog');
        expect(dialog.type()).toBe('alert');
        expect(dialog.message()).toBe(expectedMessage);
        await dialog.accept();
    }
    
}
