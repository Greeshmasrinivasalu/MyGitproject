const { expect } = require('@playwright/test');

class SummaryPage {
    constructor(page) {
        this.page = page;
        // Locator for all price tags in the cart
        this.itemPrices = page.locator('.cart_item .inventory_item_price');
        // Locator for the subtotal label at the bottom
        this.subTotalLabel = page.locator('.summary_subtotal_label');
    }

    async validateTotalPrice() {
        // 1. Get all price texts and convert them to numbers
        const productsAddedPrices = await this.itemPrices.allTextContents(); 
        
        const total = productsAddedPrices.map(p => 
            Number(p.replace('$', '').trim())
        ).reduce((a, b) => a + b, 0);
        
        console.log(`2) After adding cart item prices we got this: $${total}`);

        // 2. Extract the subtotal from the page label
        const subTotalText = await this.subTotalLabel.textContent();
        const subTotal = Number(subTotalText.split('$')[1].trim());
        
        console.log(`3) Sub Total page has: $${subTotal}`);

        // 3. Assertion
        expect(subTotal).toBe(total); 
        console.log('4) As expected the cart item prices sum matches the subtotal shown');
    }
}

export default SummaryPage;