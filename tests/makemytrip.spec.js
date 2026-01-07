const {test,expect} = require('@playwright/test')
import testdata from '../testdata/mmt.json'
import SearchPage from './searchPage'

test('Makemytrip validation',async({page})=>{
    const searchpage = new SearchPage(page)
    await page.goto('https://www.makemytrip.com/')
    await searchpage.commonmodelhandling()
    await searchpage.minimizngPopups()
     await searchpage.clickingFlightIcon()
     await searchpage.selectFromCity(testdata.fromCity)
     await searchpage.selectToCity(testdata.toCity)
     await searchpage.dayElement(testdata.departureDate)
     //await page.pause()
    await searchpage.travelerAndClass(testdata.adultsCount)
    await searchpage.clickSearch()
    // const cheapestPrice = await searchpage.getAndPrintLowestPrice()
    
})