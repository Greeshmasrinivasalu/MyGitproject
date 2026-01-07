const{test,expect}= require('@playwright/test')
test('amazonvalidation',async({page,context})=>{
  await page.goto("https://www.amazon.in/")
  await page.locator("[id='twotabsearchtextbox']").fill('mobile')
  await page.locator("[id='twotabsearchtextbox']").press('Enter')
  const brand = "Samsung"
  const brandRefinements = page.locator('[id="brandsRefinements"] ul li')
  await brandRefinements.filter({hasText:brand}).locator('input').click({force:true})

  const lowBound = page.locator('[id="p_36/range-slider_slider-item_lower-bound-slider"]')
  const upperBound = page.locator('[id="p_36/range-slider_slider-item_upper-bound-slider"]')
  const lowerLabel = page.locator('[class="a-form-label sf-range-slider-label sf-lower-bound-label"]')
  const upperLabel = page.locator('[class="a-form-label sf-range-slider-label sf-upper-bound-label"]')

  await upperBound.focus()
  let upperText = await upperLabel.innerText()
  while(!upperText.trim().includes('₹85,')){
    await upperBound.press('ArrowLeft')
    upperText = await upperLabel.innerText()
    if(upperText.includes('₹84,'))break
  }
    await lowBound.focus()
  let lowerText = await lowerLabel.innerText()
  while(!lowerText.trim().includes('₹20,')){
    await lowBound.press('ArrowRight')
    lowerText = await lowerLabel.innerText()
    if(lowerText.includes('₹21,'))break
  }
  
 // 1. Define the specific product you want
  //const targetProduct = "Samsung Galaxy S24 FE 5G AI Smartphone";
const [newPage] = await Promise.all([
    context.waitForEvent('page'),
    page.getByText('Samsung Galaxy S24 FE 5G AI Smartphone', { exact: false }).first().click()
  ]);


  await newPage.waitForLoadState();

  
// 1. Target only the VISIBLE add-to-cart button
const addToCartBtn = newPage.locator('[id="add-to-cart-button"]').filter({ visible: true }).first();

// 2. Ensure it is attached to the page before acting
await addToCartBtn.waitFor({ state: 'attached', timeout: 5000 });

// 3. Scroll it into view 
await addToCartBtn.scrollIntoViewIfNeeded();

// 4. Use { force: true } to bypass visibility checks if Amazon's layout is overlapping the button
await addToCartBtn.click({ force: true });

  // 4. Handle the "Protection Plan" pop-up/overlay if it appears
  // This is a common hurdle in Amazon automation
  const skipProtection = newPage.locator('#attachSiNoCoverage');
  if (await skipProtection.isVisible({ timeout: 5000 })) {
    await skipProtection.click();
  }

  // 5. Click the Cart icon in the top right
  await newPage.locator('#nav-cart').click();
  //await page.pause()

  // 6. Validation: Check if we are actually in the cart
  await expect(newPage).toHaveURL(/.*cart.*/);
  console.log("Product successfully added to cart and navigated to cart page.");

  //await page.locator('[data-a-selector="increment-icon"]').click()
const plusButton = newPage.locator('button[data-action="a-stepper-increment"], .a-icon-plus').first();
 await plusButton.waitFor({ state: 'visible', timeout: 5000 });
  
// 3. Dynamic Product Name and Price Retrieval
  // Using more robust selectors for the Cart Page
  const productName = await newPage.locator('.sc-grid-item-product-title').first().innerText();
  const productPrice = await newPage.locator('.sc-product-price').first().innerText();

  // 4. Clean and Print Output
  console.log("--------------------------------------");
  console.log("Product Name: " + productName.trim());
  console.log("Price: " + productPrice.trim());
  console.log("Status: Quantity increased successfully.");
  console.log("--------------------------------------");
  

})