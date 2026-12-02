export interface DemoRegisterData {
    firstName: string;
    lastName: string;
    address: string;
    emailAddress: string;
    phone: string;
    password: string;
    confirmPassword: string;
    gender?: 'Male' | 'FeMale';
    hobbies?: string[];
    language?: string;
    skill?: string;
    country?: string;
    year?: string;
    month?: string;
    day?: string;
}

import demoRegisterData from './DemoRegisterData.json';

export default demoRegisterData as {
    allFieldsNewEmail: DemoRegisterData;
    mandatoryOnlyNewEmail: DemoRegisterData;
    existingEmail: DemoRegisterData;
};
