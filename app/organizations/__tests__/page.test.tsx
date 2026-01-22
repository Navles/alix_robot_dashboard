import React from 'react';
import { render } from '@testing-library/react';
import OrganizationsPage from '../page';

// Mock components to avoid deep tree rendering issues in page test
jest.mock("@/components/layout/DashboardLayout", () => ({
    __esModule: true,
    default: ({ children }: any) => <div data-testid="dashboard-layout">{children}</div>
}));

jest.mock("../components/OrganizationHeader", () => ({
    OrganizationHeader: () => <div data-testid="org-header" />
}));

jest.mock("../components/OrganizationTable", () => ({
    OrganizationTable: () => <div data-testid="org-table" />
}));

jest.mock("../components/OrganizationModals", () => ({
    OrganizationModals: () => <div data-testid="org-modals" />
}));

describe('OrganizationsPage', () => {
    it('should render correctly', () => {
        const { getByTestId } = render(<OrganizationsPage />);
        expect(getByTestId('dashboard-layout')).toBeInTheDocument();
        expect(getByTestId('org-header')).toBeInTheDocument();
        expect(getByTestId('org-table')).toBeInTheDocument();
        expect(getByTestId('org-modals')).toBeInTheDocument();
    });
});
