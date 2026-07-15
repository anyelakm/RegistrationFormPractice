import { expect, Locator, Page } from "@playwright/test";

//crear una clase
export class RegisterPage{
    private readonly nameText: Locator
    private readonly emailText: Locator
    private readonly passwordText: Locator
    private readonly edad: Locator
    private readonly registerButton: Locator



    //aqui es pura localizacion
    constructor(page: Page){
        this.nameText = page.locator('input[id=\'name\']')    
        this.emailText =  page.locator('input[id=\'email\']')    
        this.passwordText = page.locator('input[id=\'password\']')   
        this.edad = page.getByRole('spinbutton', {name: 'Edad'})
        this.registerButton = page.getByRole('button', {name: 'Crear cuenta'})


    }

    //para las interacciones
    //si se quiere no hardcodear un valor, se pasa un parametro para que sea personalizado
    //y ese parametro tambien pasa en el await
    async fillfullName(name: string){
        await this.nameText.fill(name)
    }

    async fillEmail(email: string){
        await this.emailText.fill(email)
    }

    async fillPassword(password: string){
        await this.passwordText.fill(password)
    }

     async fillEdad(age: string){
        await this.edad.fill(age)
    }


    async clickonRegister(){

        await this.registerButton.click()

    }

    


    //se puede hacer todo el proceso de llenar los campos en uno solo
    /*
    async loginwithcredentials(username:string, password:string){
    await this.fillusername(username)
    await this.fillpassword(password)
    await this.clickOnLogin()
    
    }



    */
}
