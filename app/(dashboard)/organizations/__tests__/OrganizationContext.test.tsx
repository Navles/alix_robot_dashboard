import React from 'react';
import { render, act, waitFor } from '@testing-library/react';
import { OrganizationProvider, useOrganization } from '../OrganizationContext';
import { organizationService } from "@/lib/api/services/organizationService";
import * as organizationUtils from '../organizationUtils';

// Mock the organization service
jest.mock("@/lib/api/services/organizationService", () => ({
    organizationService: {
        getOrganizations: jest.fn(),
        searchOrganizations: jest.fn(),
        getOrganizationByCode: jest.fn(),
        createOrganization: jest.fn(),
        updateOrganization: jest.fn(),
        deleteOrganization: jest.fn(),
    }
}));

// Mock organizationUtils to control validation
jest.mock('../organizationUtils', () => {
    const original = jest.requireActual('../organizationUtils');
    return {
        ...original,
        validateOrganizationForm: jest.fn(original.validateOrganizationForm),
    };
});

// Helper component to access the context
const TestComponent = ({ callback }: { callback: (context: any) => void }) => {
    try {
        const context = useOrganization();
        callback(context);
    } catch (e) {
        // Allow testing error boundary
    }
    return null;
};

describe('OrganizationContext', () => {
    const mockData = {
        data: [
            { orgCode: 'ORG1', orgName: 'Org 1', status: 'ACTIVE' },
            { orgCode: 'ORG2', orgName: 'Org 2', status: 'PENDING' }
        ],
        total: 2
    };

    beforeEach(() => {
        jest.clearAllMocks();
        (organizationService.getOrganizations as jest.Mock).mockResolvedValue(mockData);
        (organizationService.searchOrganizations as jest.Mock).mockResolvedValue(mockData);
        (organizationUtils.validateOrganizationForm as jest.Mock).mockImplementation(
            jest.requireActual('../organizationUtils').validateOrganizationForm
        );
    });

    it('should fetch data on mount', async () => {
        let contextValue: any;
        render(
            <OrganizationProvider>
                <TestComponent callback={(value) => { contextValue = value; }} />
            </OrganizationProvider>
        );

        await waitFor(() => {
            expect(organizationService.getOrganizations).toHaveBeenCalled();
        }, { timeout: 3000 });

        await waitFor(() => {
            expect(contextValue.data).toEqual(mockData.data);
            expect(contextValue.rowCount).toBe(2);
        });
    });

    it('should handle pagination changes', async () => {
        let contextValue: any;
        render(
            <OrganizationProvider>
                <TestComponent callback={(value) => { contextValue = value; }} />
            </OrganizationProvider>
        );

        await act(async () => {
            contextValue.setPagination({ pageIndex: 1, pageSize: 20 });
        });

        await waitFor(() => {
            expect(organizationService.getOrganizations).toHaveBeenCalledWith(expect.objectContaining({
                pageNo: 1,
                pageSize: 20
            }));
        });
    });

    it('should handle search filtering', async () => {
        let contextValue: any;
        render(
            <OrganizationProvider>
                <TestComponent callback={(value) => { contextValue = value; }} />
            </OrganizationProvider>
        );

        await act(async () => {
            contextValue.setColumnFilters([{ id: 'orgName', value: 'Search' }, { id: 'status', value: 'Active' }]);
        });

        await waitFor(() => {
            expect(organizationService.searchOrganizations).toHaveBeenCalledWith(expect.objectContaining({
                orgName: 'Search',
                status: 'Active'
            }));
        });
    });

    it('should handle edit mode', async () => {
        (organizationService.getOrganizationByCode as jest.Mock).mockResolvedValue(mockData.data[0]);
        let contextValue: any;
        render(
            <OrganizationProvider>
                <TestComponent callback={(value) => { contextValue = value; }} />
            </OrganizationProvider>
        );

        await act(async () => {
            await contextValue.handleEdit('ORG1');
        });

        expect(contextValue.isEditMode).toBe(true);
        expect(contextValue.editingId).toBe('ORG1');
        expect(contextValue.isAddModalOpen).toBe(true);
        expect(contextValue.formData.name).toBe('Org 1');
    });

    it('should handle delete operation', async () => {
        window.confirm = jest.fn(() => true);
        (organizationService.deleteOrganization as jest.Mock).mockResolvedValue({});
        let contextValue: any;
        render(
            <OrganizationProvider>
                <TestComponent callback={(value) => { contextValue = value; }} />
            </OrganizationProvider>
        );

        await act(async () => {
            await contextValue.handleDelete('ORG1');
        });

        expect(organizationService.deleteOrganization).toHaveBeenCalledWith('ORG1');
        expect(organizationService.getOrganizations).toHaveBeenCalledTimes(2);
    });

    it('should handle cancel in handleDelete', async () => {
        window.confirm = jest.fn(() => false);
        let contextValue: any;
        render(
            <OrganizationProvider>
                <TestComponent callback={(value) => { contextValue = value; }} />
            </OrganizationProvider>
        );

        await act(async () => {
            await contextValue.handleDelete('ORG1');
        });

        expect(organizationService.deleteOrganization).not.toHaveBeenCalled();
    });

    it('should handle errors in handleDelete', async () => {
        window.confirm = jest.fn(() => true);
        (organizationService.deleteOrganization as jest.Mock).mockRejectedValue(new Error('Delete Error'));
        const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => { });
        let contextValue: any;
        render(
            <OrganizationProvider>
                <TestComponent callback={(value) => { contextValue = value; }} />
            </OrganizationProvider>
        );

        await act(async () => {
            await contextValue.handleDelete('ORG1');
        });

        expect(consoleSpy).toHaveBeenCalledWith('Failed to delete organization', expect.any(Error));
        consoleSpy.mockRestore();
    });

    it('should handle form input changes and clear errors', async () => {
        let contextValue: any;
        render(
            <OrganizationProvider>
                <TestComponent callback={(value) => { contextValue = value; }} />
            </OrganizationProvider>
        );

        // Force an error
        await act(async () => {
            await contextValue.handleSubmit();
        });
        expect(contextValue.errors.name).toBeDefined();

        act(() => {
            contextValue.handleInputChange({
                target: { name: 'name', value: 'New Name' }
            } as any);
        });

        expect(contextValue.formData.name).toBe('New Name');
        expect(contextValue.errors.name).toBeUndefined();
    });

    it('should handle select input changes and clear errors', async () => {
        // Mock validation to return error for status
        (organizationUtils.validateOrganizationForm as jest.Mock).mockReturnValue({ status: 'Status is required' });

        let contextValue: any;
        render(
            <OrganizationProvider>
                <TestComponent callback={(value) => { contextValue = value; }} />
            </OrganizationProvider>
        );

        // Force error
        await act(async () => {
            await contextValue.handleSubmit();
        });
        expect(contextValue.errors.status).toBe('Status is required');

        // Change select
        act(() => {
            contextValue.handleSelectChange({
                target: { name: 'status', value: 'Active' }
            } as any);
        });

        expect(contextValue.formData.status).toBe('Active');
        expect(contextValue.errors.status).toBeUndefined();
    });

    it('should handle create submission', async () => {
        (organizationService.createOrganization as jest.Mock).mockResolvedValue({});
        let contextValue: any;
        render(
            <OrganizationProvider>
                <TestComponent callback={(value) => { contextValue = value; }} />
            </OrganizationProvider>
        );

        // Fill data
        await act(async () => {
            contextValue.handleInputChange({ target: { name: 'name', value: 'New Org' } } as any);
            contextValue.handleInputChange({ target: { name: 'email', value: 'test@org.com' } } as any);
            contextValue.handleInputChange({ target: { name: 'phone', value: '+1234567890' } } as any);
            contextValue.handleInputChange({ target: { name: 'city', value: 'City' } } as any);
            contextValue.handleInputChange({ target: { name: 'state', value: 'State' } } as any);
            contextValue.handleInputChange({ target: { name: 'country', value: 'Country' } } as any);
            contextValue.handleInputChange({ target: { name: 'zipCode', value: '12345' } } as any);
            contextValue.handleInputChange({ target: { name: 'address', value: 'Address' } } as any);
        });

        await act(async () => {
            await contextValue.handleSubmit();
        });

        expect(organizationService.createOrganization).toHaveBeenCalled();
        expect(contextValue.isAddModalOpen).toBe(false);
    });

    it('should handle update submission', async () => {
        // Provide complete valid data so validation passes
        const fullOrgData = {
            orgCode: 'ORG1',
            orgName: 'Org One',
            emailId: 'test@org.com',
            phoneNo: '1234567890',
            address: '123 St',
            city: 'City',
            state: 'State',
            country: 'Country',
            zipCode: '12345',
            status: 'ACTIVE'
        };
        (organizationService.getOrganizationByCode as jest.Mock).mockResolvedValue(fullOrgData);
        (organizationService.updateOrganization as jest.Mock).mockResolvedValue({});
        let contextValue: any;
        render(
            <OrganizationProvider>
                <TestComponent callback={(value) => { contextValue = value; }} />
            </OrganizationProvider>
        );

        // Enter edit mode
        await act(async () => {
            await contextValue.handleEdit('ORG1');
        });

        // Wait for edit mode to settle
        expect(contextValue.isEditMode).toBe(true);

        // Submit
        await act(async () => {
            await contextValue.handleSubmit();
        });

        expect(organizationService.updateOrganization).toHaveBeenCalledWith('ORG1', expect.any(Object));
        expect(contextValue.isEditMode).toBe(false);
    });

    it('should show validation errors on submit if data is invalid', async () => {
        let contextValue: any;
        render(
            <OrganizationProvider>
                <TestComponent callback={(value) => { contextValue = value; }} />
            </OrganizationProvider>
        );

        await act(async () => {
            await contextValue.handleSubmit();
        });

        expect(Object.keys(contextValue.errors).length).toBeGreaterThan(0);
        expect(organizationService.createOrganization).not.toHaveBeenCalled();
    });

    it('should handle errors in handleSubmit', async () => {
        (organizationService.createOrganization as jest.Mock).mockRejectedValue(new Error('Submit Error'));
        const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => { });
        let contextValue: any;
        render(
            <OrganizationProvider>
                <TestComponent callback={(value) => { contextValue = value; }} />
            </OrganizationProvider>
        );

        // Fill data
        await act(async () => {
            contextValue.handleInputChange({ target: { name: 'name', value: 'New Org' } } as any);
            contextValue.handleInputChange({ target: { name: 'email', value: 'test@org.com' } } as any);
            contextValue.handleInputChange({ target: { name: 'phone', value: '+1234567890' } } as any);
            contextValue.handleInputChange({ target: { name: 'city', value: 'City' } } as any);
            contextValue.handleInputChange({ target: { name: 'state', value: 'State' } } as any);
            contextValue.handleInputChange({ target: { name: 'country', value: 'Country' } } as any);
            contextValue.handleInputChange({ target: { name: 'zipCode', value: '12345' } } as any);
            contextValue.handleInputChange({ target: { name: 'address', value: 'Address' } } as any);
        });

        await act(async () => {
            await contextValue.handleSubmit();
        });

        expect(consoleSpy).toHaveBeenCalledWith('Failed to submit organization', expect.any(Error));
        consoleSpy.mockRestore();
    });

    it('should handle errors in handleEdit', async () => {
        (organizationService.getOrganizationByCode as jest.Mock).mockRejectedValue(new Error('Fetch Error'));
        const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => { });
        let contextValue: any;
        render(
            <OrganizationProvider>
                <TestComponent callback={(value) => { contextValue = value; }} />
            </OrganizationProvider>
        );

        await act(async () => {
            await contextValue.handleEdit('ORG1');
        });

        expect(consoleSpy).toHaveBeenCalledWith('Failed to fetch organization details', expect.any(Error));
        consoleSpy.mockRestore();
    });

    it('should throw error when useOrganization is used outside provider', () => {
        const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => { });

        const ThrowingComponent = () => {
            useOrganization();
            return null;
        };

        expect(() => {
            render(<ThrowingComponent />);
        }).toThrow('useOrganization must be used within an OrganizationProvider');

        consoleSpy.mockRestore();
    });

    it('should handle API errors gracefully in fetchData', async () => {
        (organizationService.getOrganizations as jest.Mock).mockRejectedValue(new Error('API Error'));
        const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => { });

        render(
            <OrganizationProvider>
                <TestComponent callback={() => { }} />
            </OrganizationProvider>
        );

        await waitFor(() => {
            expect(consoleSpy).toHaveBeenCalledWith('Error fetching organizations:', expect.any(Error));
        });
        consoleSpy.mockRestore();
    });
    it('should handle all filter types', async () => {
        let contextValue: any;
        render(
            <OrganizationProvider>
                <TestComponent callback={(value) => { contextValue = value; }} />
            </OrganizationProvider>
        );

        await act(async () => {
            contextValue.setColumnFilters([
                { id: 'orgName', value: 'N' },
                { id: 'emailId', value: 'E' },
                { id: 'phoneNo', value: 'P' },
                { id: 'status', value: 'S' },
                { id: 'unknown', value: 'U' } // Coverage for else path
            ]);
        });

        await waitFor(() => {
            expect(organizationService.searchOrganizations).toHaveBeenCalledWith(expect.objectContaining({
                orgName: 'N',
                emailId: 'E',
                phoneNo: 'P',
                status: 'S'
            }));
        });
    });

    it('should handle missing total in response', async () => {
        (organizationService.getOrganizations as jest.Mock).mockResolvedValue({ data: [] }); // No total
        let contextValue: any;
        render(
            <OrganizationProvider>
                <TestComponent callback={(value) => { contextValue = value; }} />
            </OrganizationProvider>
        );

        await waitFor(() => {
            expect(contextValue.rowCount).toBe(0);
        });
    });

    it('should handle select change without errors', async () => {
        let contextValue: any;
        render(
            <OrganizationProvider>
                <TestComponent callback={(value) => { contextValue = value; }} />
            </OrganizationProvider>
        );

        act(() => {
            contextValue.handleSelectChange({
                target: { name: 'status', value: 'Active' }
            } as any);
        });

        expect(contextValue.formData.status).toBe('Active');
    });

    it('should normalize status in handleEdit', async () => {
        // Test mixed case normalization and invalid fallback
        (organizationService.getOrganizationByCode as jest.Mock).mockResolvedValueOnce({
            ...mockData.data[0],
            status: 'active' // Should become 'Active'
        });

        let contextValue: any;
        render(
            <OrganizationProvider>
                <TestComponent callback={(value) => { contextValue = value; }} />
            </OrganizationProvider>
        );

        await act(async () => {
            await contextValue.handleEdit('ORG1');
        });
        expect(contextValue.formData.status).toBe('Active');

        // Test fallback requires resetting edit mode? Or just new render
    });

    it('should fall back to Pending for invalid status', async () => {
        // Test fallback
        (organizationService.getOrganizationByCode as jest.Mock).mockResolvedValueOnce({
            ...mockData.data[0],
            status: 'UnknownStatus' // Should become 'Pending'
        });

        let contextValue: any;
        render(
            <OrganizationProvider>
                <TestComponent callback={(value) => { contextValue = value; }} />
            </OrganizationProvider>
        );

        await act(async () => {
            await contextValue.handleEdit('ORG1');
        });
        expect(contextValue.formData.status).toBe('Pending');
    });
});
