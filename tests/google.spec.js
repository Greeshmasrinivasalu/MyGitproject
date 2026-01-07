const{test,expect}= require('@playwright/test')
test('googlevalidation',async({page})=>{
    await page.goto("https://www.google.com/")
    const listOfLanuguages = await page.locator('[id="SIvCob"] a').allTextContents()
    console.log(listOfLanuguages)
})