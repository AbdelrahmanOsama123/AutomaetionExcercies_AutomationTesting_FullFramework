import {test,expect} from '@playwright/test';
import { PageObjectManager } from '../pages/PageObjectManager';

let pageObjectManager : PageObjectManager;

test.beforeAll("Running before all tests",()=>{
    console.log("Running before all tests");
});

test.beforeEach("Running before each test",async ({page})=>{
    pageObjectManager = new PageObjectManager(page);
    
    await pageObjectManager.openWebsite();
    console.log("Running before each test");
});

test('Register with new email' , async ({page}) =>{
    await pageObjectManager.getHomePage().openRegisterPage();
    await expect(pageObjectManager.getRegsiterPage().registerMessage).toContainText("New User Signup!")

    await pageObjectManager.getRegsiterPage().userCanRegister("Abdelrhaman Osama", "abdelrahmanosama8888@gmail.com");
    await expect(pageObjectManager.getRegsiterPage().enterAccountMessage).toHaveText("Enter Account Information")

    await pageObjectManager.getRegsiterPage().userCanEnterAccountInformation("a123456789", "1", "5", "1999", "abdelrahman", "osama", "itworx", "gize", "elsayeda", 0, "akfha", "gaga", "19764", "010134440554");

    await expect(pageObjectManager.getRegsiterPage().successMessage).toHaveText("Account Created!");

    await pageObjectManager.getRegsiterPage().userCanContinueAccount();

    await expect(pageObjectManager.getRegsiterPage().deleteAccountBtn).toBeEnabled();

    await pageObjectManager.getRegsiterPage().userCanDeleteAccount();

    await expect(pageObjectManager.getRegsiterPage().deleteSuccessMessage).toContainText("Account Deleted!");

    await pageObjectManager.getRegsiterPage().userCanContinueAccount();
});

test.only('Register with exist email' , async ({page}) =>{
    await pageObjectManager.getHomePage().openRegisterPage();
    await expect(pageObjectManager.getRegsiterPage().registerMessage).toContainText("New User Signup!")

    await pageObjectManager.getRegsiterPage().userCanRegister("Abdelrhaman Osama", "abdelrahmanosama769@gmail.com");
    await expect(pageObjectManager.getRegsiterPage().failedMessage).toHaveText("Email Address already exist!");
});



test.afterEach("Running after each test",async ({page})=>{
    console.log("Running after each test");
});

test.afterAll("Running after all tests",async ({})=>{
    console.log("Running after all tests");
});
