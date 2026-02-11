import apiService from '../service';
import { Schedule } from '@/app/(dashboard)/schedules/types';

export const scheduleService = {
    getSchedules: async (params?: any) => {
        // This is a placeholder for the actual schedules endpoint
        // Adjust URL as per backend documentation
        return apiService.get<Schedule[]>('/schedules', params);
    },

    createSchedule: async (data: any) => {
        return apiService.post<Schedule>('/schedules', data);
    },

    updateSchedule: async (id: string, data: any) => {
        return apiService.put<Schedule>(`/schedules/${id}`, data);
    },

    deleteSchedule: async (id: string) => {
        return apiService.delete<any>(`/schedules/${id}`);
    },
};
