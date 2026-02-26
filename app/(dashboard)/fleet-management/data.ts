import { RestroomUnit, Zone, Robot, Staff, Alert, TaskDetail } from "./types";
import { Droplets, Wind, CircleAlert, Trash2, Users } from "lucide-react";

export const restroomUnits: RestroomUnit[] = [
    { id: "gf-male", name: "Ground Floor Male", floor: "G", type: "Male", status: "clean", occupancy: 20, airQuality: 94, lastCleaned: "10:15 AM", image: "/public-restrooms.png" },
    { id: "gf-female", name: "Ground Floor Female", floor: "G", type: "Female", status: "attention", occupancy: 45, airQuality: 91, lastCleaned: "10:30 AM", image: "/public-restrooms.png" },
    { id: "f1-male", name: "1F Male", floor: "1", type: "Male", status: "clean", occupancy: 30, airQuality: 88, lastCleaned: "11:00 AM", image: "/public-restrooms.png" },
    { id: "f1-female", name: "1F Female", floor: "1", type: "Female", status: "urgent", occupancy: 75, airQuality: 65, lastCleaned: "9:45 AM", image: "/public-restrooms.png" },
    { id: "f2-male", name: "2F Male", floor: "2", type: "Male", status: "clean", occupancy: 15, airQuality: 96, lastCleaned: "10:50 AM", image: "/public-restrooms.png" },
    { id: "f2-female", name: "2F Female", floor: "2", type: "Female", status: "attention", occupancy: 50, airQuality: 82, lastCleaned: "10:20 AM", image: "/public-restrooms.png" },
    { id: "candidates", name: "Candidates Restroom", floor: "1", type: "Special", status: "clean", occupancy: 5, airQuality: 98, lastCleaned: "11:15 AM", image: "/public-restrooms.png" },
];

export const initialZones: Zone[] = [
    // --- FEMALE RESTROOM (Left Section) ---
    { id: "sink-l1", name: "Sinks L", x: 2, y: 15, w: 9, h: 46, status: "cleaned", type: "Female" },

    // Left column of cubicles (L1-L3)
    { id: "cubicle-l1", name: "Cubicle L1", x: 20.8, y: 17, w: 9, h: 15, status: "cleaned", type: "Female" },
    { id: "cubicle-l2", name: "Cubicle L2", x: 20.8, y: 32, w: 9, h: 15, status: "cleaned", type: "Female" },
    { id: "cubicle-l3", name: "Cubicle L3", x: 20.8, y: 47, w: 9, h: 15, status: "cleaned", type: "Female" },

    // Right column of cubicles (L4-L6)
    { id: "cubicle-l4", name: "Cubicle L4", x: 32.2, y: 17, w: 6, h: 15, status: "cleaned", type: "Female" },
    { id: "cubicle-l5", name: "Cubicle L5", x: 32.2, y: 32, w: 6, h: 15, status: "cleaning", assignedTo: "robot", assigneeId: "B-02", type: "Female" },
    { id: "cubicle-l6", name: "Cubicle L6", x: 32.2, y: 47, w: 6, h: 15, status: "cleaned", type: "Female" },

    { id: "floor-l", name: "Floor L", x: 20, y: 65, w: 25, h: 18, status: "cleaned", type: "Female" },

    // --- MALE RESTROOM (Right Section) ---
    // Column of cubicles (R1-R3)
    { id: "cubicle-r1", name: "Cubicle R1", x: 52.4, y: 17, w: 11.5, h: 14.8, status: "cleaned", type: "Male" },
    { id: "cubicle-r2", name: "Cubicle R2", x: 52.4, y: 32, w: 11.5, h: 14.8, status: "cleaning", assignedTo: "human", assigneeId: "S-01", type: "Male" },
    { id: "cubicle-r3", name: "Cubicle R3", x: 52.4, y: 47, w: 11.5, h: 14.8, status: "cleaned", type: "Male" },

    // Urinals
    { id: "urinal-r1", name: "Urinals", x: 67, y: 17.5, w: 4, h: 15, status: "cleaned", type: "Male" },
    { id: "urinal-r2", name: "Urinals", x: 67, y: 33.5, w: 4, h: 15, status: "cleaned", type: "Male" },
    { id: "urinal-r3", name: "Urinals", x: 67, y: 49, w: 4, h: 15, status: "cleaned", type: "Male" },

    { id: "sink-r1", name: "Sinks R", x: 80, y: 15.5, w: 6.5, h: 50.5, status: "cleaned", type: "Male" },
    { id: "floor-r", name: "Floor R", x: 53.4, y: 65, h: 20, w: 15, status: "cleaned", type: "Male" },
];

export const initialRobots: Robot[] = [
    { id: "B-01", currentRoom: "f1-south", nextRoom: "f2-south", task: "En route", battery: 78, history: ["lobby", "f1-north"] },
    { id: "B-02", currentRoom: "lobby", nextRoom: "f1-north", task: "Cleaning", battery: 62, history: ["basement"] },
    { id: "B-03", currentRoom: "f2-north", nextRoom: "f2-north", task: "Idle", battery: 35, history: ["f2-south"] },
    { id: "B-04", currentRoom: "f3-general", nextRoom: "f3-vip", task: "En route", battery: 91, history: ["f1-north", "f1-south"] },
];

export const initialStaff: Staff[] = [
    { id: "Raj K.", currentRoom: "f1-north", task: "Inspecting" },
    { id: "Priya M.", currentRoom: "f2-south", task: "Cleaning" },
    { id: "Alex T.", currentRoom: "lobby", task: "On duty" },
    { id: "Sam D.", currentRoom: "basement", task: "Restocking" },
];

export const initialAlerts: Alert[] = [
    { id: 1, title: "Spillage — Lobby", icon: Droplets, severity: "error", time: "2m ago", ack: false },
    { id: 2, title: "Soap low — 2F North", icon: Wind, severity: "warning", time: "5m ago", ack: false },
    { id: 3, title: "Overdue — 3F General", icon: CircleAlert, severity: "error", time: "8m ago", ack: false },
    { id: 4, title: "Bin full — VIP Suite", icon: Trash2, severity: "warning", time: "12m ago", ack: false },
    { id: 5, title: "High traffic — Lobby", icon: Users, severity: "info", time: "15m ago", ack: false },
];

export const taskDetailsData: Record<string, TaskDetail> = {
    "Clean sink & washbasin": {
        duration: "8 min", frequency: "Every 2 hours", assignee: "Robot ALIX-01",
        zone: "Zone A — Lobby", status: "active",
        description: "Automated scrubbing and rinsing of all washbasins and sinks using water spray and UV sanitization.",
        equipment: "Water nozzle, UV module",
    },
    "Toilet bowl cleaning": {
        duration: "12 min", frequency: "Every 3 hours", assignee: "Robot ALIX-02",
        zone: "Zone B — Floor 1", status: "queued",
        description: "Deep clean of toilet bowls including rim, inner bowl, and surrounding area with disinfectant spray.",
        equipment: "Brush unit, chemical dispenser",
    },
    "Urinals cleaning": {
        duration: "6 min", frequency: "Every 2 hours", assignee: "Robot ALIX-01",
        zone: "Zone A — Lobby", status: "completed",
        description: "Surface cleaning of urinals including flush handles and dividers. Includes deodorizer spray.",
    },
    "Counter tops & mirror cleaning": {
        duration: "5 min", frequency: "Hourly", assignee: "Robot ALIX-03",
        zone: "Zone C — Floor 2", status: "active",
        description: "Wipe-down of counter surfaces and mirror cleaning for spotless appearance.",
    },
    "Pick up tissue paper": {
        duration: "3 min", frequency: "On demand", assignee: "Robot ALIX-01",
        zone: "All zones", status: "active",
        description: "AI-detected tissue debris on floor. Robot dispatched for pickup using vacuum attachment.",
    },
    "Clean spillage (small/medium)": {
        duration: "10 min", frequency: "On demand", assignee: "Robot ALIX-02",
        zone: "Zone B — Floor 1", status: "queued",
        description: "Water or liquid spill cleanup. Robot deploys absorbent pad followed by floor drying.",
        equipment: "Absorbent pad, dryer unit",
    },
    "Refill consumables (tissue/soap)": {
        duration: "5 min", frequency: "As needed", assignee: "Janitor — Ravi K.",
        zone: "All zones", status: "queued",
        description: "Manual refilling of soap dispensers, tissue roll replacement, and sanitizer top-up.",
    },
    "Deep clean & detailing": {
        duration: "45 min", frequency: "Daily", assignee: "Janitor — Priya S.",
        zone: "Zone A — Lobby", status: "queued",
        description: "Full deep cleaning including tile scrubbing, grout cleaning, drain inspection, and final polish.",
        equipment: "Scrub brush, cleaning solution, gloves",
    },
    "Handle large waste/biohazard": {
        duration: "20 min", frequency: "As needed", assignee: "Senior Janitor — Amit R.",
        zone: "Special dispatch", status: "queued",
        description: "Safe removal of biohazard waste following PPE protocols. Includes area sanitization after removal.",
        equipment: "PPE kit, biohazard bag, sanitizer",
    },
    "Maintenance checks & reporting": {
        duration: "15 min", frequency: "Twice daily", assignee: "Supervisor — John M.",
        zone: "All zones", status: "active",
        description: "Routine inspection of all restroom fixtures, plumbing check, and digital report submission.",
    },
    "Customer-facing touch-ups": {
        duration: "10 min", frequency: "Every hour", assignee: "Janitor — Ravi K.",
        zone: "Zone A — Lobby", status: "active",
        description: "Quick wipe-down of visible surfaces, mirror polish, and ensuring presentable appearance for visitors.",
    },
    "Pre-clean + human finish (restrooms)": {
        duration: "20 min total", frequency: "Every 4 hours", assignee: "ALIX-01 → Janitor Priya",
        zone: "Zone A — Lobby", status: "queued",
        description: "Robot performs initial floor and surface scrub, human janitor follows with detail finishing and quality check.",
    },
    "Robot scrub + human inspection": {
        duration: "15 min total", frequency: "Twice daily", assignee: "ALIX-02 → Supervisor John",
        zone: "Zone B — Floor 1", status: "active",
        description: "Robot performs thorough scrub cycle. Supervisor inspects and signs off on cleaning quality.",
    },
    "Automated alert + human escalation": {
        duration: "Variable", frequency: "On demand", assignee: "System → Senior Staff",
        zone: "All zones", status: "active",
        description: "AI sensor detects issue (spill, overflow, odor) and creates alert. If unresolved in 10 min, escalates to senior staff.",
    },
};
