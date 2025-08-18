// pages/gridPage.ts
import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './basePage';

export class GridPage extends BasePage {
    readonly menuContainer: Locator;
    readonly menuItem: Locator;

    constructor(page: Page) {
        super(page);

        this.menuContainer = page.locator('#menu');
        this.menuItem = page.locator('.item');
    }

    cardNumberLabel(menuItem: Locator): Locator {
        return menuItem.getByTestId('card-number');
    }

    menuItemImg(menuItem: Locator): Locator {
        return menuItem.locator('img');
    }

    menuItemName(menuItem: Locator): Locator {
        return menuItem.locator('[data-test-id="item-name"]');
    }

    menuItemPrice(menuItem: Locator): Locator {
        return menuItem.locator('#item-price');
    }

    menuItemAddBtn(menuItem: Locator): Locator {
        return menuItem.locator('[data-test-id="add-to-order"]');
    }

    getMenuItem(position: number): Locator {
        return this.menuItem.nth(position - 1);
    }

    getItem(position: number) {
        const menuItem = this.getMenuItem(position);
        return {
            menuItem,
            cardNumberLabel: this.cardNumberLabel(menuItem),
            menuItemImg: this.menuItemImg(menuItem),
            menuItemName: this.menuItemName(menuItem),
            menuItemPrice: this.menuItemPrice(menuItem),
            menuItemAddBtn: this.menuItemAddBtn(menuItem),
        };
    }

    async assertAllItemsValid() {
        const count = await this.menuItem.count();
        expect(count).toBeGreaterThan(0);

        for (let i = 0; i < count; i++) {
            const item = this.getItem(i + 1);

            await expect(item.menuItemImg).toBeVisible();
            await expect(item.menuItemAddBtn).toBeVisible();

            const title = (await item.menuItemName.textContent())?.trim();
            const price = (await item.menuItemPrice.textContent())?.trim();

            expect(title).not.toEqual('');
            expect(price).not.toEqual('');
        }
    }

}
