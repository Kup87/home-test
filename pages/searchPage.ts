import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './basePage';

export class SearchPage extends BasePage {
    readonly searchBar: Locator;
    readonly searchResult: Locator;
    readonly submitSearchBtn: Locator;

    // Messages
    readonly successMessage = 'Found one result for';
    readonly errorForEmptyMessage = 'Please provide a search word.';

    constructor(page: Page) {
        super(page);

        this.searchBar = page.locator('input[name="searchWord"]');
        this.searchResult = page.locator('#result');
        this.submitSearchBtn = page.locator('form.example button[type="submit"]');
    }

    async searchFor(word: string) {
        await this.searchBar.fill(word);
        await this.submitSearchBtn.click();
    }

    async verifyResult(prefix: string, word?: string) {
        if (word) {
            await expect(this.searchResult).toHaveText(
                new RegExp(`${prefix}\\s+${word}$`, 'i')
            );
        } else {
            await expect(this.searchResult).toHaveText(prefix);
        }
    }
}