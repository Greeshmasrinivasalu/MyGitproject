const { test, expect } = require('@playwright/test');

test('amazonvalidation', async ({ page }) => {
    await page.goto("https://www.amazon.in/");
    await page.locator("[id='twotabsearchtextbox']").fill('mobile');
    await page.locator("[id='twotabsearchtextbox']").press('Enter');

    const brand = "Samsung";
    const brandRefinements = page.locator('[id="brandsRefinements"] ul li');
    await brandRefinements.filter({ hasText: brand }).locator('input').click({ force: true });

    // Slider Logic
    
  const lowBound = page.locator('[id="p_36/range-slider_slider-item_lower-bound-slider"]')
  const upperBound = page.locator('[id="p_36/range-slider_slider-item_upper-bound-slider"]')
  const lowerLabel = page.locator('[class="a-form-label sf-range-slider-label sf-lower-bound-label"]')
  const upperLabel = page.locator('[class="a-form-label sf-range-slider-label sf-upper-bound-label"]')

  await upperBound.focus()
  let upperText = await upperLabel.innerText()
  while(!upperText.trim().includes('₹75,')){
    await upperBound.press('ArrowLeft')
    upperText = await upperLabel.innerText()
    if(upperText.includes('₹74,'))break
  }
    await lowBound.focus()
  let lowerText = await lowerLabel.innerText()
  while(!lowerText.trim().includes('₹25,')){
    await lowBound.press('ArrowRight')
    lowerText = await lowerLabel.innerText()
    if(lowerText.includes('₹26,'))break
  }
  
  const [newPage] = await Promise.all([
    page.context().waitForEvent('page'), // Listen for the new tab
    page.getByText('Samsung Galaxy S24 5G AI Smartphone (Marble Gray, 8GB, 128GB Storage)').first().click()
  ]);

  // 3. Switch to the new tab and wait for it to load
  await newPage.waitForLoadState();
  console.log("Navigated to:", await newPage.title());

  // 4. Click Add to Cart
  // We use a robust selector for the Add to Cart button
  const addToCartButton = newPage.locator('#add-to-cart-button');
  
  // Sometimes Amazon shows a side-sheet or overlay; clicking 'force' or waiting for visibility helps
  await addToCartButton.waitFor({ state: 'visible' });
  await addToCartButton.click();

  // 5. Optional: Verify it was added
  const cartConfirmation = newPage.locator('#attach-display-right-panel-confirm-text-section, .artb-confirmation-text');
  await expect(cartConfirmation).toBeVisible();
  
  console.log("Successfully added to cart!");
    
    
});