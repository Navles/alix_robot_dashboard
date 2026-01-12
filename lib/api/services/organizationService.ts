import apiService from '../service';
import { PaginatedResponse, PaginationParams } from '@/types';

export interface Organization {
  id: string; // Assuming backend returns some ID, though not explicitly in user curl
  orgCode: string;
  orgName: string;
  industry?: string;
  emailId: string;
  phoneNo: string;
  status: 'Active' | 'Inactive' | 'Pending'; // Adjusted to match user's likely enum or string
  address?: string; // Might need mapping if backend structure differs
  city?: string;
  state?: string;
  country?: string;
  zipCode?: string;
  createdDateTime?: string;
  // Add other fields as per backend response
}

export interface SearchOrganizationParams {
  orgCode?: string;
  orgName?: string;
  industry?: string;
  emailId?: string;
  phoneNo?: string;
  status?: string;
  pageNo?: number;
  pageSize?: number;
  sortBy?: string;
}

export const organizationService = {
  // Default List API
  getOrganizations: async (params: { pageNo: number; pageSize: number; sortBy: string }) => {
    return apiService.getPaginated<Organization>('/organization', { ...params, page: params.pageNo });
  },

  // Search API
  searchOrganizations: async (params: SearchOrganizationParams) => {
    return apiService.getPaginated<Organization>('/organization/search', { ...params, page: params.pageNo || 0 } as any);
  },

  // Get Organization by Code
  getOrganizationByCode: async (orgCode: string) => {
    return apiService.get<Organization>(`/organization/code/${orgCode}`);
  },

  // Update Organization
  updateOrganization: async (orgCode: string, data: Partial<Organization>) => {
    return apiService.put<Organization>(`/organization/code/${orgCode}`, data);
  },

  // Create Organization
  createOrganization: async (data: Partial<Organization>) => {
    return apiService.post<Organization>('/organization', data);
  },

  // Delete Organization
  deleteOrganization: async (orgCode: string) => {
    return apiService.delete<Organization>(`/organization/code/${orgCode}`);
  }
};
