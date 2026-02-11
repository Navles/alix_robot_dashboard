"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { Schedule, ScheduleContextType } from "./types";
import { scheduleService } from "@/lib/api/services/scheduleService";

const MOCK_SCHEDULES: Schedule[] = [
    {
        id: "SCH-001",
        heading: "Morning Cleaning",
        date: "2026-02-10",
        time: "08:00 AM",
        frequency: "daily",
        customTimes: ["08:00 AM", "12:00 PM"],
        selectedDays: ["Mon", "Tue", "Wed", "Thu", "Fri"],
        cleaningType: "Regular",
        location: "Main Tower",
        floor: "Floor 1",
        restroom: "Lobby Male",
        status: "active",
        robotId: "R-01",
        robotName: "CleanBot Alpha",
    },
    {
        id: "SCH-002",
        heading: "Deep Clean - L2",
        date: "2026-02-10",
        time: "11:30 PM",
        frequency: "custom",
        customTimes: ["11:30 PM"],
        selectedDays: ["Sat", "Sun"],
        cleaningType: "Deep Clean",
        location: "Main Tower",
        floor: "Floor 2",
        restroom: "Office Female",
        status: "active",
        robotId: "R-02",
        robotName: "CleanBot Beta",
    },
];

const ScheduleContext = createContext<ScheduleContextType | undefined>(undefined);

export function ScheduleProvider({ children }: { children: ReactNode }) {
    const [schedules, setSchedules] = useState<Schedule[]>(MOCK_SCHEDULES);
    const [isLoading, setIsLoading] = useState(false);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [editingSchedule, setEditingSchedule] = useState<Schedule | null>(null);
    const [prefilledScheduleData, setPrefilledScheduleData] = useState<Partial<Schedule> | null>(null);

    const fetchSchedules = async () => {
        setIsLoading(true);
        try {
            const data = await scheduleService.getSchedules();
            if (data && Array.isArray(data)) {
                setSchedules(data);
            }
        } catch (error) {
            console.error("Failed to fetch schedules:", error);
            // Keep mock data or set to empty on failure depending on preference
        } finally {
            setIsLoading(false);
        }
    };

    const createSchedule = async (data: Partial<Schedule>) => {
        setIsLoading(true);
        try {
            const response = await scheduleService.createSchedule(data);
            // For mock purposes or if response is just success, we update local state
            const newSchedule: Schedule = {
                id: response?.id || `SCH-${Math.floor(Math.random() * 1000)}`,
                heading: data.heading || "",
                date: data.date || "",
                startDate: data.startDate || "",
                endDate: data.endDate || "",
                time: data.time || "",
                frequency: data.frequency || "once",
                customTimes: data.customTimes || [],
                selectedDays: data.selectedDays || [],
                cleaningType: data.cleaningType || "Regular",
                location: data.location || "",
                floor: data.floor || "",
                restroom: data.restroom || "",
                status: data.status || "active",
                robotId: data.robotId || "",
                robotName: data.robotName || "",
                locationCode: data.locationCode || "",
                ...data,
            } as Schedule;

            setSchedules((prev) => [...prev, newSchedule]);
            setIsAddModalOpen(false);
        } catch (error) {
            console.error("Failed to create schedule:", error);
        } finally {
            setIsLoading(false);
        }
    };

    const updateSchedule = async (id: string, data: Partial<Schedule>) => {
        setIsLoading(true);
        try {
            await scheduleService.updateSchedule(id, data);
            setSchedules((prev) =>
                prev.map((s) => (s.id === id ? { ...s, ...data } : s))
            );
            setEditingSchedule(null);
        } catch (error) {
            console.error("Failed to update schedule:", error);
        } finally {
            setIsLoading(false);
        }
    };

    const deleteSchedule = async (id: string) => {
        setIsLoading(true);
        try {
            await scheduleService.deleteSchedule(id);
            setSchedules((prev) => prev.filter((s) => s.id !== id));
        } catch (error) {
            console.error("Failed to delete schedule:", error);
        } finally {
            setIsLoading(false);
        }
    };

    // Initial fetch could go here if needed
    // useEffect(() => { fetchSchedules(); }, []);

    return (
        <ScheduleContext.Provider
            value={{
                schedules,
                isLoading,
                setIsLoading,
                isAddModalOpen,
                setIsAddModalOpen,
                editingSchedule,
                setEditingSchedule,
                prefilledScheduleData,
                setPrefilledScheduleData,
                fetchSchedules,
                createSchedule,
                updateSchedule,
                deleteSchedule,
            }}
        >
            {children}
        </ScheduleContext.Provider>
    );
}

export function useSchedule() {
    const context = useContext(ScheduleContext);
    if (context === undefined) {
        throw new Error("useSchedule must be used within a ScheduleProvider");
    }
    return context;
}
