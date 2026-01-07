const{test,expect} = require('@playwright/test')
test('letcode',async({page})=>{
    await page.goto('https://letcode.in/test')
    //inputs
    await page.getByText('Edit').click()
    await page.getByPlaceholder('Enter first & last name').fill('greeshma')
    await page.locator('[id="join"]').fill('Ahsan')
    await page.keyboard.press('Tab')
   //const textbox = page.locator('input[value="ortonikc"]').innerText();
  // console.log(textbox)
   await page.locator('input[value="Koushik Chatterjee"]').clear()
   const verify = await page.locator('[id="noEdit"]')
   if(await verify.isDisabled){
    console.log("the above text box is disabled")
   }
   const Editable = page.locator('[id="dontwrite"]')
   if(await expect(Editable).not.toBeEditable()){
    console.log("it is not editable")
   }

})