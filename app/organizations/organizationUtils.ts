import { Organization } from "@/lib/api/services/organizationService";

export interface OrganizationFormData {
    name: string;
    email: string;
    phone: string;
    emergencyName: string;
    emergencyPhone: string;
    city: string;
    state: string;
    country: string;
    zipCode: string;
    address: string;
    status: string;
}

export const INITIAL_FORM_DATA: OrganizationFormData = {
    name: "",
    email: "",
    phone: "",
    emergencyName: "",
    emergencyPhone: "",
    city: "",
    state: "",
    country: "",
    zipCode: "",
    address: "",
    status: "Pending"
};

export function validateOrganizationForm(formData: OrganizationFormData): Record<string, string> {
    const newErrors: Record<string, string> = {};

    // Regex Patterns
    const alphaDotRegex = /^[a-zA-Z\s.]+$/;
    const phoneRegex = /^[0-9+]+$/;
    const alphaRegex = /^[a-zA-Z\s]+$/;

    // Organization Name: Not empty, Alphabets, dot
    if (!formData.name.trim()) {
        newErrors.name = "Organization name is required";
    } else if (!alphaDotRegex.test(formData.name)) {
        newErrors.name = "Only alphabets and dots allowed";
    }

    // Email
    if (!formData.email.trim()) {
        newErrors.email = "Email address is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        newErrors.email = "Invalid email format";
    }

    // Phone Number: + and numerics
    if (!formData.phone.trim()) {
        newErrors.phone = "Phone number is required";
    } else if (!phoneRegex.test(formData.phone)) {
        newErrors.phone = "Only + and numbers allowed";
    }

    // Emergency Name (Optional): Alphabets, dot
    if (formData.emergencyName.trim() && !alphaDotRegex.test(formData.emergencyName)) {
        newErrors.emergencyName = "Only alphabets and dots allowed";
    }

    // Emergency Phone (Optional): + and numerics
    if (formData.emergencyPhone.trim() && !phoneRegex.test(formData.emergencyPhone)) {
        newErrors.emergencyPhone = "Only + and numbers allowed";
    }

    // City: Alphabets Mandatory
    if (!formData.city.trim()) {
        newErrors.city = "City is required";
    } else if (!alphaRegex.test(formData.city)) {
        newErrors.city = "Only alphabets allowed";
    }

    // State: Alphabets Mandatory
    if (!formData.state.trim()) {
        newErrors.state = "State is required";
    } else if (!alphaRegex.test(formData.state)) {
        newErrors.state = "Only alphabets allowed";
    }

    // Country: Alphabets Mandatory
    if (!formData.country.trim()) {
        newErrors.country = "Country is required";
    } else if (!alphaRegex.test(formData.country)) {
        newErrors.country = "Only alphabets allowed";
    }

    // Zip Code: Mandatory
    if (!formData.zipCode.trim()) {
        newErrors.zipCode = "Zip code is required";
    }

    // Address: Mandatory
    if (!formData.address.trim()) {
        newErrors.address = "Address is required";
    }

    return newErrors;
}

export function getStatusVariant(status: string | undefined): "success" | "warning" | "neutral" | "error" | "primary" {
    const s = status?.toUpperCase();
    if (s === "ACTIVE") return "primary";
    if (s === "PENDING") return "warning";
    if (s === "INACTIVE") return "error";
    return "neutral";
}

export function formatStatus(status: string | undefined): string {
    if (!status) return "";
    return status.charAt(0).toUpperCase() + status.slice(1).toLowerCase();
}
