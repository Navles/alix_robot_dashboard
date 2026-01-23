import apiService from '../service';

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
    status: 'ACTIVE' | 'INACTIVE';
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
    getLocations: async (params: { pageNo: number; pageSize: number; sortBy: string; organizationCode?: string }) => {
        return apiService.getPaginated<Location>('/location', { ...params, page: params.pageNo });
    },

    // Get location by code
    getLocationByCode: async (locationCode: string) => {
        return apiService.get<Location>(`/location/code/${locationCode}`);
    },

    // Create location
    createLocation: async (data: Partial<Location>) => {
        return apiService.post<Location>('/location', data);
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
