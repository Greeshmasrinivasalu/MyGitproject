class searchPage{
    constructor(page){
        this.page = page;
        this.commonModel = this.page.locator('.commonModal__close');
        this.popup = this.page.locator('[alt="minimize"]');
        this.flightsTab = this.page.locator('li[data-cy="menu_Flights"]');
        this.activeFlightTab = this.page.locator('li[data-cy="menu_Flights"].active');
        
        
        this.fromField = this.page.locator('label[for="fromCity"]');
        this.fromInput = this.page.getByPlaceholder('From');
        
        //this.toField = this.page.locator('label[for="toCity"]')
        this.toField = this.page.locator('#toCity');
       this.toInput = page.locator('input[placeholder="To"]'); 
        this.dropdownOptions = page.locator('.react-autosuggest__suggestions-list li');
        
        this.dayElement = (dateString) => this.page.locator(`div[aria-label*="${dateString}"]`);

        this.traveler= this.page.locator('label[for="travellers"]')
        this.adultOption = (number) => this.page.locator(`li[data-cy="adults-${number}"]`)
        this.applyButton = this.page.locator('[data-cy="travellerApplyBtn"]');

        this.searchButton = this.page.locator('a.primaryBtn')

        this.flightPrices = this.page.locator('.priceSection .blackText'); 
        this.cheapestFilter = this.page.getByText('Cheapest'); 
        this.sortingLoader = this.page.locator('.listingLoader');

    }
    async commonmodelhandling() {
            await this.commonModel.click();
    }
    async minimizngPopups() {
            await this.popup.click();
            await this.page.mouse.click(10, 10);
            await this.page.waitForTimeout(1000); 
            await this.page.mouse.click(10, 10);

    }
     async clickingFlightIcon() {
           await this.flightsTab.click({ force: true });
           await this.popup.click();
    }
    async selectFromCity(fromCity) {
        await this.fromField.click();
        await this.fromInput.waitFor({ state: 'visible' });
        await this.fromInput.fill(fromCity);
        await this.page.waitForSelector('.react-autosuggest__suggestions-list', { state: 'visible' });
        await this.dropdownOptions.filter({ hasText: fromCity }).first().click();
    }
    async selectToCity(toCity) {
        // Many times MMT auto-opens the "To" field after selecting "From"
        // but it is safer to check visibility or click if needed
        await this.toField.click();
        await this.toInput.waitFor({ state: 'visible' });
        await this.toInput.fill(toCity);
        await this.page.waitForSelector('.react-autosuggest__suggestions-list', { state: 'visible' });
        await this.dropdownOptions.filter({ hasText: toCity }).first().click();
    }
   async selectDate(dateText) {
    // This looks for a gridcell (calendar day) with the name "Jan 29 2026"
    const targetDate = this.page.getByRole('gridcell', { name: new RegExp(dateText, 'i') });

    await targetDate.scrollIntoViewIfNeeded();
    await targetDate.click();
}
  async travelerAndClass(count){
        await this.traveler.click()
        await this.page.locator(`li[data-cy="adults-${count}"]`).click()
        await this.applyButton.click({ force: true });
        
    }
     async clickSearch() {
        await this.searchButton.click({force: true});
    }
    
    async getAndPrintLowestPrice() {
    const resultsContainer = this.page.locator('.clusterViewPrice');
    await resultsContainer.first().waitFor({ state: 'visible', timeout: 15000 });

    // 2. Click 'Cheapest' tab if available to let MMT sort it for us
    const cheapestTab = this.page.getByText('Cheapest').first();
    if (await cheapestTab.isVisible()) {
        await cheapestTab.click();
        await this.page.waitForTimeout(2000); 
    }
const priceElements = this.page.locator('.priceSection .blackText, .fontSize18.blackText');
    
    // 4. Extract all prices
    const priceStrings = await priceElements.allInnerTexts();
    
    // 5. Convert strings like "₹ 5,450" into numbers like 5450
    const prices = priceStrings
        .map(p => parseInt(p.replace(/[^0-9]/g, '')))
        .filter(p => !isNaN(p));

    if (prices.length > 0) {
        // Find the absolute minimum in the list
        const lowestPrice = Math.min(...prices);
        
        console.log(`----------------------------------------------`);
        console.log(`✅ TOTAL FLIGHTS FOUND: ${prices.length}`);
        console.log(`✅ LOWEST PRICE DETECTED: ₹${lowestPrice}`);
        console.log(`----------------------------------------------`);
        
        return lowestPrice;
    } else {
        throw new Error("❌ No prices could be extracted. Check if the results page loaded correctly.");
    }
}

}
export default searchPage;