import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { OrganizationHeader } from '../../components/OrganizationHeader';
import { useOrganization } from '../../OrganizationContext';

// Mock the context hook
jest.mock("../../OrganizationContext", () => ({
    useOrganization: jest.fn()
}));

// Mock lucide-react
jest.mock("lucide-react", () => ({
    Plus: () => <div data-testid="plus-icon" />,
    Building2: () => <div data-testid="building-icon" />
}));

describe('OrganizationHeader', () => {
    const mockSetIsAddModalOpen = jest.fn();

    beforeEach(() => {
        (useOrganization as jest.Mock).mockReturnValue({
            setIsAddModalOpen: mockSetIsAddModalOpen
        });
    });

    it('should render the title and subtitle', () => {
        render(<OrganizationHeader />);
        expect(screen.getByText('Organization Management')).toBeInTheDocument();
        expect(screen.getByText('Manage your fleet organizations and their status')).toBeInTheDocument();
    });

    it('should call setIsAddModalOpen when "New Organization" button is clicked', () => {
        render(<OrganizationHeader />);
        const button = screen.getByText('New Organization');
        fireEvent.click(button);
        expect(mockSetIsAddModalOpen).toHaveBeenCalledWith(true);
    });
});
