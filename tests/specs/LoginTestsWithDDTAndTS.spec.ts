import {test,expect} from '@playwright/test';
import { PageObjectManager } from '../pages/PageObjectManager';
import loginHappyData from '../../test_data/LoginHappyData';
import loginNegativeData from '../../test_data/LoginNegativeData';


let pageObjectManager : PageObjectManager;

test.beforeAll("Running before all tests",()=>{
    console.log("Running before all tests");
});

test.beforeEach("Running before each test",async ({page})=>{
    pageObjectManager = new PageObjectManager(page);
    
    await pageObjectManager.openWebsite();
    console.log("Running before each test");
});

test.describe('Login Suite',()=>{
    test('Login with valid credentials' , async ({page}) =>{
        await pageObjectManager.getHomePage().openLoginPage();
        await expect(pageObjectManager.getHomePage().loginMessage).toContainText("Login to your account");

        await pageObjectManager.getLoginPage().userCanLogin(loginHappyData.username, loginHappyData.password);
        await expect(pageObjectManager.getLoginPage().logoutBtn).toBeEnabled();

        await pageObjectManager.getLoginPage().userCanLogout();
        await expect(pageObjectManager.getHomePage().loginMessage).toContainText("Login to your account");
    });

    loginNegativeData.forEach(({username,password,expected})=>{
        test(`Invalid Login with ${expected}` , async ({page}) =>{
                await pageObjectManager.getHomePage().openLoginPage();
                await expect(pageObjectManager.getHomePage().loginMessage).toContainText("Login to your account");

                await pageObjectManager.getLoginPage().userCanLogin(username, password);
                await expect(pageObjectManager.getLoginPage().failedMessage).toContainText("Your email or password is incorrect!");
        });
    });
})

test.afterEach("Running after each test",async ({page})=>{
    console.log("Running after each test");
});

test.afterAll("Running after all tests",async ({})=>{
    console.log("Running after all tests");
});
