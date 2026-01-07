import {test,expect} from '@playwright/test'
test('testcase2',async({page})=>{
    await page.goto("https://practicetestautomation.com/practice-test-login/")
    await page.locator('[id="username"]').fill("incorrectUser")
    await page.locator('[id="password"]').fill("Password123")
    await page.locator('[id="submit"]').click()
    const errorMessage= '[id="error"]'
    await expect (errorMessage).toBevisible()
    await expect(errorMessage).toHaveText('Your username is invalid!')
})