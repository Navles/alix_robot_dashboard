import apiService from '../service';
import { LocationPayload } from '@/app/(dashboard)/location/add/types';

export interface Location {
    organizationCode: string;
    locationCode: string;
    locationName: string;
    contactName: string;
    contactNumber: string;
    contactEmail: string;
    emergencyName: string;
    emergencyNumber: string;
    address: string;
    noOfFloors: number;
    hasElevator: boolean;
    status: 'ACTIVE' | 'INACTIVE' | 'PENDING';
}

export interface CreateLocationResponse {

    LocationCode: string;

}

export interface SearchLocationParams {
    organizationCode?: string;
    locationCode?: string;
    locationName?: string;
    contactName?: string;
    status?: string;
    pageNo?: number;
    pageSize?: number;
    sortBy?: string;
}

export const locationService = {
    // Get all locations (paginated)
    getLocations: async (params: { pageNo: number; pageSize: number; sortBy: string }) => {
        return apiService.getPaginated<Location>('/location', { ...params, page: params.pageNo });
    },

    // Search locations
    searchLocations: async (params: SearchLocationParams) => {
        return apiService.getPaginated<Location>('/location/search', { ...params, page: params.pageNo || 0 } as any);
    },

    // Get location by code
    getLocationByCode: async (locationCode: string) => {
        return apiService.get<Location>(`/location/code/${locationCode}`);
    },

    // Create location
    createLocation: async (data: Partial<Location>) => {
        return apiService.post<CreateLocationResponse>('/location', data);
    },
    createBuilding: async (locationCode: string, data: LocationPayload) => {
        return apiService.post<CreateLocationResponse>(`/location/buildingdetails/${locationCode}`, data);
    },

    // Update location
    updateLocation: async (locationCode: string, data: Partial<Location>) => {
        return apiService.put<Location>(`/location/code/${locationCode}`, data);
    },

    // Delete location
    deleteLocation: async (locationCode: string) => {
        return apiService.delete<Location>(`/location/code/${locationCode}`);
    },

    // Get locations by organization code
    getLocationsByOrg: async (orgCode: string) => {
        return apiService.get<Location[]>(`/location/organization/${orgCode}`);
    }
};
