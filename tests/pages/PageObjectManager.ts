import {Page} from '@playwright/test';
import { LoginPage } from './LoginPage';
import { HomePage } from './HomePage';
import { RegisterPage } from './RegisterPage';
import { ContactUsPage } from './ContactUsPage';
import { DemoRegisterPage } from './DemoRegisterPage';


export class PageObjectManager {
    readonly page : Page;
    readonly loginPage : LoginPage;
    readonly homePage : HomePage;
    readonly registerPage : RegisterPage;
    readonly contactUsPage : ContactUsPage;
    readonly demoRegisterPage : DemoRegisterPage;
    readonly url : string = "https://automationexercise.com/";

    constructor(page : Page){
        this.page = page;
        this.loginPage = new LoginPage(page);
        this.homePage = new HomePage(page);
        this.registerPage = new RegisterPage(page);
        this.contactUsPage = new ContactUsPage(page);
        this.demoRegisterPage = new DemoRegisterPage(page);
    }

    async openWebsite(){
        await this.page.goto(this.url);
    }

    getHomePage(){
        return this.homePage;
    }

    getLoginPage(){
        return this.loginPage;
    }

    getRegsiterPage(){
        return this.registerPage;
    }

    getCotnactUsPage(){
        return this.contactUsPage;
    }

    getDemoRegisterPage(){
        return this.demoRegisterPage;
    }
}