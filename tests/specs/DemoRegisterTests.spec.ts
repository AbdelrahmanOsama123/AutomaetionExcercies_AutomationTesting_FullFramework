import { test, expect } from '@playwright/test';
import { PageObjectManager } from '../pages/PageObjectManager';
import demoRegisterData from '../../test_data/DemoRegisterData';

let pageObjectManager: PageObjectManager;

 test.beforeEach(async ({ page }) => {
    pageObjectManager = new PageObjectManager(page);
    await pageObjectManager.getDemoRegisterPage().open();
});

test('Register with mandatory and optional fields using a new email', async () => {
    const data = demoRegisterData.allFieldsNewEmail;
    const registerPage = pageObjectManager.getDemoRegisterPage();

    await registerPage.fillMandatoryFields(data);
    await registerPage.fillOptionalFields({
        gender: data.gender!,
        hobbies: data.hobbies!,
        language: data.language!,
        skill: data.skill!,
        country: data.country!,
        year: data.year!,
        month: data.month!,
        day: data.day!
    });

    await registerPage.submit();
    await expect(registerPage.page).toHaveURL(/WebTable\.html/);
});

test('Register with mandatory fields only using a new email', async () => {
    const data = demoRegisterData.mandatoryOnlyNewEmail;
    const registerPage = pageObjectManager.getDemoRegisterPage();

    await registerPage.fillMandatoryFields(data);

    await registerPage.submit();
    await expect(registerPage.page).toHaveURL(/WebTable\.html/);
});

test('Register with mandatory and optional fields using an existing email', async () => {
    const data = demoRegisterData.existingEmail;
    const registerPage = pageObjectManager.getDemoRegisterPage();

    await registerPage.fillMandatoryFields(data);
    await registerPage.fillOptionalFields({
        gender: data.gender!,
        hobbies: data.hobbies!,
        language: data.language!,
        skill: data.skill!,
        country: data.country!,
        year: data.year!,
        month: data.month!,
        day: data.day!
    });

    expect(await registerPage.isEmailInvalid()).toBe(false);
    await registerPage.submit();
    await expect(registerPage.page).toHaveURL(/WebTable\.html/);
});
