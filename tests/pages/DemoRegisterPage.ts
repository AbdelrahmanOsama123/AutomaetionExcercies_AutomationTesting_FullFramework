import { Locator, Page } from '@playwright/test';

export class DemoRegisterPage {
    readonly page: Page;
    readonly firstName: Locator;
    readonly lastName: Locator;
    readonly address: Locator;
    readonly emailAddress: Locator;
    readonly phone: Locator;
    readonly maleGender: Locator;
    readonly femaleGender: Locator;
    readonly cricketHobby: Locator;
    readonly moviesHobby: Locator;
    readonly hockeyHobby: Locator;
    readonly languages: Locator;
    readonly skills: Locator;
    readonly country: Locator;
    readonly yearOfBirth: Locator;
    readonly monthOfBirth: Locator;
    readonly dayOfBirth: Locator;
    readonly password: Locator;
    readonly confirmPassword: Locator;
    readonly uploadImage: Locator;
    readonly submitButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.firstName = page.locator('#firstName');
        this.lastName = page.locator('#lastName');
        this.address = page.locator('textarea.form-control');
        this.emailAddress = page.locator('#EmailAdress');
        this.phone = page.locator('#Phone');
        this.maleGender = page.locator('input[value="Male"]');
        this.femaleGender = page.locator('input[value="FeMale"]');
        this.cricketHobby = page.locator('#checkbox1');
        this.moviesHobby = page.locator('#checkbox2');
        this.hockeyHobby = page.locator('#checkbox3');
        this.languages = page.locator('#msdd');
        this.skills = page.locator('#Skills');
        this.country = page.locator('#countries');
        this.yearOfBirth = page.locator('#year');
        this.monthOfBirth = page.locator('#month');
        this.dayOfBirth = page.locator('#daybox');
        this.password = page.locator('#firstpassword');
        this.confirmPassword = page.locator('#secondpassword');
        this.uploadImage = page.locator('#imagesrc');
        this.submitButton = page.locator('#submit');
    }

    async open() {
        await this.page.goto('https://demo.automationtesting.in/Register.html');
    }

    async fillMandatoryFields(data: {
        firstName: string;
        lastName: string;
        address: string;
        emailAddress: string;
        phone: string;
        password: string;
        confirmPassword: string;
    }) {
        await this.firstName.fill(data.firstName);
        await this.lastName.fill(data.lastName);
        await this.address.fill(data.address);
        await this.emailAddress.fill(data.emailAddress);
        await this.phone.fill(data.phone);
        await this.password.fill(data.password);
        await this.confirmPassword.fill(data.confirmPassword);
    }

    async fillOptionalFields(data: {
        gender: 'Male' | 'FeMale';
        hobbies: string[];
        language: string;
        skill: string;
        country: string;
        year: string;
        month: string;
        day: string;
    }) {
        if (data.gender === 'Male') {
            await this.maleGender.check();
        } else {
            await this.femaleGender.check();
        }

        for (const hobby of data.hobbies) {
            if (hobby === 'Cricket') await this.cricketHobby.check();
            if (hobby === 'Movies') await this.moviesHobby.check();
            if (hobby === 'Hockey') await this.hockeyHobby.check();
        }

        await this.languages.click();
        await this.page.getByText(data.language, { exact: true }).click();
        await this.skills.selectOption({ label: data.skill });
        await this.country.selectOption({ label: data.country });
        await this.yearOfBirth.selectOption(data.year);
        await this.monthOfBirth.selectOption(data.month);
        await this.dayOfBirth.selectOption(data.day);
    }

    async submit() {
        await this.submitButton.click();
    }

    async isEmailInvalid() {
        return this.emailAddress.evaluate((element: HTMLInputElement) => !element.checkValidity());
    }
}
