import apiService from '@/lib/api/service';

export const locationService = {
  // Save Step 1: Basic Info
  saveBasicInfo: async (data: any) => {
    // Expected to return { location_code: string }
    return apiService.post('/location/basic-info', data);
  },

  // Save Step 2: Building Details
  saveBuildingDetails: async (locationCode: string, data: any) => {
    return apiService.put(`/location/${locationCode}/building-details`, data);
  },

  // Save Step 3: Files & Media
  saveFiles: async (locationCode: string, files: File[]) => {
    const formData = new FormData();
    files.forEach((file) => formData.append('files', file));
    return apiService.post(`/location/${locationCode}/media`, formData);
  },

  // Final Review / Submit
  finalizeLocation: async (locationCode: string) => {
    return apiService.post(`/location/${locationCode}/finalize`, {});
  }
};
