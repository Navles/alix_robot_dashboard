"use client";

import React, { useState } from "react";
import {
    ShieldCheck,
    CheckCircle2,
    AlertTriangle,
    Bot,
    Users,
    Bell,
    Activity,
    Zap,
    ChevronLeft,
    ChevronRight,
    Droplets,
    Wind,
    TrendingUp,
    Clock,
    Map,
    Cpu,
    BarChart2,
    Timer,
    Calculator,
    X,
} from "lucide-react";

import { useFleetSimulation } from "../hooks/useFleetSimulation";
import { restroomUnits } from "../data";
import RestroomOverlay from "./RestroomOverlay";
import CleaningDetailModal, { type ToiletCleaningData } from "./CleaningDetailModal";
import AlertDetailModal, { type FailureAlertData } from "./AlertDetailModal";
import CapacityCalculator from "./CapacityCalculator";

/* ─── PROJECT THEME ─── */
const C = {
    // Primary — blue (matches app-wide design language)
    blue: "#2563eb",       // primary blue — values, buttons, active states
    blueDark: "#1e40af",   // deeper blue for headings
    blueBg: "#eff6ff",     // light blue background
    blueMid: "#bfdbfe",    // blue border / mid tone

    // Accent — soft amber (robots / highlights) — lighter than old orange
    orange: "#f59e0b",     // soft amber
    orangeDark: "#d97706", // slightly richer for text
    orangeBg: "#fffbeb",   // very light amber background

    // Staff / success
    humanGreen: "#16a34a",
    greenBg: "#dcfce7",

    // Status
    red: "#dc2626",
    redBg: "#fef2f2",
    green: "#16a34a",      // kept for compat — maps to humanGreen

    // Neutrals
    border: "#e5e7eb",
    sectionBg: "#f3f4f6",
    textPrimary: "#111827",
    textBody: "#374151",
    textMuted: "#6b7280",
    textLight: "#9ca3af",
};

/* ─── MOCK: Toilet Cleaning Data for Chart ─── */
const toiletCleaningData: ToiletCleaningData[] = [
    // Female Restroom zones
    { id: "t-sink-l", name: "Sinks L", floor: "G", type: "Female", beforeCleaning: { dirtLevel: 65, timestamp: "08:30 AM", detectedBy: "Sensor S-100" }, afterCleaning: { cleanlinessLevel: 97, timestamp: "08:42 AM" }, duration: 12, robotId: "B-01", status: "completed", mapPosition: { x: 6, y: 38 } },
    { id: "t-cubicle-l1", name: "Cubicle L1", floor: "G", type: "Female", beforeCleaning: { dirtLevel: 72, timestamp: "08:45 AM", detectedBy: "Sensor S-101" }, afterCleaning: { cleanlinessLevel: 96, timestamp: "08:57 AM" }, duration: 12, robotId: "B-01", status: "completed", mapPosition: { x: 25, y: 24 } },
    { id: "t-cubicle-l2", name: "Cubicle L2", floor: "G", type: "Female", beforeCleaning: { dirtLevel: 58, timestamp: "09:00 AM", detectedBy: "Sensor S-102" }, afterCleaning: { cleanlinessLevel: 98, timestamp: "09:09 AM" }, duration: 9, robotId: "B-02", status: "completed", mapPosition: { x: 25, y: 39 } },
    { id: "t-cubicle-l3", name: "Cubicle L3", floor: "G", type: "Female", beforeCleaning: { dirtLevel: 81, timestamp: "09:12 AM", detectedBy: "Sensor S-103" }, afterCleaning: { cleanlinessLevel: 95, timestamp: "09:27 AM" }, duration: 15, robotId: "B-01", status: "completed", mapPosition: { x: 25, y: 54 } },
    { id: "t-cubicle-l4", name: "Cubicle L4", floor: "G", type: "Female", beforeCleaning: { dirtLevel: 50, timestamp: "09:30 AM", detectedBy: "Sensor S-104" }, afterCleaning: { cleanlinessLevel: 99, timestamp: "09:37 AM" }, duration: 7, robotId: "B-04", status: "completed", mapPosition: { x: 35, y: 24 } },
    { id: "t-cubicle-l5", name: "Cubicle L5", floor: "G", type: "Female", beforeCleaning: { dirtLevel: 88, timestamp: "09:40 AM", detectedBy: "Sensor S-105" }, afterCleaning: { cleanlinessLevel: 0, timestamp: "—" }, duration: 0, robotId: "B-02", status: "in-progress", mapPosition: { x: 35, y: 39 } },
    { id: "t-cubicle-l6", name: "Cubicle L6", floor: "G", type: "Female", beforeCleaning: { dirtLevel: 63, timestamp: "09:15 AM", detectedBy: "Sensor S-106" }, afterCleaning: { cleanlinessLevel: 94, timestamp: "09:28 AM" }, duration: 13, robotId: "B-04", status: "completed", mapPosition: { x: 35, y: 54 } },
    { id: "t-floor-l", name: "Floor L", floor: "G", type: "Female", beforeCleaning: { dirtLevel: 45, timestamp: "09:45 AM", detectedBy: "Sensor S-107" }, afterCleaning: { cleanlinessLevel: 97, timestamp: "09:55 AM" }, duration: 10, robotId: "B-01", status: "completed", mapPosition: { x: 32, y: 74 } },
    // Male Restroom zones
    { id: "t-cubicle-r1", name: "Cubicle R1", floor: "G", type: "Male", beforeCleaning: { dirtLevel: 70, timestamp: "10:00 AM", detectedBy: "Sensor S-201" }, afterCleaning: { cleanlinessLevel: 96, timestamp: "10:12 AM" }, duration: 12, robotId: "B-03", status: "completed", mapPosition: { x: 58, y: 24 } },
    { id: "t-cubicle-r2", name: "Cubicle R2", floor: "G", type: "Male", beforeCleaning: { dirtLevel: 87, timestamp: "10:15 AM", detectedBy: "Sensor S-202" }, afterCleaning: { cleanlinessLevel: 0, timestamp: "—" }, duration: 0, robotId: "S-01", status: "in-progress", mapPosition: { x: 58, y: 39 } },
    { id: "t-cubicle-r3", name: "Cubicle R3", floor: "G", type: "Male", beforeCleaning: { dirtLevel: 55, timestamp: "10:30 AM", detectedBy: "Sensor S-203" }, afterCleaning: { cleanlinessLevel: 98, timestamp: "10:39 AM" }, duration: 9, robotId: "B-03", status: "completed", mapPosition: { x: 58, y: 54 } },
    { id: "t-urinal-r1", name: "Urinals", floor: "G", type: "Male", beforeCleaning: { dirtLevel: 60, timestamp: "10:45 AM", detectedBy: "Sensor S-204" }, afterCleaning: { cleanlinessLevel: 99, timestamp: "10:52 AM" }, duration: 7, robotId: "B-04", status: "completed", mapPosition: { x: 69, y: 25 } },
    { id: "t-sink-r", name: "Sinks R", floor: "G", type: "Male", beforeCleaning: { dirtLevel: 42, timestamp: "11:00 AM", detectedBy: "Sensor S-206" }, afterCleaning: { cleanlinessLevel: 100, timestamp: "11:08 AM" }, duration: 8, robotId: "B-01", status: "completed", mapPosition: { x: 83, y: 40 } },
    { id: "t-floor-r", name: "Floor R", floor: "G", type: "Male", beforeCleaning: { dirtLevel: 38, timestamp: "11:10 AM", detectedBy: "Sensor S-207" }, afterCleaning: { cleanlinessLevel: 96, timestamp: "11:18 AM" }, duration: 8, robotId: "B-03", status: "completed", mapPosition: { x: 60, y: 75 } },
];

/* ─── MOCK: Robot Failure Alert Data ─── */
const failureAlerts: FailureAlertData[] = [
    { id: 101, robotId: "B-02", jobLocation: "Lobby Restroom", floor: "G", failureReason: "obstacle", severity: "critical", timestamp: "10:15 AM — Mar 5, 2026", description: "Robot B-02 encountered an unmapped obstacle (wet floor sign placed by staff) while navigating to Cubicle L5. The obstacle blocked the planned route and the robot could not find an alternative path within the timeout window.", images: ["Front camera — obstacle view", "Side camera — path blocked", "Map snapshot — planned route"], jobType: "Toilet Bowl Cleaning", attemptedAction: "Navigate to Cubicle L5 for scheduled cleaning", resolution: "Staff notified to clear the path. Job rescheduled for 10:45 AM." },
    { id: 102, robotId: "B-03", jobLocation: "2F Male Restroom", floor: "2", failureReason: "low_battery", severity: "warning", timestamp: "10:32 AM — Mar 5, 2026", description: "Robot B-03 battery dropped below 15% critical threshold during cleaning cycle. Auto-return to charging station triggered. Remaining 3 cubicles in Zone C were left uncleaned.", images: ["Battery status dashboard", "Last cleaned cubicle", "Remaining task queue"], jobType: "Urinal & Cubicle Cleaning", attemptedAction: "Complete cleaning of Zone C cubicles R1-R3", resolution: "Robot returning to charging station. Job reassigned to B-01." },
    { id: 103, robotId: "B-04", jobLocation: "1F Female Restroom", floor: "1", failureReason: "hardware", severity: "critical", timestamp: "11:05 AM — Mar 5, 2026", description: "Water nozzle module on Robot B-04 failed to pressurize during sink cleaning sequence. Self-diagnostic indicates a possible pump seal failure requiring maintenance.", images: ["Nozzle close-up", "Diagnostic error code", "Maintenance log entry"], jobType: "Sink & Washbasin Cleaning", attemptedAction: "Automated scrubbing and rinsing of washbasins", resolution: "Maintenance ticket #MT-2026-0847 created. Robot taken offline." },
    { id: 104, robotId: "B-01", jobLocation: "Candidates Restroom", floor: "1", failureReason: "navigation_error", severity: "info", timestamp: "11:22 AM — Mar 5, 2026", description: "Robot B-01 experienced a temporary LIDAR mapping discrepancy due to a recently moved partition wall in the Candidates Restroom. The robot paused and recalibrated after 45 seconds.", images: ["LIDAR scan comparison", "Updated floor map", "Recalibration status"], jobType: "Floor Mopping", attemptedAction: "Navigate to floor area for mopping cycle", resolution: "Auto-resolved after recalibration. Job resumed successfully." },
];

export default function OperationsCommandCenter() {
    const {
        slaPercent,
        restroomLiveZones,
        robots,
        staff,
        alerts,
        restroomRobotRoute,
        time,
        ackAlert,
    } = useFleetSimulation();

    const [currentRestroomIndex, setCurrentRestroomIndex] = useState(0);
    const [showWorkforce, setShowWorkforce] = useState(false);
    const [showCapacityModal, setShowCapacityModal] = useState(false);

    // ── Cleaning Detail Modal state ──
    const [selectedCleaning, setSelectedCleaning] = useState<ToiletCleaningData | null>(null);
    const [showCleaningModal, setShowCleaningModal] = useState(false);

    // ── Alert Detail Modal state ──
    const [selectedAlert, setSelectedAlert] = useState<FailureAlertData | null>(null);
    const [showAlertModal, setShowAlertModal] = useState(false);

    const restroomZones = restroomUnits;
    const nextRestroom = () => setCurrentRestroomIndex((p) => (p + 1) % restroomZones.length);
    const prevRestroom = () => setCurrentRestroomIndex((p) => (p - 1 + restroomZones.length) % restroomZones.length);

    const activeAlerts = alerts.filter((a) => !a.ack);
    const breachAlerts = activeAlerts.filter((a) => a.severity === "warning" || a.severity === "error");

    const robotStats = { completed: 43, remaining: 16, units: 4 };
    const staffStats = { completed: 29, remaining: 19, members: 4 };

    // Alert feed items from the screenshot spec
    const alertFeedItems = [
        { id: "spill", type: "Spill detection notifications", detail: "Lobby Restroom: Spill Detected at 10:15 AM", color: C.red, icon: Droplets },
        { id: "robot", type: "Robot status updates", detail: "Robot 2: Low Battery Alert", color: C.blue, icon: Bot },
        { id: "sla", type: "SLA breach predictions", detail: "Potential Breach: Zone C, in 30 mins", color: "#ca8a04", icon: TrendingUp },
    ];

    const severityColor: Record<string, string> = {
        error: C.red,
        warning: C.orange,
        info: C.blue,
    };

    // AI efficiency: completed out of total tasks
    const totalTasks = robotStats.completed + robotStats.remaining + staffStats.completed + staffStats.remaining;
    const completedTasks = robotStats.completed + staffStats.completed;
    const aiEfficiency = Math.round((completedTasks / totalTasks) * 100);

    // ── Handlers ──
    const handleMapZoneClick = (zone: { id?: string; assignedTo?: string; assigneeId?: string; name: string; status: string; type: string }) => {
        // 1. Exact name match first
        const match = toiletCleaningData.find(t => t.name === zone.name) ||
            // 2. by assigneeId (robot/staff)
            toiletCleaningData.find(t => t.robotId === zone.assigneeId) ||
            // 3. partial name match
            toiletCleaningData.find(t => t.name.toLowerCase().includes(zone.name.toLowerCase())) ||
            // 4. fallback
            toiletCleaningData[0];
        if (match) {
            setSelectedCleaning(match);
            setShowCleaningModal(true);
        }
    };

    const handleAlertClick = (alertIdx: number) => {
        if (failureAlerts[alertIdx]) {
            setSelectedAlert(failureAlerts[alertIdx]);
            setShowAlertModal(true);
        }
    };

    return (
        <div className="space-y-5">

            {/* ── SLA Health Tiles + Workload ── */}
            <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 items-stretch">

                {/* SLA Health Tiles — compact */}
                <div className="bg-white rounded-xl p-3 hover:shadow-md transition-all duration-300 col-span-2 lg:col-span-3 flex flex-col" style={{ border: `1px solid ${C.border}` }}>
                    <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-1.5">
                            <div className="p-1 rounded-lg" style={{ backgroundColor: C.blueBg }}>
                                <ShieldCheck className="w-4 h-4" style={{ color: C.blue }} />
                            </div>
                            <div>
                                <h3 className="text-xs font-bold" style={{ color: C.textPrimary }}>SLA Health Tiles</h3>
                                <p className="text-[8px]" style={{ color: C.textLight }}>Compliance overview</p>
                            </div>
                        </div>
                        {/* Calculator icon — opens Capacity Calculator modal */}
                        <button
                            onClick={() => setShowCapacityModal(true)}
                            className="p-1.5 rounded-lg hover:shadow-sm transition-all duration-200 group/calc relative"
                            style={{ backgroundColor: C.blueBg, border: `1px solid ${C.blueMid}` }}
                            title="Robot Cleaning Capacity Calculator"
                        >
                            <Calculator className="w-4 h-4" style={{ color: C.blue }} />
                            {/* Tooltip */}
                            <div className="absolute -bottom-8 right-0 px-2 py-1 rounded-md text-[8px] font-bold whitespace-nowrap opacity-0 group-hover/calc:opacity-100 transition-opacity pointer-events-none z-50" style={{ backgroundColor: C.textPrimary, color: "#fff" }}>
                                Capacity Calculator
                            </div>
                        </button>
                    </div>
                    <div className="grid grid-cols-3 gap-2 flex-1">
                        {/* 1. Real-time SLA */}
                        <div className="rounded-lg p-2 flex flex-col" style={{ backgroundColor: C.sectionBg, border: `1px solid ${C.border}` }}>
                            <div className="flex items-start justify-between mb-1">
                                <div>
                                    <p className="text-[9px] font-medium" style={{ color: C.textMuted }}>Real-time SLA</p>
                                    <p className="text-xl font-bold mt-1" style={{ color: C.blueDark }}>{slaPercent}%</p>
                                </div>
                                <div className="p-1 rounded-md" style={{ backgroundColor: C.blueBg }}>
                                    <Timer className="w-3.5 h-3.5" style={{ color: C.blue }} />
                                </div>
                            </div>
                            <p className="text-[9px] flex items-center gap-1" style={{ color: C.blue }}>
                                <TrendingUp className="w-2.5 h-2.5" /> +2.3% from last hour
                            </p>
                        </div>

                        {/* 2. Restrooms within SLA */}
                        <div className="rounded-lg p-2 flex flex-col" style={{ backgroundColor: C.sectionBg, border: `1px solid ${C.border}` }}>
                            <div className="flex items-start justify-between mb-1">
                                <div>
                                    <p className="text-[9px] font-medium" style={{ color: C.textMuted }}>Within SLA</p>
                                    <p className="text-xl font-bold mt-1" style={{ color: C.blue }}>{slaPercent}%</p>
                                </div>
                                <div className="p-1 rounded-md" style={{ backgroundColor: C.blueBg }}>
                                    <CheckCircle2 className="w-3.5 h-3.5" style={{ color: C.blue }} />
                                </div>
                            </div>
                            <div className="w-full h-1 rounded-full overflow-hidden" style={{ backgroundColor: "#e5e7eb" }}>
                                <div className="h-full rounded-full transition-all duration-700" style={{ width: `${slaPercent}%`, backgroundColor: C.blue }} />
                            </div>
                            <p className="text-[8px] mt-1" style={{ color: C.textLight }}>Target: 100%</p>
                        </div>

                        {/* 3. Breach alerts */}
                        <div className="rounded-lg p-2 flex flex-col" style={{ backgroundColor: C.sectionBg, border: `1px solid ${C.border}` }}>
                            <div className="flex items-start justify-between mb-1">
                                <div>
                                    <p className="text-[9px] font-medium" style={{ color: C.textMuted }}>Breach alerts</p>
                                    <p className="text-xl font-bold mt-1" style={{ color: C.blue }}>
                                        {breachAlerts.length > 0 ? breachAlerts.length : 5}
                                    </p>
                                </div>
                                <div className="p-1 rounded-md" style={{ backgroundColor: C.blueBg }}>
                                    <AlertTriangle className="w-3.5 h-3.5" style={{ color: C.blue }} />
                                </div>
                            </div>
                            <p className="text-[9px]" style={{ color: C.textMuted }}>
                                {activeAlerts.filter((a) => a.severity === "error").length} critical
                            </p>
                        </div>
                    </div>
                </div>
                {/* Workload Balance — simplified */}
                <div
                    className="bg-white rounded-xl p-3 hover:shadow-md transition-all duration-300 cursor-pointer group col-span-2 flex flex-col"
                    style={{ border: `1px solid ${C.border}` }}
                    onClick={() => setShowWorkforce(true)}
                >
                    <div className="flex items-center gap-1.5 mb-2">
                        <div className="p-1 rounded-lg" style={{ backgroundColor: C.blueBg }}>
                            <Activity className="w-4 h-4" style={{ color: C.blue }} />
                        </div>
                        <div>
                            <h3 className="text-xs font-bold" style={{ color: C.textPrimary }}>Workload Balance</h3>
                            <p className="text-[8px]" style={{ color: C.textLight }}>Click to view active workers</p>
                        </div>
                    </div>
                    <div className="space-y-2 flex-1 flex flex-col justify-center">
                        {/* Robots */}
                        <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded-md flex items-center justify-center flex-shrink-0" style={{ backgroundColor: C.blueBg }}>
                                <Bot className="w-3.5 h-3.5" style={{ color: C.blue }} />
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between mb-0.5">
                                    <span className="text-[10px] font-medium" style={{ color: C.textBody }}>Robots</span>
                                    <span className="text-[10px] font-bold" style={{ color: C.blue }}>{robotStats.completed}/{robotStats.completed + robotStats.remaining}</span>
                                </div>
                                <div className="w-full h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: C.sectionBg }}>
                                    <div className="h-full rounded-full transition-all duration-500" style={{ width: `${(robotStats.completed / (robotStats.completed + robotStats.remaining)) * 100}%`, backgroundColor: C.blue }} />
                                </div>
                                <div className="flex justify-between mt-0.5">
                                    <span className="text-[8px]" style={{ color: C.textLight }}>Scheduled: 800m</span>
                                    <span className="text-[8px]" style={{ color: C.textLight }}>Available: 640m</span>
                                </div>
                            </div>
                        </div>
                        {/* Staff */}
                        <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded-md flex items-center justify-center flex-shrink-0" style={{ backgroundColor: C.greenBg }}>
                                <Users className="w-3.5 h-3.5" style={{ color: C.humanGreen }} />
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between mb-0.5">
                                    <span className="text-[10px] font-medium" style={{ color: C.textBody }}>Staff</span>
                                    <span className="text-[10px] font-bold" style={{ color: C.blue }}>{staffStats.completed}/{staffStats.completed + staffStats.remaining}</span>
                                </div>
                                <div className="w-full h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: C.sectionBg }}>
                                    <div className="h-full rounded-full transition-all duration-500" style={{ width: `${(staffStats.completed / (staffStats.completed + staffStats.remaining)) * 100}%`, backgroundColor: C.humanGreen }} />
                                </div>
                                <div className="flex justify-between mt-0.5">
                                    <span className="text-[8px]" style={{ color: C.textLight }}>Available: 480m</span>
                                    <span className="text-[8px]" style={{ color: C.textLight }}>Scheduled: 600m</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* ── MAIN CONTENT: MAP + SIDEBAR ── */}
            <div className="flex gap-5">

                {/* LEFT: Live Facility Map */}
                <div className="flex-1 bg-white rounded-xl p-5" style={{ border: `1px solid ${C.border}` }}>

                    {/* Panel header */}
                    <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                            <div className="p-1.5 rounded-lg" style={{ backgroundColor: C.blueBg }}>
                                <Map className="w-4 h-4" style={{ color: C.blue }} />
                            </div>
                            <div>
                                <h3 className="text-sm font-bold" style={{ color: C.textPrimary }}>Live Facility Map</h3>
                                <p className="text-[9px]" style={{ color: C.textLight }}>Digital twin · real-time zone view</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                            <span className="text-[9px] font-bold uppercase tracking-wider" style={{ color: C.green }}>Live</span>
                        </div>
                    </div>

                    {/* ── LIVE MODE ── */}
                    <>
                        {/* Restroom Carousel */}
                        <div className="relative overflow-hidden rounded-xl flex flex-col gap-4 p-4" style={{ minHeight: "710px", border: `1px solid ${C.border}`, backgroundColor: "#fafafa" }}>
                            {(() => {
                                const zone = restroomZones[currentRestroomIndex];
                                const currentZones = restroomLiveZones.filter(z => zone.type === "Special" ? true : z.type === zone.type);
                                const cleanedCount = currentZones.filter(z => z.status === "cleaned").length;
                                const activeCount = currentZones.filter(z => z.status === "cleaning").length;
                                const staffCount = currentZones.filter(z => z.assignedTo === "human").length + currentZones.filter(z => z.assignedTo === "robot").length;

                                return (
                                    <div className="space-y-4">
                                        {/* Unit header */}
                                        <div className="flex justify-between items-center">
                                            <div>
                                                <div className="flex items-center gap-2 mb-1.5">
                                                    <span className="px-2 py-0.5 rounded-full text-[8px] font-bold uppercase tracking-widest" style={{ backgroundColor: C.sectionBg, color: C.textMuted, border: `1px solid ${C.border}` }}>
                                                        Floor {zone.floor}
                                                    </span>
                                                    <span className={`px-2 py-0.5 rounded-full text-[8px] font-bold uppercase tracking-widest text-white ${zone.type === "Male" ? "bg-blue-600" : zone.type === "Female" ? "bg-pink-600" : "bg-indigo-600"}`}>
                                                        {zone.type} UNIT
                                                    </span>
                                                </div>
                                                <h3 className="text-lg font-bold tracking-tight" style={{ color: C.textPrimary }}>{zone.name}</h3>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl" style={{ backgroundColor: C.sectionBg, border: `1px solid ${C.border}` }}>
                                                    <div>
                                                        <p className="text-[8px] font-bold uppercase tracking-widest" style={{ color: C.textLight }}>Air Quality</p>
                                                        <p className="text-base font-bold" style={{ color: C.textPrimary }}>{zone.airQuality}%</p>
                                                    </div>
                                                    <div className="p-1.5 rounded-lg" style={{ backgroundColor: "#eff6ff" }}>
                                                        <Wind className="w-4 h-4 text-blue-500" />
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl" style={{ backgroundColor: C.sectionBg, border: `1px solid ${C.border}` }}>
                                                    <div>
                                                        <p className="text-[8px] font-bold uppercase tracking-widest" style={{ color: C.textLight }}>Cleaned</p>
                                                        <p className="text-base font-bold" style={{ color: C.textPrimary }}>{cleanedCount}/{currentZones.length}</p>
                                                    </div>
                                                    <div className="p-1.5 rounded-lg" style={{ backgroundColor: "#eff6ff" }}>
                                                        <CheckCircle2 className="w-4 h-4 text-blue-500" />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>


                                        {/* Legend pill */}
                                        <div className="flex flex-wrap items-center justify-center gap-5 py-2 px-4 rounded-full" style={{ backgroundColor: C.sectionBg, border: `1px solid ${C.border}` }}>
                                            <div className="flex items-center gap-1.5">
                                                <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
                                                <span className="text-[8px] font-bold uppercase tracking-widest" style={{ color: C.textMuted }}>Cleaned</span>
                                            </div>
                                            <div className="flex items-center gap-1.5">
                                                <div className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse" />
                                                <span className="text-[8px] font-bold uppercase tracking-widest" style={{ color: C.textMuted }}>In Progress</span>
                                            </div>
                                            <div className="w-px h-4" style={{ backgroundColor: C.border }} />
                                            <div className="flex items-center gap-1.5">
                                                <Bot className="w-3.5 h-3.5" style={{ color: C.blue }} />
                                                <span className="text-[8px] font-bold uppercase tracking-widest" style={{ color: C.textBody }}>B-02 Cleaning</span>
                                            </div>
                                            <div className="flex items-center gap-1.5">
                                                <Users className="w-3.5 h-3.5" style={{ color: C.humanGreen }} />
                                                <span className="text-[8px] font-bold uppercase tracking-widest" style={{ color: C.textBody }}>S-01 Cleaning</span>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })()}

                            {/* Map slide area */}
                            <div className="relative flex-1 rounded-xl overflow-hidden" style={{ border: `1px solid ${C.border}`, minHeight: "400px" }}>
                                <div className="absolute inset-0 flex transition-transform duration-1000" style={{ transform: `translateX(-${currentRestroomIndex * 100}%)` }}>
                                    {restroomZones.map((zone) => (
                                        <div key={zone.id} className="min-w-full h-full">
                                            <RestroomOverlay
                                                zones={restroomLiveZones.filter(z => zone.type === "Special" ? true : z.type === zone.type)}
                                                robotRoute={restroomRobotRoute}
                                                onZoneClick={handleMapZoneClick}
                                            />
                                        </div>
                                    ))}
                                </div>
                                {/* Nav arrows */}
                                <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-between px-3 pointer-events-none z-40">
                                    <button onClick={(e) => { e.stopPropagation(); prevRestroom(); }} className="w-9 h-9 rounded-full bg-white border shadow-md flex items-center justify-center pointer-events-auto hover:bg-gray-50 transition-colors" style={{ borderColor: C.border }}>
                                        <ChevronLeft className="w-5 h-5" style={{ color: C.textBody }} />
                                    </button>
                                    <button onClick={(e) => { e.stopPropagation(); nextRestroom(); }} className="w-9 h-9 rounded-full bg-white border shadow-md flex items-center justify-center pointer-events-auto hover:bg-gray-50 transition-colors" style={{ borderColor: C.border }}>
                                        <ChevronRight className="w-5 h-5" style={{ color: C.textBody }} />
                                    </button>
                                </div>
                            </div>

                            {/* Dot indicators */}
                            <div className="flex justify-center gap-2">
                                {restroomZones.map((_, i) => (
                                    <button key={i} onClick={(e) => { e.stopPropagation(); setCurrentRestroomIndex(i); }} className={`h-1.5 rounded-full transition-all duration-500 ${i === currentRestroomIndex ? "w-8" : "w-2.5 hover:opacity-70"}`} style={{ backgroundColor: i === currentRestroomIndex ? C.blue : "#d1d5db" }} />
                                ))}
                            </div>
                        </div>
                    </>
                </div>

                {/* RIGHT: Sidebar */}
                <div className="w-[280px] flex-shrink-0 space-y-4">


                    {/* Active Alerts Feed */}
                    <div className="bg-white rounded-xl p-4" style={{ border: `1px solid ${C.border}` }}>
                        <div className="flex items-center justify-between mb-3">
                            <h3 className="text-sm font-bold flex items-center gap-1.5" style={{ color: C.textPrimary }}>
                                <Bell className="w-3.5 h-3.5" style={{ color: C.textMuted }} />
                                Active Alerts Feed
                            </h3>
                            {(activeAlerts.length + failureAlerts.length) > 0 && (
                                <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full" style={{ color: C.red, backgroundColor: C.redBg, border: `1px solid #fecaca` }}>
                                    {activeAlerts.length + failureAlerts.length}
                                </span>
                            )}
                        </div>

                        {/* ── Robot Failure Alerts ── */}
                        <div className="mb-2">
                            <div className="flex items-center gap-1.5 mb-1.5">
                                <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: C.red }} />
                                <span className="text-[9px] font-bold uppercase tracking-widest" style={{ color: C.red }}>Robot Failure Alerts ({failureAlerts.length})</span>
                            </div>
                            <div className="space-y-1.5 pr-1" style={{ maxHeight: "300px", overflowY: "auto", scrollbarWidth: "thin", scrollbarColor: `${C.border} transparent` }}>
                                {failureAlerts.map((fa, idx) => {
                                    const sevColor = fa.severity === "critical" ? C.red : fa.severity === "warning" ? C.orange : C.blue;
                                    return (
                                        <div
                                            key={fa.id}
                                            className="flex items-center gap-2 px-2.5 py-2 rounded-lg cursor-pointer hover:shadow-sm transition-all duration-200"
                                            style={{ border: `1px solid ${sevColor}25`, backgroundColor: `${sevColor}06` }}
                                            onClick={() => handleAlertClick(idx)}
                                        >
                                            <div className="p-1 rounded flex-shrink-0" style={{ backgroundColor: `${sevColor}15` }}>
                                                <Bot className="w-3 h-3" style={{ color: sevColor }} />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-center gap-1">
                                                    <p className="text-[10px] font-bold truncate" style={{ color: C.textPrimary }}>{fa.robotId}</p>
                                                    <span className="text-[7px] font-bold px-1 py-0.5 rounded uppercase" style={{ color: sevColor, backgroundColor: `${sevColor}12` }}>{fa.severity}</span>
                                                </div>
                                                <p className="text-[8px] truncate" style={{ color: C.textMuted }}>
                                                    {fa.failureReason.replace("_", " ").replace(/\b\w/g, l => l.toUpperCase())} · {fa.jobLocation}
                                                </p>
                                            </div>
                                            <span className="text-[8px] font-bold" style={{ color: sevColor }}>→</span>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        {/* ── System Alerts ── */}
                        <div className="mb-2">
                            <div className="flex items-center gap-2 my-1.5">
                                <div className="flex-1 h-px" style={{ backgroundColor: C.border }} />
                                <span className="text-[8px] font-bold uppercase tracking-widest" style={{ color: C.textLight }}>System Alerts</span>
                                <div className="flex-1 h-px" style={{ backgroundColor: C.border }} />
                            </div>
                            <div className="space-y-1.5 pr-1" style={{ maxHeight: "200px", overflowY: "auto", scrollbarWidth: "thin", scrollbarColor: `${C.border} transparent` }}>
                                {alertFeedItems.map((item) => {
                                    const Icon = item.icon;
                                    return (
                                        <div key={item.id} className="flex items-start gap-2 px-2.5 py-2 rounded-lg" style={{ border: `1px solid ${item.color}25`, backgroundColor: `${item.color}08` }}>
                                            <div className="p-1 rounded-md flex-shrink-0 mt-0.5" style={{ backgroundColor: `${item.color}18` }}>
                                                <Icon className="w-3 h-3" style={{ color: item.color }} />
                                            </div>
                                            <div className="min-w-0">
                                                <p className="text-[10px] font-bold" style={{ color: item.color }}>{item.type}</p>
                                                <p className="text-[9px] mt-0.5" style={{ color: C.textMuted }}>{item.detail}</p>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        {/* ── Live Alerts ── */}
                        <div>
                            <div className="flex items-center gap-2 my-1.5">
                                <div className="flex-1 h-px" style={{ backgroundColor: C.border }} />
                                <span className="text-[8px] font-bold uppercase tracking-widest" style={{ color: C.textLight }}>Live Alerts</span>
                                <div className="flex-1 h-px" style={{ backgroundColor: C.border }} />
                            </div>
                            <div className="space-y-1.5 pr-1" style={{ maxHeight: "340px", overflowY: "auto", scrollbarWidth: "thin", scrollbarColor: `${C.border} transparent` }}>
                                {alerts.map((alert) => {
                                    const color = severityColor[alert.severity] || C.textMuted;
                                    return (
                                        <div
                                            key={alert.id}
                                            className={`flex items-center gap-2 px-2.5 py-2 rounded-lg transition-all duration-200 ${alert.ack ? "opacity-30" : "hover:bg-gray-50"}`}
                                            style={{ border: `1px solid ${alert.ack ? C.border : color + "25"}` }}
                                        >
                                            <div className="p-1 rounded flex-shrink-0" style={{ backgroundColor: color + "12" }}>
                                                <alert.icon className="w-3 h-3" style={{ color }} />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className={`text-[10px] font-semibold truncate ${alert.ack ? "line-through" : ""}`} style={{ color: alert.ack ? C.textLight : C.textPrimary }}>{alert.title}</p>
                                                <p className="text-[8px]" style={{ color: C.textLight }}>{alert.time}</p>
                                            </div>
                                            {!alert.ack && (
                                                <button
                                                    onClick={() => ackAlert(alert.id)}
                                                    className="text-[8px] font-bold px-1.5 py-0.5 rounded border transition-colors hover:opacity-80"
                                                    style={{ color: C.humanGreen, borderColor: C.humanGreen + "50", backgroundColor: C.greenBg }}
                                                >
                                                    ACK
                                                </button>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>


                </div>
            </div>

            {/* ── Capacity Calculator Modal ── */}
            {showCapacityModal && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center p-4"
                    style={{ backgroundColor: "rgba(0,0,0,0.5)", backdropFilter: "blur(4px)" }}
                    onClick={() => setShowCapacityModal(false)}
                >
                    <div
                        className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl flex flex-col"
                        style={{ animation: "fadeInUp 0.25s ease", border: `1px solid ${C.border}`, maxHeight: "90vh" }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Modal header */}
                        <div className="flex items-center justify-between px-5 py-3" style={{ borderBottom: `1px solid ${C.border}` }}>
                            <div className="flex items-center gap-2">
                                <div className="p-1.5 rounded-lg" style={{ backgroundColor: C.blueBg }}>
                                    <Calculator className="w-4 h-4" style={{ color: C.blue }} />
                                </div>
                                <div>
                                    <h3 className="text-sm font-bold" style={{ color: C.textPrimary }}>Robot Cleaning Capacity Calculator</h3>
                                    <p className="text-[9px]" style={{ color: C.textLight }}>Estimate cleaning capacity based on facility parameters</p>
                                </div>
                            </div>
                            <button
                                onClick={() => setShowCapacityModal(false)}
                                className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-red-50 transition-colors"
                                style={{ color: C.red }}
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </div>
                        {/* Modal content */}
                        <div className="overflow-y-auto flex-1">
                            <CapacityCalculator />
                        </div>
                    </div>
                </div>
            )}

            {/* ── Workforce Modal ── */}
            {showWorkforce && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center p-6"
                    style={{ backgroundColor: "rgba(0,0,0,0.5)", backdropFilter: "blur(4px)" }}
                    onClick={() => setShowWorkforce(false)}
                >
                    <div
                        className="bg-white rounded-2xl shadow-2xl w-full max-w-lg flex flex-col"
                        style={{ animation: "fadeInUp 0.3s ease", maxHeight: "calc(100vh - 48px)" }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* ── Gradient Header ── */}
                        <div className="relative overflow-hidden rounded-t-2xl px-6 py-4 flex-shrink-0" style={{ background: "linear-gradient(135deg, #1e40af 0%, #2563eb 50%, #3b82f6 100%)" }}>
                            <div className="flex items-center justify-between relative z-10">
                                <div className="flex items-center gap-3">
                                    <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "rgba(255,255,255,0.2)", backdropFilter: "blur(8px)" }}>
                                        <Zap className="w-5 h-5 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="text-base font-bold text-white tracking-tight">Active Workers</h3>
                                        <p className="text-[11px] text-blue-200 mt-1">{robots.length + staff.length} workers currently on shift</p>
                                    </div>
                                </div>
                                <button
                                    onClick={() => setShowWorkforce(false)}
                                    className="w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-110 flex-shrink-0"
                                    style={{ backgroundColor: "rgba(255,255,255,0.15)" }}
                                >
                                    <X className="w-4 h-4 text-white" />
                                </button>
                            </div>
                            {/* Subtle decorative circles */}
                            <div className="absolute -top-6 -right-6 w-28 h-28 rounded-full" style={{ backgroundColor: "rgba(255,255,255,0.06)" }} />
                            <div className="absolute -bottom-4 -left-3 w-20 h-20 rounded-full" style={{ backgroundColor: "rgba(255,255,255,0.04)" }} />
                        </div>

                        {/* ── Summary Stats Bar ── */}
                        <div className="grid grid-cols-4 gap-2 px-5 py-3" style={{ backgroundColor: C.sectionBg, borderBottom: `1px solid ${C.border}` }}>
                            <div className="text-center">
                                <p className="text-lg font-bold" style={{ color: C.blue }}>{robots.length}</p>
                                <p className="text-[8px] font-bold uppercase tracking-wider" style={{ color: C.textLight }}>Robots</p>
                            </div>
                            <div className="text-center" style={{ borderLeft: `1px solid ${C.border}` }}>
                                <p className="text-lg font-bold" style={{ color: C.humanGreen }}>{staff.length}</p>
                                <p className="text-[8px] font-bold uppercase tracking-wider" style={{ color: C.textLight }}>Staff</p>
                            </div>
                            <div className="text-center" style={{ borderLeft: `1px solid ${C.border}` }}>
                                <p className="text-lg font-bold" style={{ color: C.blueDark }}>{robots.filter(r => r.task === "Cleaning").length + staff.filter(s => s.task === "Cleaning").length}</p>
                                <p className="text-[8px] font-bold uppercase tracking-wider" style={{ color: C.textLight }}>Cleaning</p>
                            </div>
                            <div className="text-center" style={{ borderLeft: `1px solid ${C.border}` }}>
                                <p className="text-lg font-bold" style={{ color: C.orange }}>{robotStats.remaining + staffStats.remaining}</p>
                                <p className="text-[8px] font-bold uppercase tracking-wider" style={{ color: C.textLight }}>Pending</p>
                            </div>
                        </div>

                        {/* ── Scrollable Body ── */}
                        <div className="overflow-y-auto flex-1 px-5 py-4 space-y-4" style={{ scrollbarWidth: "thin", scrollbarColor: `${C.border} transparent` }}>

                            {/* Robots Section */}
                            <div>
                                <div className="flex items-center gap-1.5 mb-2.5">
                                    <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: C.blue }} />
                                    <span className="text-[10px] font-bold uppercase tracking-widest" style={{ color: C.blue }}>Robots ({robots.length})</span>
                                    <div className="flex-1 h-px ml-2" style={{ backgroundColor: C.border }} />
                                </div>
                                <div className="space-y-2">
                                    {robots.map((r) => {
                                        const taskColor = r.task === "Cleaning" ? C.humanGreen : r.task === "En route" ? C.blue : C.textLight;
                                        const batteryColor = r.battery > 60 ? C.humanGreen : r.battery > 30 ? C.orange : C.red;
                                        return (
                                            <div key={r.id} className="flex items-center gap-3 py-2.5 px-3.5 rounded-xl hover:shadow-md transition-all duration-200" style={{ border: `1px solid ${C.border}`, backgroundColor: "#fff" }}>
                                                <div className="relative flex-shrink-0">
                                                    <div className="w-9 h-9 rounded-full flex items-center justify-center text-white" style={{ background: "linear-gradient(135deg, #1e40af, #3b82f6)" }}>
                                                        <Bot className="w-4.5 h-4.5" />
                                                    </div>
                                                    <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-white" style={{ backgroundColor: taskColor }} />
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <p className="text-xs font-bold" style={{ color: C.textPrimary }}>{r.id}</p>
                                                    <p className="text-[9px]" style={{ color: C.textMuted }}>{r.currentRoom}</p>
                                                </div>
                                                <div className="flex flex-col items-end gap-1">
                                                    <span className="text-[8px] font-bold px-2 py-0.5 rounded-full" style={{ color: taskColor, backgroundColor: taskColor + "12", border: `1px solid ${taskColor}25` }}>
                                                        {r.task}
                                                    </span>
                                                    <div className="flex items-center gap-1">
                                                        <div className="w-10 h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: C.sectionBg }}>
                                                            <div className="h-full rounded-full transition-all" style={{ width: `${r.battery}%`, backgroundColor: batteryColor }} />
                                                        </div>
                                                        <span className="text-[8px] font-bold" style={{ color: batteryColor }}>{r.battery}%</span>
                                                    </div>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Staff Section */}
                            <div>
                                <div className="flex items-center gap-1.5 mb-2.5">
                                    <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: C.humanGreen }} />
                                    <span className="text-[10px] font-bold uppercase tracking-widest" style={{ color: C.humanGreen }}>Staff ({staff.length})</span>
                                    <div className="flex-1 h-px ml-2" style={{ backgroundColor: C.border }} />
                                </div>
                                <div className="space-y-2">
                                    {staff.map((s, idx) => {
                                        const taskColor = s.task === "Cleaning" ? C.humanGreen : s.task === "Inspecting" ? C.blue : C.textMuted;
                                        return (
                                            <div key={s.id} className="flex items-center gap-3 py-2.5 px-3.5 rounded-xl hover:shadow-md transition-all duration-200" style={{ border: `1px solid ${C.border}`, backgroundColor: "#fff" }}>
                                                <div className="relative flex-shrink-0">
                                                    <div className="w-9 h-9 rounded-full flex items-center justify-center text-white" style={{ background: "linear-gradient(135deg, #15803d, #22c55e)" }}>
                                                        <Users className="w-4.5 h-4.5" />
                                                    </div>
                                                    <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-white" style={{ backgroundColor: taskColor }} />
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <p className="text-xs font-bold" style={{ color: C.textPrimary }}>{s.id}</p>
                                                    <p className="text-[9px]" style={{ color: C.textMuted }}>ID: S-0{idx + 1} · {s.currentRoom ?? "Lobby"}</p>
                                                </div>
                                                <span className="text-[8px] font-bold px-2 py-0.5 rounded-full" style={{ color: taskColor, backgroundColor: taskColor + "12", border: `1px solid ${taskColor}25` }}>
                                                    {s.task}
                                                </span>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Pending Works Section */}
                            <div>
                                <div className="flex items-center gap-1.5 mb-2.5">
                                    <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: C.orange }} />
                                    <span className="text-[10px] font-bold uppercase tracking-widest" style={{ color: C.orange }}>Pending Works ({robotStats.remaining + staffStats.remaining})</span>
                                    <div className="flex-1 h-px ml-2" style={{ backgroundColor: C.border }} />
                                </div>
                                <div className="space-y-2">
                                    {[
                                        { zone: "F1 - Male Restroom A", priority: "High", est: "12 min", assignee: "Robot", icon: Bot, color: C.red },
                                        { zone: "F2 - Female Restroom B", priority: "Medium", est: "15 min", assignee: "Robot", icon: Bot, color: C.orange },
                                        { zone: "F1 - Accessible Restroom", priority: "High", est: "10 min", assignee: "Staff", icon: Users, color: C.red },
                                        { zone: "F3 - Male Restroom C", priority: "Low", est: "18 min", assignee: "Robot", icon: Bot, color: C.blue },
                                        { zone: "F2 - Female Restroom D", priority: "Medium", est: "14 min", assignee: "Staff", icon: Users, color: C.orange },
                                    ].slice(0, robotStats.remaining + staffStats.remaining > 5 ? 5 : robotStats.remaining + staffStats.remaining).map((item, idx) => {
                                        const PIcon = item.icon;
                                        const priorityColor = item.priority === "High" ? C.red : item.priority === "Medium" ? C.orange : C.blue;
                                        return (
                                            <div key={idx} className="flex items-center gap-3 py-2.5 px-3.5 rounded-xl" style={{ border: `1px dashed ${priorityColor}40`, backgroundColor: `${priorityColor}04` }}>
                                                <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${priorityColor}12` }}>
                                                    <PIcon className="w-4 h-4" style={{ color: priorityColor }} />
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <p className="text-[11px] font-bold" style={{ color: C.textPrimary }}>{item.zone}</p>
                                                    <div className="flex items-center gap-2 mt-0.5">
                                                        <span className="text-[8px]" style={{ color: C.textMuted }}>Est: {item.est}</span>
                                                        <span className="text-[8px]" style={{ color: C.textMuted }}>→ {item.assignee}</span>
                                                    </div>
                                                </div>
                                                <span className="text-[7px] font-bold px-1.5 py-0.5 rounded-full uppercase" style={{ color: priorityColor, backgroundColor: `${priorityColor}12`, border: `1px solid ${priorityColor}25` }}>
                                                    {item.priority}
                                                </span>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>

                        {/* ── Footer ── */}
                        <div className="px-5 py-3 rounded-b-2xl flex items-center justify-between" style={{ borderTop: `1px solid ${C.border}`, backgroundColor: C.sectionBg }}>
                            <p className="text-[9px]" style={{ color: C.textLight }}>Last updated: Just now</p>
                            <button
                                onClick={() => setShowWorkforce(false)}
                                className="text-[10px] font-bold px-3 py-1.5 rounded-lg transition-all duration-200 hover:shadow-sm"
                                style={{ color: "#fff", backgroundColor: C.blue }}
                            >
                                Close
                            </button>
                        </div>
                    </div>

                    <style>{`
                        @keyframes fadeInUp {
                            from { opacity: 0; transform: translateY(16px); }
                            to   { opacity: 1; transform: translateY(0); }
                        }
                    `}</style>
                </div>
            )}

            {/* ── Cleaning Detail Modal ── */}
            <CleaningDetailModal
                isOpen={showCleaningModal}
                onClose={() => { setShowCleaningModal(false); setSelectedCleaning(null); }}
                data={selectedCleaning}
            />

            {/* ── Alert Detail Modal ── */}
            <AlertDetailModal
                isOpen={showAlertModal}
                onClose={() => { setShowAlertModal(false); setSelectedAlert(null); }}
                data={selectedAlert}
            />
        </div>
    );
}
