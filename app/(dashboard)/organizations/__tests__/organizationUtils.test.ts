import {
    validateOrganizationForm,
    getStatusVariant,
    formatStatus,
    INITIAL_FORM_DATA,
    OrganizationFormData
} from '../organizationUtils';

describe('organizationUtils', () => {
    describe('validateOrganizationForm', () => {
        let validData: OrganizationFormData;

        beforeEach(() => {
            validData = {
                name: "Test Org",
                email: "test@org.com",
                phone: "+1234567890",
                emergencyName: "Emergency Contact",
                emergencyPhone: "+0987654321",
                city: "Test City",
                state: "Test State",
                country: "Test Country",
                zipCode: "12345",
                address: "123 Test St",
                status: "Pending"
            };
        });

        it('should return no errors for valid data', () => {
            const errors = validateOrganizationForm(validData);
            expect(Object.keys(errors).length).toBe(0);
        });

        it('should return error if name is empty', () => {
            validData.name = "";
            const errors = validateOrganizationForm(validData);
            expect(errors.name).toBe("Organization name is required");
        });

        it('should return error if name contains invalid characters', () => {
            validData.name = "Test Org @!!";
            const errors = validateOrganizationForm(validData);
            expect(errors.name).toBe("Only alphabets and dots allowed");
        });

        it('should return error if email is empty', () => {
            validData.email = "";
            const errors = validateOrganizationForm(validData);
            expect(errors.email).toBe("Email address is required");
        });

        it('should return error if email format is invalid', () => {
            validData.email = "invalid-email";
            const errors = validateOrganizationForm(validData);
            expect(errors.email).toBe("Invalid email format");
        });

        it('should return error if phone is empty', () => {
            validData.phone = "";
            const errors = validateOrganizationForm(validData);
            expect(errors.phone).toBe("Phone number is required");
        });

        it('should return error if phone format is invalid', () => {
            validData.phone = "abc-123";
            const errors = validateOrganizationForm(validData);
            expect(errors.phone).toBe("Only + and numbers allowed");
        });

        it('should return error if optional emergencyName contains invalid characters', () => {
            validData.emergencyName = "Emergency @";
            const errors = validateOrganizationForm(validData);
            expect(errors.emergencyName).toBe("Only alphabets and dots allowed");
        });

        it('should return error if optional emergencyPhone format is invalid', () => {
            validData.emergencyPhone = "abc-123";
            const errors = validateOrganizationForm(validData);
            expect(errors.emergencyPhone).toBe("Only + and numbers allowed");
        });

        it('should return no errors if optional emergency fields are empty', () => {
            validData.emergencyName = "";
            validData.emergencyPhone = "";
            const errors = validateOrganizationForm(validData);
            expect(Object.keys(errors).length).toBe(0);
        });

        it('should return error if city is empty', () => {
            validData.city = "";
            const errors = validateOrganizationForm(validData);
            expect(errors.city).toBe("City is required");
        });

        it('should return error if city contains numbers', () => {
            validData.city = "City 123";
            const errors = validateOrganizationForm(validData);
            expect(errors.city).toBe("Only alphabets allowed");
        });

        it('should return error if state is empty', () => {
            validData.state = "";
            const errors = validateOrganizationForm(validData);
            expect(errors.state).toBe("State is required");
        });

        it('should return error if state contains numbers', () => {
            validData.state = "State 123";
            const errors = validateOrganizationForm(validData);
            expect(errors.state).toBe("Only alphabets allowed");
        });

        it('should return error if country is empty', () => {
            validData.country = "";
            const errors = validateOrganizationForm(validData);
            expect(errors.country).toBe("Country is required");
        });

        it('should return error if country contains numbers', () => {
            validData.country = "Country 123";
            const errors = validateOrganizationForm(validData);
            expect(errors.country).toBe("Only alphabets allowed");
        });

        it('should return error if zipCode is empty', () => {
            validData.zipCode = "";
            const errors = validateOrganizationForm(validData);
            expect(errors.zipCode).toBe("Zip code is required");
        });

        it('should return error if address is empty', () => {
            validData.address = "";
            const errors = validateOrganizationForm(validData);
            expect(errors.address).toBe("Address is required");
        });
    });

    describe('getStatusVariant', () => {
        it('should return primary for ACTIVE', () => {
            expect(getStatusVariant('ACTIVE')).toBe('primary');
            expect(getStatusVariant('active')).toBe('primary');
        });

        it('should return warning for PENDING', () => {
            expect(getStatusVariant('PENDING')).toBe('warning');
            expect(getStatusVariant('pending')).toBe('warning');
        });

        it('should return error for INACTIVE', () => {
            expect(getStatusVariant('INACTIVE')).toBe('error');
            expect(getStatusVariant('inactive')).toBe('error');
        });

        it('should return neutral for unknown status', () => {
            expect(getStatusVariant('UNKNOWN')).toBe('neutral');
            expect(getStatusVariant(undefined)).toBe('neutral');
        });
    });

    describe('formatStatus', () => {
        it('should capitalize first letter and lowercase the rest', () => {
            expect(formatStatus('ACTIVE')).toBe('Active');
            expect(formatStatus('pending')).toBe('Pending');
            expect(formatStatus('inACTIVE')).toBe('Inactive');
        });

        it('should return empty string for undefined', () => {
            expect(formatStatus(undefined)).toBe('');
        });
    });
});
