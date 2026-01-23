import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { OrganizationModals } from '../../components/OrganizationModals';
import { useOrganization } from '../../OrganizationContext';
import { INITIAL_FORM_DATA } from '../../organizationUtils';

// Mock the context hook
jest.mock("../../OrganizationContext", () => ({
    useOrganization: jest.fn()
}));

// Mock Dialog to ensure its content is always rendered when open
jest.mock("@/components/common/Dialog", () => ({
    __esModule: true,
    default: ({ children, isOpen, title, footer, onClose }: any) => isOpen ? (
        <div data-testid="mock-dialog">
            <h1>{title}</h1>
            <button onClick={onClose}>Close</button>
            {children}
            {footer}
        </div>
    ) : null
}));

describe('OrganizationModals', () => {
    const mockHandleInputChange = jest.fn();
    const mockHandleSelectChange = jest.fn();
    const mockHandleSubmit = jest.fn();
    const mockHandleCloseModal = jest.fn();

    const baseContext = {
        isAddModalOpen: true,
        isEditMode: false,
        formData: INITIAL_FORM_DATA,
        errors: {},
        handleInputChange: mockHandleInputChange,
        handleSelectChange: mockHandleSelectChange,
        handleSubmit: mockHandleSubmit,
        handleCloseModal: mockHandleCloseModal
    };

    it('should render the add organization modal', () => {
        (useOrganization as jest.Mock).mockReturnValue(baseContext);
        render(<OrganizationModals />);
        expect(screen.getAllByText('Add Organization').length).toBeGreaterThan(0);
        expect(screen.getByPlaceholderText('Enter organization name')).toBeInTheDocument();
    });

    it('should render the edit organization modal', () => {
        (useOrganization as jest.Mock).mockReturnValue({
            ...baseContext,
            isEditMode: true
        });
        render(<OrganizationModals />);
        expect(screen.getByText('Edit Organization')).toBeInTheDocument();
        // Should also render status field in edit mode
        expect(screen.getByText('Status')).toBeInTheDocument();
    });

    it('should show validation errors', () => {
        (useOrganization as jest.Mock).mockReturnValue({
            ...baseContext,
            errors: { name: 'Name is required' }
        });
        render(<OrganizationModals />);
        expect(screen.getByText('Name is required')).toBeInTheDocument();
    });

    it('should handle input changes', () => {
        (useOrganization as jest.Mock).mockReturnValue(baseContext);
        render(<OrganizationModals />);
        const input = screen.getByPlaceholderText('Enter organization name');
        fireEvent.change(input, { target: { value: 'New Org' } });
        expect(mockHandleInputChange).toHaveBeenCalled();
    });

    it('should handle submit', () => {
        (useOrganization as jest.Mock).mockReturnValue(baseContext);
        render(<OrganizationModals />);
        const submitBtn = screen.getByRole('button', { name: /Add Organization/i });
        fireEvent.click(submitBtn);
        expect(mockHandleSubmit).toHaveBeenCalled();
    });

    it('should handle status change in edit mode', () => {
        (useOrganization as jest.Mock).mockReturnValue({
            ...baseContext,
            isEditMode: true
        });
        render(<OrganizationModals />);

        // Find the select element and change it
        // Assuming Select component renders a standard select or can be targeted by name/label
        // If it's a custom Select that uses hidden input or buttons, we might need to adjust
        // For standard select:
        const select = screen.getByRole('combobox');
        fireEvent.change(select, { target: { value: 'Active' } });
        expect(mockHandleSelectChange).toHaveBeenCalled();
    });

    it('should show error styles for invalid address', () => {
        (useOrganization as jest.Mock).mockReturnValue({
            ...baseContext,
            isAddModalOpen: true,
            errors: { address: "Address is too long" }
        });
        render(<OrganizationModals />);
        const textarea = screen.getByPlaceholderText('Enter organization address');
        expect(textarea).toHaveClass('border-red-500');
    });

    it('should show normal styles for valid address', () => {
        (useOrganization as jest.Mock).mockReturnValue({
            ...baseContext,
            isAddModalOpen: true,
            errors: {}
        });
        render(<OrganizationModals />);
        const textarea = screen.getByPlaceholderText('Enter organization address');
        expect(textarea).not.toHaveClass('border-red-500');
    });
});
