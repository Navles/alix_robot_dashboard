import { LocationFormData } from "./types";
import { parsePhoneNumberFromString, CountryCode } from 'libphonenumber-js';

export const validateBasicInfo = (formData: LocationFormData): Record<string, string> => {
    const errors: Record<string, string> = {};

    // Name validation: Do not able to accept special character or numbers in name
    const nameRegex = /^[a-zA-Z\s]+$/;
    if (!formData.locationName.trim()) {
        errors.locationName = 'Location name is required';
    } else if (!nameRegex.test(formData.locationName)) {
        errors.locationName = 'Location name cannot contain special characters';
    }

    if (!formData.contactName.trim()) {
        errors.contactName = 'Contact name is required';
    } else if (!nameRegex.test(formData.contactName)) {
        errors.contactName = 'Contact name cannot contain special characters';
    }

    if (!formData.emergencyName.trim()) {
        errors.emergencyContactName = 'Emergency contact name is required';
    } else if (!nameRegex.test(formData.emergencyName)) {
        errors.emergencyName = 'Emergency contact name cannot contain special characters';
    }

    // Phone validation based on international code
    const validatePhone = (phone: string, code: string, isoCountry: string) => {
        if (!phone.trim()) return 'Phone number is required';
        try {
            // Combine code and number for robust validation
            const fullPhone = `+${code}${phone}`;
            const phoneNumber = parsePhoneNumberFromString(fullPhone, isoCountry as CountryCode);
            if (!phoneNumber || !phoneNumber.isValid()) {
                return 'Invalid mobile number for selected country';
            }
        } catch (e) {
            return 'Invalid phone format';
        }
        return null;
    };

    const contactError = validatePhone(formData.contactNumber, formData.countryCode, formData.country);
    if (contactError) errors.contactNumber = contactError;

    const emergencyError = validatePhone(formData.emergencyNumber, formData.emergencyCountryCode, formData.country);
    if (emergencyError) errors.emergencyContactNumber = emergencyError;

    if (!formData.contactEmail.trim()) {
        errors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.contactEmail)) {
        errors.contactEmail = 'Invalid email format';
    }

    // Address validation: allow particular special character to get address (e.g. , . # / -)
    const addressRegex = /^[a-zA-Z0-9\s,.\-#/()]+$/;
    if (!formData.address.trim()) {
        errors.address = 'Address is required';
    } else if (!addressRegex.test(formData.address)) {
        errors.address = 'Address contains invalid special characters';
    }

    if (!formData.state.trim()) errors.state = 'State is required';
    if (!formData.country.trim()) errors.country = 'Country is required';

    if (!formData.zipCode.trim()) {
        errors.zipCode = 'Zip code is required';
    } else if (!/^\d{4,10}$/.test(formData.zipCode.replace(/\D/g, ''))) {
        errors.zipCode = 'Invalid zip code format';
    }

    return errors;
};
