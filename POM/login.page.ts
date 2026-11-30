import { Locator,Page } from "@playwright/test";

class Login{
    //decalring the properties 
    page:Page
    txtUsername:Locator
    txtPassword:Locator
    BtnSubmit:Locator
    constructor(page:Page){
        this.page=page
        this.txtUsername=page.getByLabel("Username",{exact:true})
        this.txtPassword=page.getByLabel("Password",{exact:true})
        this.BtnSubmit=page.getByRole('button',{name:"Submit",exact:true})
    }
    async loginMethod(url:string,username:string,password:string){
        await this.page.goto(url)
        await this.txtUsername.fill(username)
        await this.txtPassword.fill(password)
        await this.BtnSubmit.click()
    }
    
}
export default Login



// business utilitys -> which are reusable 