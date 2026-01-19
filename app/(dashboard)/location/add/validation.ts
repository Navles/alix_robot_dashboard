import { LocationFormData } from "./types";

export const validateBasicInfo = (formData: LocationFormData): Record<string, string> => {
    const errors: Record<string, string> = {};

    if (!formData.organizationId || formData.organizationId === 'all') {
        // strict check if 'all' is not a valid selection for creation, assuming 'all' means "All Organizations" filter
        // but in context, maybe we need a specific org. leaving as is from original basic info logic or lack thereof? 
        // Original BasicInfo didn't seem to validate organizationId explicitly in the `validate` function shown in `view_file`.
        // It only validated locationName, contactName, contactNo, address.
        // I will add it if it makes sense, but let's stick to the requested fields first.
        // Actually, let's look at the original `BasicInfo.tsx` again.
        // Original: `if (!formData.locationName) ...`
        // I will stick to original + new fields.
    }

    if (!formData.locationName.trim()) errors.locationName = 'Location name is required';
    if (!formData.contactName.trim()) errors.contactName = 'Contact name is required';
    if (!formData.contactNo.trim()) {
        errors.contactNo = 'Contact number is required';
    } else if (!/^\d{5,15}$/.test(formData.contactNo.replace(/\D/g, ''))) {
        errors.contactNo = 'Contact number must be between 5 and 15 digits';
    }

    if (!formData.email.trim()) {
        errors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        errors.email = 'Invalid email format';
    }

    if (!formData.emergencyContactName.trim()) errors.emergencyContactName = 'Emergency contact name is required';

    if (!formData.emergencyContactNumber.trim()) {
        errors.emergencyContactNumber = 'Emergency contact number is required';
    } else if (!/^\d{5,15}$/.test(formData.emergencyContactNumber.replace(/\D/g, ''))) {
        errors.emergencyContactNumber = 'Emergency number must be between 5 and 15 digits';
    }

    if (!formData.address.trim()) errors.address = 'Address is required';
    if (!formData.state.trim()) errors.state = 'State is required';
    if (!formData.country.trim()) errors.country = 'Country is required';

    if (!formData.zipCode.trim()) {
        errors.zipCode = 'Zip code is required';
    } else if (!/^\d{4,10}$/.test(formData.zipCode.replace(/\D/g, ''))) {
        errors.zipCode = 'Invalid zip code format';
    }

    return errors;
};
