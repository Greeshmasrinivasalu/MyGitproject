class InventoryPage{
    constructor(page){
        this.page =page
        this.inventoryitem= '.inventory_list .inventory_item'
        this.addToCartBtn = 'button[id^="add-to-cart"]';
        this.cartIcon ='.shopping_cart_link'
    }
    async addingproducttoCart(productlist){
        let numofProductadded = 0
        for(let product of productlist){
            const productCard = this.page.locator(this.inventoryitem).filter({ hasText: product });
            await productCard.getByRole('button', { name: /add to cart/i }).click();
            numofProductadded++
        }
        return numofProductadded
    }
    async clickingOncarticon(){
        await this.page.locator(this.cartIcon).click()
    }
}
export default InventoryPage