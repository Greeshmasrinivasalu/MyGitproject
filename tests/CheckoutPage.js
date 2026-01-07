class Checkoutpage{
    constructor(page) {
        this.page = page
        this.firstName =this.page.getByPlaceholder('First Name')
        this.lastName = this.page.getByPlaceholder('Last Name')
        this.postalCode = this.page.getByPlaceholder('Zip/Postal Code')
        this.continuebtn = this.page.getByRole('button',{name: 'continue'})
        
        }
  async enteringFirstname(firstName){
        await this.firstName.fill(firstName)
    }
   
    async enteringLastname(lastname){
        await this.lastName.fill(lastname)
    }   
    async enteringPostalcode(postalcode){
        await this.postalCode.fill(postalcode)
    }
    async ClickingContinuebtn(){
        await this.continuebtn.click()
    }
   
    
}
export default Checkoutpage