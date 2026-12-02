import {Page , Locator, expect} from '@playwright/test';

export class RegisterPage {
    readonly page : Page;
    readonly nameTxt : Locator;
    readonly emailTxt : Locator;
    readonly submitBtn : Locator;
    readonly registerMessage : Locator;
    readonly enterAccountMessage : Locator;
    readonly failedMessage : Locator;
    readonly genderRadioBtn : Locator;
    readonly passwordTxt : Locator;
    readonly daysList : Locator;
    readonly monthsList : Locator;
    readonly yearsList : Locator;
    readonly newsLetterCheckBox : Locator;
    readonly specialOffersCheckBox : Locator;
    readonly firstNameTxt : Locator;
    readonly lastNameTxt : Locator;
    readonly companyTxt : Locator;
    readonly address1Txt : Locator;
    readonly address2Txt : Locator;
    readonly countryList : Locator;
    readonly stateTxt : Locator;
    readonly cityTxt : Locator;
    readonly zipCodeTxt : Locator;
    readonly mobileNumberTxt : Locator;
    readonly createAccountBtn : Locator;
    readonly successMessage : Locator;
    readonly continueBtn : Locator;
    readonly deleteAccountBtn : Locator;
    readonly deleteSuccessMessage : Locator;

    constructor(page : Page){
        this.page = page;
        this.nameTxt = page.locator("//input[@placeholder='Name']");
        this.emailTxt = page.locator("//input[@data-qa='signup-email']");
        this.submitBtn = page.locator("//button[normalize-space()='Signup']");
        this.registerMessage = page.locator("div[class='signup-form'] h2");
        this.enterAccountMessage = page.locator("//b[normalize-space()='Enter Account Information']");
        this.failedMessage = page.locator("//p[normalize-space()='Email Address already exist!']");
        this.genderRadioBtn = page.locator("#id_gender1");
        this.passwordTxt = page.locator("#password");
        this.daysList = page.locator("#days");
        this.monthsList = page.locator("#months");
        this.yearsList = page.locator("#years");
        this.newsLetterCheckBox = page.locator("#newsletter");
        this.specialOffersCheckBox = page.locator("#optin");
        this.firstNameTxt = page.locator("#first_name");
        this.lastNameTxt = page.locator("#last_name");
        this.companyTxt = page.locator("#company");
        this.address1Txt = page.locator("#address1");
        this.address2Txt = page.locator("#address2");
        this.countryList = page.locator("#country");
        this.stateTxt = page.locator("#state");
        this.cityTxt = page.locator("#city");
        this.zipCodeTxt = page.locator("#zipcode");
        this.mobileNumberTxt = page.locator("#mobile_number");
        this.createAccountBtn = page.locator("button[data-qa='create-account']")
        this.successMessage = page.locator("h2[class='title text-center'] b");
        this.continueBtn = page.getByRole("link",{name :"Continue"});
        this.deleteAccountBtn = page.getByRole("link",{name :"Delete Account"});
        this.deleteSuccessMessage = page.locator("h2[class='title text-center'] b");
    }

    async userCanRegister(name : string,email : string){
        await this.nameTxt.fill(name);
        await this.emailTxt.fill(email);
        await this.submitBtn.click();
    }

    async userCanEnterAccountInformation(password : string,day:string,month : string,year:string,
        firstName : string, lastName : string, company: string,address1 : string,address2:string,
        country : number,state : string , city: string, zipCode : string,mobileNumber : string
    ){
        await this.genderRadioBtn.click();
        
        await this.passwordTxt.fill(password);
        
        await this.daysList.selectOption(day);
        await this.monthsList.selectOption({value : month});
        await this.yearsList.selectOption({label : year});

        await this.newsLetterCheckBox.click();
        await this.specialOffersCheckBox.click();

        await this.firstNameTxt.fill(firstName);
        await this.lastNameTxt.fill(lastName);
        await this.companyTxt.fill(company);
        await this.address1Txt.fill(address1);
        await this.address2Txt.fill(address2);

        await this.countryList.selectOption({index:country});
        
        await this.stateTxt.fill(state);
        await this.cityTxt.fill(city);
        await this.zipCodeTxt.fill(zipCode);
        await this.mobileNumberTxt.fill(mobileNumber);

        await this.createAccountBtn.click();
    }

    async userCanContinueAccount(){
        await this.continueBtn.click();
    }

    async userCanDeleteAccount(){
        await this.deleteAccountBtn.click();
    }
}