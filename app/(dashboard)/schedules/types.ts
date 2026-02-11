export type ScheduleStatus = "active" | "inactive" | "pending";

export type ScheduleFrequency = "once" | "daily" | "weekdays" | "weekends" | "custom";

export interface Schedule {
    id: string;
    heading: string;
    date?: string; // For 'once'
    startDate?: string; // For repeating
    endDate?: string; // For repeating
    time: string; // Default or main time
    frequency: ScheduleFrequency;
    customTimes: string[]; // List of custom execution times
    selectedDays?: string[]; // E.g. ["Mon", "Wed"] for custom frequency
    cleaningType: string;
    location: string;
    floor: string;
    restroom: string;
    status: ScheduleStatus;
    robotId?: string;
    robotName?: string;
    locationCode?: string;
    floorNo?: string;
    washroomCode?: string;
}

export interface ScheduleContextType {
    schedules: Schedule[];
    isLoading: boolean;
    setIsLoading: (loading: boolean) => void;
    isAddModalOpen: boolean;
    setIsAddModalOpen: (open: boolean) => void;
    editingSchedule: Schedule | null;
    setEditingSchedule: (schedule: Schedule | null) => void;
    prefilledScheduleData: Partial<Schedule> | null;
    setPrefilledScheduleData: (data: Partial<Schedule> | null) => void;
    fetchSchedules: () => Promise<void>;
    createSchedule: (data: Partial<Schedule>) => Promise<void>;
    updateSchedule: (id: string, data: Partial<Schedule>) => Promise<void>;
    deleteSchedule: (id: string) => Promise<void>;
}
