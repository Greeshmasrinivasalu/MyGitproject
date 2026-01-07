const{test,expect}=require('@playwright/test')
test('testcase3',async({page})=>{
    await page.goto("https://practicetestautomation.com/practice-test-login/")
    await page.locator('[id="username"]').fill("student ")
    await page.locator('[id="password"]').fill("incorrectPassword")
    await page.locator('[id="submit"]').click()
    const passworderror= page.locator('[id="error"]')
    await expect(passworderror).toHaveText('Your password is invalid!')

})