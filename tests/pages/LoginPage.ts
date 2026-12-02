import {Page , Locator, expect} from '@playwright/test';

export class LoginPage {
    readonly page : Page;
    readonly usernameTxt : Locator;
    readonly passwordTxt : Locator;
    readonly loginBtn : Locator;
    readonly logoutBtn : Locator;
    readonly failedMessage : Locator;
    readonly failedMessageText : string = "Your email or password is incorrect!";

    constructor(page : Page){
        this.page = page;
        this.usernameTxt = page.getByPlaceholder("Email Address");
        this.passwordTxt = page.getByPlaceholder("Password");
        this.loginBtn = page.getByRole("button",{name : "Login"});
        this.logoutBtn = page.getByRole("link",{name: "Logout"});
        this.failedMessage = page.locator("body > section:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > form:nth-child(2) > p:nth-child(4)");
    }

    async userCanLogin(username : string , password : string){
        await this.usernameTxt.nth(0).fill(username);
        await this.passwordTxt.fill(password);
        await this.loginBtn.click();
    }

    async userCanLogout(){
        await this.logoutBtn.click();
    }
}