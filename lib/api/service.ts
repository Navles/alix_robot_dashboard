import apiClient from './client';
import { ApiResponse, PaginatedResponse, PaginationParams } from '@/types';

// Generic API service methods
export const apiService = {
  // GET request
  get: async <T = any>(url: string, params?: Record<string, any>): Promise<T> => {
    const response = await apiClient.get<any>(url, { params });
    // Robust unwrapping to handle various backend response formats
    return response.data?.data || response.data?.response?.body || response.data?.body || response.data;
  },

  // POST request
  post: async <T = any>(url: string, data?: any): Promise<T> => {
    const response = await apiClient.post<any>(url, data);
    console.log("response.data",response.data.data,response.data,response)
    return response.data.response.body;
  },

  // PUT request
  put: async <T = any>(url: string, data?: any): Promise<T> => {
    const response = await apiClient.put<ApiResponse<T>>(url, data);
    return response.data.data;
  },

  // PATCH request
  patch: async <T = any>(url: string, data?: any): Promise<T> => {
    const response = await apiClient.patch<ApiResponse<T>>(url, data);
    return response.data.data;
  },

  // DELETE request
  delete: async <T = any>(url: string): Promise<T> => {
    const response = await apiClient.delete<ApiResponse<T>>(url);
    return response.data.data;
  },

  // GET paginated data
  // GET paginated data
  getPaginated: async <T = any>(
    url: string,
    params: PaginationParams & Record<string, any>
  ): Promise<PaginatedResponse<T>> => {
    const response = await apiClient.get<any>(url, { params });
    // Handle nested response structure: { response: { body: { content: [], ... } } }
    const body = response.data?.response?.body || response.data?.body || response.data || {};
    
    return {
      data: body.content || [],
      total: body.totalElements || 0,
      page: body.number || 0,
      pageSize: body.size || 10,
      totalPages: body.totalPages || 0,
    };
  },
};

export default apiService;
