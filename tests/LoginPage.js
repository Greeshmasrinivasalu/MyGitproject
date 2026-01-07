class Loginpage{
    constructor(page){
        this.page=page
        this.username = this.page.getByPlaceholder('Username')
        this.pasword = this.page.getByPlaceholder('Password')
        this.loginbtn= this.page.getByRole('button',{name: 'Login'})
    }
    async enteringUsername(userName){
        await this.username.fill(userName)
    }
    async enteringpassword(password){
         await this.pasword.fill(password)
    }
       async clickingLoginbtn(){
        await this.loginbtn.click()
    
    }
    
}
export default Loginpage;

