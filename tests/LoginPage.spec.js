const {test,expect} = require('@playwright/test')
import testdata from '../testdata/Loginpage.json'
import Loginpage from './LoginPage'
import InventoryPage from './InventoryPage'
import cartPage from './cartPage'
import Checkoutpage from './CheckoutPage'
import SummaryPage from './SummaryPage'

test('Login Page validations',async({page})=>{
    const loginPage = new Loginpage(page)
    const inventoryPage = new InventoryPage(page)
    const cartpage = new cartPage(page) 
    const checkout = new Checkoutpage(page)
    const summarypage = new SummaryPage(page)
    
    await page.goto('https://www.saucedemo.com/')
    await loginPage.enteringUsername(testdata.userName)
    await loginPage.enteringpassword(testdata.password)
    await loginPage.clickingLoginbtn()

    const count = await inventoryPage.addingproducttoCart(testdata.productsToBuy)
    await inventoryPage.clickingOncarticon()
   // await page.pause()

    await cartpage.numberOfItemsinCart(count)
    await cartpage.clickingCheckout()

    await checkout.enteringFirstname(testdata.firstName)
    await checkout.enteringLastname(testdata.lastname)
    await checkout.enteringPostalcode(testdata.postalcode)
    await checkout.ClickingContinuebtn()

    await summarypage.validateTotalPrice()



})