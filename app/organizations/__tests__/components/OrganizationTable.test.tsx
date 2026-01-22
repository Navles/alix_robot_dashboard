import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { OrganizationTable } from '../../components/OrganizationTable';
import { useOrganization } from '../../OrganizationContext';

// Mock dependencies
jest.mock('../../OrganizationContext', () => ({
    useOrganization: jest.fn()
}));

// Mock Table component to simply render data using columns
jest.mock("@/components/common/Table", () => ({
    Table: ({ data, columns }: any) => (
        <div data-testid="mock-table">
            {data.map((row: any) => (
                <div key={row.orgCode} data-testid={`row-${row.orgCode}`}>
                    <span>{row.orgName}</span>
                    <div data-testid={`status-${row.orgCode}`}>
                        {columns.find((c: any) => c.accessorKey === 'status')?.Cell({ cell: { getValue: () => row.status } })}
                    </div>
                    <div data-testid={`actions-${row.orgCode}`}>
                        {columns.find((c: any) => c.id === 'actions')?.Cell({ row: { original: row } })}
                    </div>
                </div>
            ))}
        </div>
    )
}));

describe('OrganizationTable', () => {
    const mockHandleEdit = jest.fn();
    const mockHandleDelete = jest.fn();
    const mockData = [
        { orgCode: 'ORG1', orgName: 'Test Org 1', emailId: 'test1@org.com', status: 'Active' },
        { orgCode: 'ORG2', orgName: 'Test Org 2', emailId: 'test2@org.com', status: 'Inactive' }
    ];

    beforeEach(() => {
        (useOrganization as jest.Mock).mockReturnValue({
            data: mockData,
            isLoading: false,
            rowCount: 2,
            pagination: { pageIndex: 0, pageSize: 10 },
            sorting: [],
            columnFilters: [],
            setPagination: jest.fn(),
            setSorting: jest.fn(),
            setColumnFilters: jest.fn(),
            handleEdit: mockHandleEdit,
            handleDelete: mockHandleDelete
        });
    });

    it('should render the organization names', () => {
        render(<OrganizationTable />);
        expect(screen.getByText('Test Org 1')).toBeInTheDocument();
        expect(screen.getByText('Test Org 2')).toBeInTheDocument();
    });

    it('should call handleEdit when edit button is clicked', () => {
        render(<OrganizationTable />);
        // Only ORG1 should have buttons because ORG2 is Inactive
        const editBtn = screen.getAllByRole('button')[0]; // First button should be edit for ORG1
        fireEvent.click(editBtn);
        expect(mockHandleEdit).toHaveBeenCalledWith('ORG1');
    });

    it('should call handleDelete when delete button is clicked', () => {
        render(<OrganizationTable />);
        // The first button group is edit/delete for ORG1
        const deleteBtn = screen.getAllByRole('button')[1]; // Second button should be delete for ORG1
        fireEvent.click(deleteBtn);
        expect(mockHandleDelete).toHaveBeenCalledWith('ORG1');
    });

    it('should render action buttons for active organization', () => {
        render(<OrganizationTable />);
        const actionsDiv = screen.getByTestId('actions-ORG1');
        expect(actionsDiv).not.toBeEmptyDOMElement();
        expect(actionsDiv.querySelectorAll('button')).toHaveLength(2);
    });

    it('should NOT render action buttons for inactive organization', () => {
        render(<OrganizationTable />);
        const actionsDiv = screen.getByTestId('actions-ORG2');
        expect(actionsDiv).toBeEmptyDOMElement();
    });
});
