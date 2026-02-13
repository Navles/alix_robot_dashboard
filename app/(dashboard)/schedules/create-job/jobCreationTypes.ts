import { Robot } from "../../robots/robotUtils";

// ─── Map & Zones ───
export interface MapThumbnail {
    id: string;
    name: string;
    lastUpdated: string;
    floorLabel: string;
}

export const MOCK_MAPS: MapThumbnail[] = [
    { id: "map-1", name: "Ground Floor - West Wing", lastUpdated: "2024-12-15", floorLabel: "Floor 1" },
    { id: "map-2", name: "Floor 2 - East Wing", lastUpdated: "2024-12-20", floorLabel: "Floor 2" },
    { id: "map-3", name: "Floor 2 - West Wing", lastUpdated: "2025-01-02", floorLabel: "Floor 2" },
    { id: "map-4", name: "Floor 3 - Conference Wing", lastUpdated: "2025-01-10", floorLabel: "Floor 3" },
    { id: "map-5", name: "Floor 4 - Lab Area", lastUpdated: "2025-01-05", floorLabel: "Floor 4" },
    { id: "map-6", name: "Basement - Storage", lastUpdated: "2024-11-30", floorLabel: "Basement" },
];

export interface SelectedZone {
    id: string;
    name: string;
    type: "restroom" | "office" | "common";
    x: number;
    y: number;
    width: number;
    height: number;
}

export interface WaypointMarker {
    id: string;
    x: number;
    y: number;
    order: number;
}

export interface StartPointMarker {
    x: number;
    y: number;
}

// ─── Schedule ───
export type ScheduleMode = "now" | "later";
export type RepeatOption = "once" | "daily" | "weekly" | "monthly";

export interface ScheduleConfig {
    mode: ScheduleMode;
    date: string;
    time: string;
    repeat: RepeatOption;
    autoReturn: boolean;
    notifyOnComplete: boolean;
}

// ─── Form State ───
export interface JobFormState {
    robot: Robot | null;
    selectedMap: MapThumbnail | null;
    selectedZones: SelectedZone[];
    waypoints: WaypointMarker[];
    startPoint: StartPointMarker | null;
    schedule: ScheduleConfig;
}

export const DEFAULT_SCHEDULE: ScheduleConfig = {
    mode: "now",
    date: "",
    time: "",
    repeat: "once",
    autoReturn: true,
    notifyOnComplete: true,
};

export const INITIAL_FORM_STATE: JobFormState = {
    robot: null,
    selectedMap: null,
    selectedZones: [],
    waypoints: [],
    startPoint: null,
    schedule: DEFAULT_SCHEDULE,
};
