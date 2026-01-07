import{test,expect} from '@playwright/test'
test('sausevalidation',async({page})=>{
    await page.goto("https://www.saucedemo.com/")
    await page.locator('[id="user-name"]').fill('standard_user')
    await page.locator('[id="password"]').fill('secret_sauce')
    await page.locator('[type="submit"]').click()
    const sort= page.locator('[class="product_sort_container"]')
    await sort.click()
    await sort.selectOption('lohi')

    
    const productcard = page.locator('.inventory_list .inventory_item')
    const count = productcard.count()
    let numofprodadded = 0
   for(let i=0;i<count;i++){
    let productTxt=await productcard.nth(i).locator('.inventory_item_name ').textContent()
    if(productTxt.includes('Sauce Labs Backpack')||productTxt.includes('Sauce Labs Bike Light'))
      await productcard.nth(i).locator('[id*="add-to-cart"]').click()
    numofprodadded++
   }
   console.log(numofprodadded)
   await page.locator('.shopping_cart_link').click()
   await expect(page.locator('[class="cart_item"]')).toHaveCount(numofprodadded)
   await page.locator('[data-test="checkout"]').click()
   

    























   
//     const cartBadge = page.locator('.shopping_cart_badge');
//       await expect(cartBadge).toHaveText('3');
//       await page.locator('[id="checkout"]').click()
//       await page.locator('[id="first-name"]').fill('greeshma')
//       await page.locator('[id="last-name"]').fill('Ahsan')
//       await page.locator('[id="postal-code"]').fill('chennai')
//       await page.locator('[id="continue"]').click()
//       const price = page.locator('[class="inventory_item_price"]')
//       const priceTexts = await price.allTextContents();
//       console.log(priceTexts)
//       const total = priceTexts
//   .map(text => Number(text.replace('$', '')))
//   .reduce((sum, price) => sum + price, 0);

// console.log('Total price:', total);
   
// const itemTotal = await page.locator('[class="summary_subtotal_label"]').textContent()
// const uiTotal = Number(
//   itemTotal.replace('Item total: $', '')
// );

// expect(total).toBe(uiTotal);
// await page.locator('[id="finish"]').click()
// const succesMessage= page.locator('[class="complete-header"]')
// await expect(succesMessage).toHaveText('Thank you for your order!')





})