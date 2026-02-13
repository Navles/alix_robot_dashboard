"use client";

import React, { createContext, useContext, useState, useCallback, ReactNode } from "react";
import {
    JobFormState,
    INITIAL_FORM_STATE,
    MapThumbnail,
    SelectedZone,
    WaypointMarker,
    StartPointMarker,
    ScheduleConfig,
    DEFAULT_SCHEDULE,
} from "./jobCreationTypes";
import { Robot } from "../../robots/robotUtils";

interface JobCreationContextType {
    formData: JobFormState;
    setRobot: (robot: Robot) => void;
    setSelectedMap: (map: MapThumbnail) => void;
    toggleZone: (zone: SelectedZone) => void;
    addWaypoint: (waypoint: WaypointMarker) => void;
    removeWaypoint: (id: string) => void;
    setStartPoint: (point: StartPointMarker | null) => void;
    clearMapSelections: () => void;
    setSchedule: (schedule: ScheduleConfig) => void;
    canSubmit: boolean;
    resetForm: () => void;
    isSubmitting: boolean;
    isSuccess: boolean;
    jobId: string | null;
    submitJob: () => Promise<void>;
}

const JobCreationContext = createContext<JobCreationContextType | undefined>(undefined);

export function JobCreationProvider({ children, initialRobot }: { children: ReactNode; initialRobot?: Robot | null }) {
    const [formData, setFormData] = useState<JobFormState>({
        ...INITIAL_FORM_STATE,
        robot: initialRobot || null,
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [jobId, setJobId] = useState<string | null>(null);

    const setRobot = useCallback((robot: Robot) => {
        setFormData((prev) => ({ ...prev, robot }));
    }, []);

    const setSelectedMap = useCallback((map: MapThumbnail) => {
        setFormData((prev) => ({
            ...prev,
            selectedMap: map,
            selectedZones: [],
            waypoints: [],
            startPoint: null,
        }));
    }, []);

    const toggleZone = useCallback((zone: SelectedZone) => {
        setFormData((prev) => {
            const exists = prev.selectedZones.find((z) => z.id === zone.id);
            const newZones = exists
                ? prev.selectedZones.filter((z) => z.id !== zone.id)
                : [...prev.selectedZones, zone];
            return { ...prev, selectedZones: newZones };
        });
    }, []);

    const addWaypoint = useCallback((waypoint: WaypointMarker) => {
        setFormData((prev) => ({
            ...prev,
            waypoints: [...prev.waypoints, waypoint],
        }));
    }, []);

    const removeWaypoint = useCallback((id: string) => {
        setFormData((prev) => ({
            ...prev,
            waypoints: prev.waypoints.filter((w) => w.id !== id),
        }));
    }, []);

    const setStartPoint = useCallback((point: StartPointMarker | null) => {
        setFormData((prev) => ({ ...prev, startPoint: point }));
    }, []);

    const clearMapSelections = useCallback(() => {
        setFormData((prev) => ({
            ...prev,
            selectedZones: [],
            waypoints: [],
            startPoint: null,
        }));
    }, []);

    const setSchedule = useCallback((schedule: ScheduleConfig) => {
        setFormData((prev) => ({ ...prev, schedule }));
    }, []);

    const resetForm = useCallback(() => {
        setFormData(INITIAL_FORM_STATE);
        setIsSubmitting(false);
        setIsSuccess(false);
        setJobId(null);
    }, []);

    const canSubmit = !!formData.selectedMap && formData.selectedZones.length > 0;

    const submitJob = useCallback(async () => {
        setIsSubmitting(true);
        try {
            // Simulate API call
            await new Promise((resolve) => setTimeout(resolve, 1500));
            const newJobId = `JOB-${Date.now().toString(36).toUpperCase()}`;
            setJobId(newJobId);
            setIsSuccess(true);
        } catch (error) {
            console.error("Failed to submit job:", error);
        } finally {
            setIsSubmitting(false);
        }
    }, []);

    return (
        <JobCreationContext.Provider
            value={{
                formData,
                setRobot,
                setSelectedMap,
                toggleZone,
                addWaypoint,
                removeWaypoint,
                setStartPoint,
                clearMapSelections,
                setSchedule,
                canSubmit,
                resetForm,
                isSubmitting,
                isSuccess,
                jobId,
                submitJob,
            }}
        >
            {children}
        </JobCreationContext.Provider>
    );
}

export function useJobCreation() {
    const context = useContext(JobCreationContext);
    if (context === undefined) {
        throw new Error("useJobCreation must be used within a JobCreationProvider");
    }
    return context;
}
