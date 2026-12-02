import {Page , Locator, expect} from '@playwright/test';

export class ContactUsPage {
    readonly page : Page;
    readonly nameTxt : Locator;
    readonly emailTxt : Locator;
    readonly subjectTxt : Locator;
    readonly messageTxt : Locator;
    readonly uploadFileBtn : Locator;
    readonly submitBtn : Locator;
    readonly contactUsMessage : Locator;
    readonly successMessage : Locator;
    
    constructor(page: Page) {
        this.page = page;
        this.nameTxt = page.getByPlaceholder("Name");
        this.emailTxt = page.locator("(//input[@placeholder='Email'])[1]")
        this.subjectTxt = page.getByPlaceholder("Subject");
        this.messageTxt = page.locator("#message");
        this.uploadFileBtn = page.locator("//input[@name='upload_file']");
        this.submitBtn = page.locator("//input[@name='submit']");
        this.contactUsMessage = page.locator("div[class='contact-form'] h2[class='title text-center']");
        this.successMessage = page.locator("//div[@class='status alert alert-success']");
    }

    async userCanContactUS_MandatoryAndOptional(name : string, email:string,subject : string,message : string,filePath : string){
        await this.nameTxt.fill(name);
        await this.emailTxt.fill(email);
        await this.subjectTxt.fill(subject);
        await this.messageTxt.fill(message);
        await this.uploadFileBtn.setInputFiles(filePath);
        await this.submitBtn.click();
    }

    async userCanContactUS_Mandatroy(name : string, email:string,subject : string,message : string){
        await this.nameTxt.fill(name);
        await this.emailTxt.fill(email);
        await this.subjectTxt.fill(subject);
        await this.messageTxt.fill(message);
        await this.submitBtn.click();
    }

}