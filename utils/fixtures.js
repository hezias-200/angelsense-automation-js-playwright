import constants from '../data/constants.json' assert { type: 'json' };
import invalidData from '../data/data.json' assert { type: 'json' };
import appsettings from '../data/appsettings.json' assert { type: 'json' };

export function getValidCheckoutData() {
    return { ...constants };
}

export function getInvalidEmails() {
    return invalidData.email;
}

export function getInvalidFirstNames() {
    return invalidData.first_name;
}

export function getInvalidLastNames() {
    return invalidData.last_name;
}

export function getInvalidPhones() {
    return invalidData.phone;
}

export function getInvalidAddresses() {
    return invalidData.address;
}

export function getInvalidPostcodes() {
    return invalidData.postcode;
}

export function getValidCardData() {
    return {
        validCardNumber: appsettings.creditCArd.validCardNumber,
        validExpDate: appsettings.creditCArd.validExpDate,
        validCVC: appsettings.creditCArd.validCVC
    };
}

export function getInvalidCardData() {
    return {
        invalidCardNumber: appsettings.creditCArd.invalidCardNumber,
        invalidExpDate: appsettings.creditCArd.invalidExpDate,
        invalidCVC: appsettings.creditCArd.invalidCVC
    };
}

export function getAllInvalidData() {
    return {
        email: getInvalidEmails(),
        first_name: getInvalidFirstNames(),
        last_name: getInvalidLastNames(),
        phone: getInvalidPhones(),
        address: getInvalidAddresses(),
        postcode: getInvalidPostcodes()
    };
}

export function getCheckoutDataWithInvalidField(fieldName, invalidValue) {
    const validData = getValidCheckoutData();
    return {
        ...validData,
        [fieldName]: invalidValue
    };
}

export function getCompleteValidOrderData() {
    return {
        shipping: getValidCheckoutData(),
        payment: getValidCardData()
    };
}