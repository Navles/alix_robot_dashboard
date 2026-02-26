export type ZoneStatus = "cleaned" | "cleaning" | "pending";
export type AlertSeverity = "error" | "warning" | "info";
export type TaskStatus = "active" | "queued" | "completed";
export type AssignmentType = "robot" | "human" | "hybrid";

export interface Zone {
    id: string;
    name: string;
    x: number;
    y: number;
    w: number;
    h: number;
    status: ZoneStatus;
    assignedTo?: "robot" | "human";
    assigneeId?: string; // e.g., "B-01", "S-02"
    type: "Male" | "Female" | "Special";
}

export interface RestroomUnit {
    id: string;
    name: string;
    floor: string;
    type: "Male" | "Female" | "Special";
    status: "clean" | "attention" | "urgent";
    occupancy: number;
    airQuality: number;
    lastCleaned: string;
    image: string;
}

export interface Robot {
    id: string;
    currentRoom: string;
    nextRoom: string;
    task: string;
    battery: number;
    history: string[];
}

export interface Staff {
    id: string; // Used as name in some places
    currentRoom: string;
    task: string;
}

export interface Alert {
    id: number;
    title: string;
    icon: any; // Lucide icon
    severity: AlertSeverity;
    time: string;
    ack: boolean;
}

export interface TaskDetail {
    duration: string;
    frequency: string;
    assignee: string;
    zone: string;
    status: TaskStatus;
    description: string;
    equipment?: string;
}
