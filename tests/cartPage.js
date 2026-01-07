const { expect } = require('@playwright/test');
class cartPage{
    constructor(page){
        this.page =page
        this.cartitems = page.locator('.cart_item');
        this.checkoutbtn = page.locator('[data-test="checkout"]');
    }
    async numberOfItemsinCart(expectedCount){
        await expect(this.cartitems).toHaveCount(expectedCount)
    }
    async clickingCheckout(){
        await this.checkoutbtn.click()
    }
}
export default cartPage