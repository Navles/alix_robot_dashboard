import apiService from '../service';
import { PaginatedResponse, PaginationParams } from '@/types';

export interface Organization {
  id: string; // Assuming backend returns some ID, though not explicitly in user curl
  orgCode: string;
  orgName: string;
  industry?: string;
  emailId: string;
  phoneNo: string;
  status: 'ACTIVE' | 'INACTIVE' | 'PENDING'; // Adjusted to match backend pattern
  address?: string; // Might need mapping if backend structure differs
  city?: string;
  state?: string;
  country?: string;
  zipCode?: string;
  emergencyName?: string;
  emergencyPhone?: string;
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
  getOrganizations: async (params: { pageNo?: number; pageSize?: number; sortBy?: string }) => {
    return apiService.getPaginated<Organization>('/organization', { ...params, page: params.pageNo } as any);
  },

  // Search API
  searchOrganizations: async (params: SearchOrganizationParams) => {
    return apiService.getPaginated<Organization>('/organization/search', { ...params, page: params.pageNo || 0 } as any);
  },

  // Get Organization by Code
  getOrganizationByCode: async (orgCode: string) => {
    if (!orgCode) throw new Error('Organization code is required');
    return apiService.get<Organization>(`/organization/code/${orgCode}`);
  },

  // Update Organization
  updateOrganization: async (orgCode: string, data: Partial<Organization>) => {
    if (!orgCode) throw new Error('Organization code is required');
    return apiService.put<Organization>(`/organization/code/${orgCode}`, data);
  },

  // Create Organization
  createOrganization: async (data: Partial<Organization>) => {
    return apiService.post<Organization>('/organization', data);
  },

  // Delete Organization
  deleteOrganization: async (orgCode: string) => {
    if (!orgCode) throw new Error('Organization code is required');
    return apiService.delete<Organization>(`/organization/code/${orgCode}`);
  }
};
