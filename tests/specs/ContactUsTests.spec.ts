import {test,expect} from '@playwright/test';
import {HomePage} from '../pages/HomePage';
import { ContactUsPage } from '../pages/ContactUsPage';

let homePage : HomePage;
let contactUsPage : ContactUsPage;

test.beforeAll("Running before all tests",()=>{
    console.log("Running before all tests");
});

test.beforeEach("Running before each test",async ({page})=>{
    homePage = new HomePage(page);
    contactUsPage = new ContactUsPage(page);
    
    await homePage.openWebsite();
    console.log("Running before each test");
});

test('Contact Us with all valid mandatory & optional fields' , async ({page}) =>{
    await homePage.openContactUsPage();
    await expect(contactUsPage.contactUsMessage).toHaveText("Get In Touch")

    page.once('dialog', async dialog => {
        expect(dialog.message()).toBe("Press OK to proceed!");
        await dialog.accept();
    });

    await contactUsPage.userCanContactUS_MandatoryAndOptional("Abdelrahman Osama", "abdelrahmanosama@gmail.com", "Complain", "My order doesn't deliver!", "./Files/Playwright Automation with TypeScript.pdf")
    await expect(contactUsPage.successMessage).toContainText("Success! Your details have been submitted successfully.")
    
});

test('Contact Us with all valid mandatory fields' , async ({page}) =>{
    await homePage.openContactUsPage();
    await expect(contactUsPage.contactUsMessage).toHaveText("Get In Touch");

    page.once('dialog', async dialog => {
        expect(dialog.message()).toBe("Press OK to proceed!");
        await dialog.accept();
    });

    await contactUsPage.userCanContactUS_Mandatroy("Abdelrahman Osama", "abdelrahmanosama@gmail.com", "Complain", "My order doesn't deliver!")
    await expect(contactUsPage.successMessage).toContainText("Success! Your details have been submitted successfully.")
    
});



test.afterEach("Running after each test",async ({page})=>{
    console.log("Running after each test");
});

test.afterAll("Running after all tests",async ({})=>{
    console.log("Running after all tests");
});
