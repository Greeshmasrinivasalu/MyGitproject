const { test, expect } = require('@playwright/test');
// 1. Import your Excel utility
const { dataFromExcel } = require('../utils/excelUtils'); 

// 2. Load the data from Excel instead of JSON
// This creates an array of objects where each object is a row from your sheet
const loginData = dataFromExcel('./testdata/logindata.xlsx', 'Sheet1');

test.describe.parallel('parallel runners', () => {
    let i = 1;

    // 3. Loop through the rows from your Excel file
    for (const data of loginData) {
        
        test(`Test ${i++}: ${data.username}`, async ({ page }) => {
            await page.goto('/practice-test-login/');
            
            // Use column headers from Excel: data.username and data.password
            await page.locator('input[id="username"]').fill(data.validUsername);
            await page.locator('input[type="password"]').fill(data.validPassword);
            await page.locator('button#submit').click();

            // Logic from your screenshot to handle different credentials
            if (data.username === "student" && data.password === "Password123") {
                const errorMsg = page.locator('[id="error"]');
                await expect(errorMsg).toBeVisible();
                console.log(await errorMsg.textContent());

            } else if (data.username === "student" && data.password === "Password12") {
                const errorMsg = page.locator('[id="error"]');
                const errorTxt = await errorMsg.textContent();
                await expect(errorMsg).toBeVisible();
                console.log(errorTxt);

            } else {
                // Success path
                await page.waitForLoadState('load');
                const successMessage = await page.locator('p strong').textContent();
                console.log(successMessage);
                await page.pause()
                
                // Verify logout or home link is visible as per your screenshot
                await page.waitForSelector('a[href*="/practice-test-login/"]', { state: 'visible' });
                await expect(page.locator('a[href*="/practice-test-login/"]')).toBeVisible();
            }
        });
    }
});