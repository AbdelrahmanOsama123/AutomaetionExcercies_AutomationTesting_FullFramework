import {Page , Locator, expect} from '@playwright/test';

export class HomePage {
    readonly page : Page;
    readonly loginOrSignUpBtn : Locator;
    readonly loginMessage : Locator;
    readonly contactUsBtn : Locator;
    readonly loginText : string = "Login to your account";

    constructor(page: Page) {
        this.page = page;
        this.loginOrSignUpBtn = page.getByRole("link",{name : "Signup / Login"});
        this.loginMessage = page.locator("//h2[normalize-space()='Login to your account']");
        this.contactUsBtn = page.getByRole('link',{name : "Contact us"});
    }

    async openLoginPage(){
        await this.loginOrSignUpBtn.click();
    }
    
    async openRegisterPage(){
        await this.loginOrSignUpBtn.click();
    }

    async openContactUsPage(){
        await this.contactUsBtn.click();
    }
}