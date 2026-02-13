"use client";

import React, { Suspense, useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { JobCreationProvider, useJobCreation } from "./JobCreationContext";
import { MOCK_MAPS, MapThumbnail, SelectedZone } from "./jobCreationTypes";
import { MOCK_ROBOTS, canScheduleJob } from "../../robots/robotUtils";
import { RepeatOption, ScheduleMode } from "./jobCreationTypes";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Dialog from "@/components/common/Dialog";
import {
    ArrowLeft,
    Bot,
    Map,
    Check,
    Calendar,
    X,
    Crosshair,
    MapPin,
    Compass,
    Trash2,
    ZoomIn,
    ZoomOut,
    Navigation,
    Zap,
    Clock,
    Repeat,
    BatteryCharging,
    Bell,
    AlertTriangle,
    Shield,
    CheckCircle2,
    ExternalLink,
    RotateCcw,
    Loader2,
    ChevronDown,
    Sparkles,
} from "lucide-react";

// ─── Interactive Map Zones ───
const MOCK_INTERACTIVE_ZONES: SelectedZone[] = [
    { id: "z1", name: "Men's Restroom", type: "restroom", x: 40, y: 40, width: 200, height: 130 },
    { id: "z2", name: "Women's Restroom", type: "restroom", x: 280, y: 40, width: 200, height: 130 },
    { id: "z3", name: "Common Area", type: "common", x: 520, y: 40, width: 240, height: 130 },
    { id: "z4", name: "Office Area A", type: "office", x: 40, y: 210, width: 350, height: 120 },
    { id: "z5", name: "Office Area B", type: "office", x: 430, y: 210, width: 330, height: 120 },
    { id: "z6", name: "Corridor", type: "common", x: 40, y: 370, width: 720, height: 90 },
];

// ─── MAP SELECTION (compact dropdown-style) ───
function MapSelector() {
    const { formData, setSelectedMap } = useJobCreation();
    const [open, setOpen] = useState(!formData.selectedMap);

    return (
        <div className="relative">
            <button
                onClick={() => setOpen(!open)}
                className="flex items-center gap-3 w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 transition-colors text-left"
            >
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shrink-0">
                    <Map className="w-4 h-4 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                    {formData.selectedMap ? (
                        <div>
                            <p className="text-sm font-semibold text-slate-900 truncate">{formData.selectedMap.name}</p>
                            <p className="text-xs text-slate-400">{formData.selectedMap.floorLabel}</p>
                        </div>
                    ) : (
                        <p className="text-sm text-slate-400">Select a map...</p>
                    )}
                </div>
                <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${open ? "rotate-180" : ""}`} />
            </button>

            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0, y: -8, height: 0 }}
                        animate={{ opacity: 1, y: 0, height: "auto" }}
                        exit={{ opacity: 0, y: -8, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="mt-2 overflow-hidden"
                    >
                        <div className="grid grid-cols-2 gap-2">
                            {MOCK_MAPS.map((map) => {
                                const isSelected = formData.selectedMap?.id === map.id;
                                return (
                                    <button
                                        key={map.id}
                                        onClick={() => { setSelectedMap(map); setOpen(false); }}
                                        className={`relative rounded-lg border-2 text-left p-3 transition-all duration-150 ${isSelected
                                            ? "border-blue-500 bg-blue-50 ring-1 ring-blue-200"
                                            : "border-slate-200 bg-white hover:border-blue-300"
                                            }`}
                                    >
                                        <div className="flex items-center gap-2">
                                            <div className={`w-6 h-6 rounded-md flex items-center justify-center ${isSelected ? "bg-blue-500" : "bg-slate-100"}`}>
                                                {isSelected ? <Check className="w-3.5 h-3.5 text-white" /> : <Map className="w-3.5 h-3.5 text-slate-400" />}
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className={`text-xs font-semibold truncate ${isSelected ? "text-blue-700" : "text-slate-700"}`}>{map.name}</p>
                                                <p className="text-[10px] text-slate-400">{map.floorLabel}</p>
                                            </div>
                                        </div>
                                    </button>
                                );
                            })}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

// ─── INTERACTIVE MAP CANVAS ───
type InteractionMode = "select-zone" | "add-waypoint" | "set-start";

function InteractiveMap() {
    const { formData, toggleZone, addWaypoint, setStartPoint } = useJobCreation();
    const [mode, setMode] = useState<InteractionMode>("select-zone");
    const [zoom, setZoom] = useState(1);

    const selectedZoneIds = new Set(formData.selectedZones.map((z) => z.id));
    const waypointCounter = formData.waypoints.length;

    const handleMapClick = (e: React.MouseEvent<SVGSVGElement>) => {
        if (mode !== "add-waypoint" && mode !== "set-start") return;
        const svg = e.currentTarget;
        const rect = svg.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 800;
        const y = ((e.clientY - rect.top) / rect.height) * 500;
        if (mode === "add-waypoint") {
            addWaypoint({ id: `wp-${Date.now()}`, x, y, order: waypointCounter + 1 });
        } else if (mode === "set-start") {
            setStartPoint({ x, y });
        }
    };

    const getZoneFill = (zone: SelectedZone) => {
        const isSelected = selectedZoneIds.has(zone.id);
        if (isSelected) {
            if (zone.type === "restroom") return "#93c5fd";
            if (zone.type === "office") return "#a5b4fc";
            return "#c4b5fd";
        }
        if (zone.type === "restroom") return "#dbeafe";
        if (zone.type === "office") return "#e0e7ff";
        return "#f5f3ff";
    };

    const getZoneStroke = (zone: SelectedZone) => {
        return selectedZoneIds.has(zone.id) ? "#2563eb" : "#cbd5e1";
    };

    const toolbarButtons = [
        { mode: "select-zone" as InteractionMode, icon: <Crosshair className="w-3.5 h-3.5" />, label: "Zone" },
        { mode: "add-waypoint" as InteractionMode, icon: <MapPin className="w-3.5 h-3.5" />, label: "Waypoint" },
        { mode: "set-start" as InteractionMode, icon: <Compass className="w-3.5 h-3.5" />, label: "Start" },
    ];

    return (
        <div className="flex flex-col h-full">
            {/* Toolbar */}
            <div className="flex items-center gap-1.5 mb-2 flex-wrap">
                {toolbarButtons.map((btn) => (
                    <button
                        key={btn.mode}
                        onClick={() => setMode(btn.mode)}
                        className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all ${mode === btn.mode
                            ? "bg-violet-600 text-white shadow-sm"
                            : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
                            }`}
                    >
                        {btn.icon}
                        {btn.label}
                    </button>
                ))}
                <div className="flex-1" />
                <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden">
                    <button onClick={() => setZoom((z) => Math.max(0.5, z - 0.1))} className="p-1.5 hover:bg-slate-50 transition-colors">
                        <ZoomOut className="w-3.5 h-3.5 text-slate-500" />
                    </button>
                    <span className="px-1.5 text-[10px] font-medium text-slate-400">{Math.round(zoom * 100)}%</span>
                    <button onClick={() => setZoom((z) => Math.min(2, z + 0.1))} className="p-1.5 hover:bg-slate-50 transition-colors">
                        <ZoomIn className="w-3.5 h-3.5 text-slate-500" />
                    </button>
                </div>
            </div>

            {/* SVG Map */}
            <div className="flex-1 bg-white rounded-xl border border-slate-200 p-2 overflow-hidden">
                <div style={{ transform: `scale(${zoom})`, transformOrigin: "top left", transition: "transform 0.2s" }} className="h-full">
                    <svg
                        viewBox="0 0 800 500"
                        className="w-full h-full"
                        style={{ cursor: mode !== "select-zone" ? "crosshair" : "default" }}
                        onClick={handleMapClick}
                    >
                        <defs>
                            <pattern id="interactiveGrid" width="40" height="40" patternUnits="userSpaceOnUse">
                                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#f1f5f9" strokeWidth="1" />
                            </pattern>
                        </defs>
                        <rect width="800" height="500" fill="url(#interactiveGrid)" />
                        {MOCK_INTERACTIVE_ZONES.map((zone) => {
                            const isSelected = selectedZoneIds.has(zone.id);
                            return (
                                <g
                                    key={zone.id}
                                    onClick={(e) => {
                                        if (mode === "select-zone") { e.stopPropagation(); toggleZone(zone); }
                                    }}
                                    className={mode === "select-zone" ? "cursor-pointer" : ""}
                                >
                                    <rect
                                        x={zone.x} y={zone.y} width={zone.width} height={zone.height}
                                        rx="8" fill={getZoneFill(zone)} stroke={getZoneStroke(zone)}
                                        strokeWidth={isSelected ? "3" : "1.5"}
                                        className="transition-all duration-200"
                                    />
                                    {isSelected && (
                                        <rect
                                            x={zone.x} y={zone.y} width={zone.width} height={zone.height}
                                            rx="8" fill="none" stroke="#2563eb" strokeWidth="2" strokeDasharray="6 3"
                                            className="animate-pulse"
                                        />
                                    )}
                                    <text
                                        x={zone.x + zone.width / 2} y={zone.y + zone.height / 2}
                                        textAnchor="middle" dominantBaseline="central"
                                        fill={isSelected ? "#1e40af" : "#475569"}
                                        fontSize="12" fontWeight={isSelected ? "700" : "500"}
                                    >
                                        {zone.name}
                                    </text>
                                </g>
                            );
                        })}
                        {/* Path Preview */}
                        {formData.waypoints.length > 1 && (
                            <polyline
                                points={formData.waypoints.map((wp) => `${wp.x},${wp.y}`).join(" ")}
                                fill="none" stroke="#3b82f6" strokeWidth="2" strokeDasharray="8 4" opacity="0.6"
                            />
                        )}
                        {/* Waypoints */}
                        {formData.waypoints.map((wp) => (
                            <g key={wp.id}>
                                <circle cx={wp.x} cy={wp.y} r="12" fill="#3b82f6" stroke="#fff" strokeWidth="2" />
                                <text x={wp.x} y={wp.y} textAnchor="middle" dominantBaseline="central" fill="#fff" fontSize="10" fontWeight="700">
                                    {wp.order}
                                </text>
                            </g>
                        ))}
                        {/* Start Point */}
                        {formData.startPoint && (
                            <g>
                                <circle cx={formData.startPoint.x} cy={formData.startPoint.y} r="14" fill="#10b981" stroke="#fff" strokeWidth="3" />
                                <text x={formData.startPoint.x} y={formData.startPoint.y} textAnchor="middle" dominantBaseline="central" fill="#fff" fontSize="9" fontWeight="700">
                                    START
                                </text>
                            </g>
                        )}
                    </svg>
                </div>
            </div>
        </div>
    );
}

// ─── SIDEBAR PANEL (Zones, Waypoints, Start, Run Now/Schedule Later) ───
function Sidebar({ onAction }: { onAction: (mode: ScheduleMode) => void }) {
    const { formData, toggleZone, removeWaypoint, setStartPoint, clearMapSelections, canSubmit } = useJobCreation();
    const robot = formData.robot;
    const canRunNow = robot ? canScheduleJob(robot) : true;

    return (
        <div className="flex flex-col h-full">
            {/* Scrollable cards area */}
            <div className="flex-1 space-y-3 overflow-y-auto pr-1 custom-scrollbar">
                {/* Selected Zones */}
                <div className="bg-slate-50 rounded-xl border border-slate-200 p-3">
                    <div className="flex items-center justify-between mb-2">
                        <h4 className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                            <Crosshair className="w-3.5 h-3.5 text-violet-500" />
                            Zones ({formData.selectedZones.length})
                        </h4>
                        {formData.selectedZones.length > 0 && (
                            <button onClick={clearMapSelections} className="text-[10px] font-medium text-rose-500 hover:text-rose-600">
                                Clear all
                            </button>
                        )}
                    </div>
                    {formData.selectedZones.length === 0 ? (
                        <p className="text-[11px] text-slate-400 italic py-2">Click zones on the map to select</p>
                    ) : (
                        <div className="space-y-1">
                            {formData.selectedZones.map((z) => (
                                <div key={z.id} className="flex items-center justify-between py-1.5 px-2.5 bg-white rounded-lg border border-slate-100">
                                    <div className="flex items-center gap-2">
                                        <div className="w-2 h-2 rounded-full bg-violet-400" />
                                        <span className="text-xs font-medium text-slate-700">{z.name}</span>
                                    </div>
                                    <button onClick={() => toggleZone(z)} className="text-slate-300 hover:text-rose-500 transition-colors">
                                        <X className="w-3 h-3" />
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Waypoints */}
                <div className="bg-slate-50 rounded-xl border border-slate-200 p-3">
                    <h4 className="text-xs font-semibold text-slate-700 flex items-center gap-1.5 mb-2">
                        <MapPin className="w-3.5 h-3.5 text-blue-500" />
                        Waypoints ({formData.waypoints.length})
                    </h4>
                    {formData.waypoints.length === 0 ? (
                        <p className="text-[11px] text-slate-400 italic py-1">Use waypoint mode & click map</p>
                    ) : (
                        <div className="space-y-1">
                            {formData.waypoints.map((wp) => (
                                <div key={wp.id} className="flex items-center justify-between py-1.5 px-2.5 bg-white rounded-lg border border-slate-100">
                                    <span className="text-xs font-medium text-slate-700">Waypoint #{wp.order}</span>
                                    <button onClick={() => removeWaypoint(wp.id)} className="text-slate-300 hover:text-rose-500 transition-colors">
                                        <X className="w-3 h-3" />
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Start Point */}
                <div className="bg-slate-50 rounded-xl border border-slate-200 p-3">
                    <h4 className="text-xs font-semibold text-slate-700 flex items-center gap-1.5 mb-2">
                        <Navigation className="w-3.5 h-3.5 text-emerald-500" />
                        Start Point
                    </h4>
                    {formData.startPoint ? (
                        <div className="flex items-center justify-between py-1.5 px-2.5 bg-white rounded-lg border border-emerald-100">
                            <span className="text-xs font-medium text-emerald-700">
                                ({Math.round(formData.startPoint.x)}, {Math.round(formData.startPoint.y)})
                            </span>
                            <button onClick={() => setStartPoint(null)} className="text-emerald-300 hover:text-rose-500 transition-colors">
                                <X className="w-3 h-3" />
                            </button>
                        </div>
                    ) : (
                        <p className="text-[11px] text-slate-400 italic py-1">Use start point mode & click map</p>
                    )}
                </div>
            </div>

            {/* Run Now / Schedule Later — pinned at bottom */}
            <div className="pt-3 mt-3 border-t border-slate-200 space-y-2">
                {!canRunNow && robot && (
                    <div className="flex items-center gap-2 p-2 bg-amber-50 rounded-lg border border-amber-200">
                        <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                        <p className="text-[10px] text-amber-700">
                            {robot.status === "offline" ? "Robot offline." : "Low battery."} Schedule for later.
                        </p>
                    </div>
                )}
                <div className="grid grid-cols-2 gap-2">
                    <button
                        onClick={() => canRunNow && canSubmit && onAction("now")}
                        disabled={!canRunNow || !canSubmit}
                        className="flex flex-col items-center gap-1.5 p-3 rounded-xl border-2 font-semibold transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed border-emerald-200 bg-gradient-to-b from-emerald-50 to-emerald-100 text-emerald-700 hover:border-emerald-400 hover:shadow-md hover:shadow-emerald-500/10 cursor-pointer"
                    >
                        <div className="w-9 h-9 rounded-lg bg-emerald-500 text-white flex items-center justify-center shadow-sm">
                            <Zap className="w-4 h-4" />
                        </div>
                        <span className="text-xs">Run Now</span>
                    </button>
                    <button
                        onClick={() => canSubmit && onAction("later")}
                        disabled={!canSubmit}
                        className="flex flex-col items-center gap-1.5 p-3 rounded-xl border-2 font-semibold transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed border-blue-200 bg-gradient-to-b from-blue-50 to-blue-100 text-blue-700 hover:border-blue-400 hover:shadow-md hover:shadow-blue-500/10 cursor-pointer"
                    >
                        <div className="w-9 h-9 rounded-lg bg-blue-500 text-white flex items-center justify-center shadow-sm">
                            <Calendar className="w-4 h-4" />
                        </div>
                        <span className="text-xs">Schedule Later</span>
                    </button>
                </div>
                {!canSubmit && (
                    <p className="text-[10px] text-center text-slate-400">Select a map and at least one zone to continue</p>
                )}
            </div>
        </div>
    );
}

// ─── CONFIRMATION MODAL ───
function ConfirmationModal({
    isOpen,
    onClose,
    actionMode,
}: {
    isOpen: boolean;
    onClose: () => void;
    actionMode: ScheduleMode;
}) {
    const { formData, setSchedule, submitJob, isSubmitting, isSuccess, jobId, resetForm } = useJobCreation();
    const schedule = formData.schedule;

    // Sync the action mode into schedule state when modal opens
    useEffect(() => {
        if (isOpen) {
            setSchedule({ ...schedule, mode: actionMode });
        }
    }, [isOpen, actionMode]);

    const updateField = <K extends keyof typeof schedule>(key: K, value: (typeof schedule)[K]) => {
        setSchedule({ ...schedule, [key]: value });
    };

    const repeatOptions: { label: string; value: RepeatOption }[] = [
        { label: "Once", value: "once" },
        { label: "Daily", value: "daily" },
        { label: "Weekly", value: "weekly" },
        { label: "Monthly", value: "monthly" },
    ];

    const handleConfirm = () => {
        submitJob();
    };

    const handleCreateAnother = () => {
        resetForm();
        onClose();
    };

    // Success state inside modal
    if (isSuccess && jobId) {
        return (
            <Dialog isOpen={isOpen} onClose={onClose} title="Job Created!" maxWidth="sm">
                <div className="flex flex-col items-center py-6 space-y-5">
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 200, damping: 15 }}
                        className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center"
                    >
                        <CheckCircle2 className="w-8 h-8 text-emerald-500" />
                    </motion.div>
                    <div className="text-center space-y-1">
                        <h2 className="text-xl font-bold text-slate-900">Job Created Successfully!</h2>
                        <p className="text-sm text-slate-500">Your cleaning job has been scheduled</p>
                    </div>
                    <div className="bg-slate-50 rounded-xl border border-slate-200 p-4 text-center w-full">
                        <p className="text-[10px] font-medium text-slate-400 uppercase tracking-wider mb-0.5">Job ID</p>
                        <p className="text-xl font-mono font-bold text-emerald-600">{jobId}</p>
                    </div>
                    <div className="flex items-center gap-2 w-full">
                        <Link
                            href="/schedules"
                            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-colors font-semibold text-sm"
                        >
                            <ExternalLink className="w-4 h-4" />
                            View Jobs
                        </Link>
                        <button
                            onClick={handleCreateAnother}
                            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl hover:bg-slate-50 transition-colors font-semibold text-sm"
                        >
                            <RotateCcw className="w-4 h-4" />
                            Create Another
                        </button>
                    </div>
                </div>
            </Dialog>
        );
    }

    // Build summary rows
    const summaryRows = [
        { icon: <Bot className="w-4 h-4 text-blue-500" />, label: "Robot", value: formData.robot ? `${formData.robot.name}` : "—" },
        { icon: <Map className="w-4 h-4 text-indigo-500" />, label: "Map", value: formData.selectedMap?.name || "—" },
        { icon: <Crosshair className="w-4 h-4 text-violet-500" />, label: "Zones", value: formData.selectedZones.map((z) => z.name).join(", ") || "—" },
    ];

    return (
        <Dialog
            isOpen={isOpen}
            onClose={onClose}
            title={actionMode === "now" ? "Confirm & Run Now" : "Schedule Cleaning Job"}
            maxWidth="sm"
            footer={
                <div className="flex items-center justify-end gap-2">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 text-sm font-medium text-slate-600 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleConfirm}
                        disabled={isSubmitting}
                        className={`flex items-center gap-2 px-5 py-2 text-sm font-semibold text-white rounded-xl transition-all shadow-lg disabled:opacity-50 ${actionMode === "now"
                            ? "bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 shadow-emerald-500/25"
                            : "bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-blue-500/25"
                            }`}
                    >
                        {isSubmitting ? (
                            <>
                                <Loader2 className="w-4 h-4 animate-spin" />
                                Creating...
                            </>
                        ) : (
                            <>
                                <Sparkles className="w-4 h-4" />
                                {actionMode === "now" ? "Run Now" : "Schedule Job"}
                            </>
                        )}
                    </button>
                </div>
            }
        >
            <div className="space-y-4">
                {/* Job Summary */}
                <div className="bg-slate-50 rounded-xl border border-slate-200 overflow-hidden">
                    <div className="px-4 py-2.5 bg-gradient-to-r from-slate-100 to-slate-50 border-b border-slate-100">
                        <h3 className="font-semibold text-slate-700 flex items-center gap-2 text-xs uppercase tracking-wider">
                            <Shield className="w-3.5 h-3.5 text-slate-500" />
                            Job Summary
                        </h3>
                    </div>
                    <div className="divide-y divide-slate-100">
                        {summaryRows.map((row) => (
                            <div key={row.label} className="flex items-center gap-3 px-4 py-2.5">
                                {row.icon}
                                <div className="flex-1 min-w-0">
                                    <p className="text-[10px] font-medium text-slate-400 uppercase">{row.label}</p>
                                    <p className="text-sm font-medium text-slate-800 truncate">{row.value}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Schedule config for "later" mode */}
                {actionMode === "later" && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
                        <div className="grid grid-cols-2 gap-3">
                            <div className="space-y-1.5">
                                <label className="text-xs font-medium text-slate-600 flex items-center gap-1.5">
                                    <Calendar className="w-3.5 h-3.5 text-slate-400" /> Date
                                </label>
                                <input
                                    type="date"
                                    value={schedule.date}
                                    onChange={(e) => updateField("date", e.target.value)}
                                    className="w-full h-10 px-3 border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                />
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-xs font-medium text-slate-600 flex items-center gap-1.5">
                                    <Clock className="w-3.5 h-3.5 text-slate-400" /> Time
                                </label>
                                <input
                                    type="time"
                                    value={schedule.time}
                                    onChange={(e) => updateField("time", e.target.value)}
                                    className="w-full h-10 px-3 border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                />
                            </div>
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-xs font-medium text-slate-600 flex items-center gap-1.5">
                                <Repeat className="w-3.5 h-3.5 text-slate-400" /> Repeat
                            </label>
                            <div className="flex gap-1.5 flex-wrap">
                                {repeatOptions.map((option) => (
                                    <button
                                        key={option.value}
                                        onClick={() => updateField("repeat", option.value)}
                                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${schedule.repeat === option.value
                                            ? "bg-blue-500 text-white shadow-sm"
                                            : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                                            }`}
                                    >
                                        {option.label}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                )}

                {/* Enhancement toggles */}
                <div className="space-y-2">
                    <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-200">
                        <div className="flex items-center gap-2.5">
                            <BatteryCharging className="w-4 h-4 text-amber-500" />
                            <div>
                                <p className="text-xs font-medium text-slate-700">Auto Return</p>
                                <p className="text-[10px] text-slate-400">Return to dock on low battery</p>
                            </div>
                        </div>
                        <button
                            onClick={() => updateField("autoReturn", !schedule.autoReturn)}
                            className={`relative w-10 h-5 rounded-full transition-colors duration-200 ${schedule.autoReturn ? "bg-amber-500" : "bg-slate-200"}`}
                        >
                            <span className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow-sm transition-transform duration-200 ${schedule.autoReturn ? "translate-x-5" : "translate-x-0"}`} />
                        </button>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-200">
                        <div className="flex items-center gap-2.5">
                            <Bell className="w-4 h-4 text-blue-500" />
                            <div>
                                <p className="text-xs font-medium text-slate-700">Notifications</p>
                                <p className="text-[10px] text-slate-400">Notify when cleaning is done</p>
                            </div>
                        </div>
                        <button
                            onClick={() => updateField("notifyOnComplete", !schedule.notifyOnComplete)}
                            className={`relative w-10 h-5 rounded-full transition-colors duration-200 ${schedule.notifyOnComplete ? "bg-blue-500" : "bg-slate-200"}`}
                        >
                            <span className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow-sm transition-transform duration-200 ${schedule.notifyOnComplete ? "translate-x-5" : "translate-x-0"}`} />
                        </button>
                    </div>
                </div>
            </div>
        </Dialog>
    );
}

// ─── Main Page Content ───
function JobCreationContent() {
    const { formData } = useJobCreation();
    const router = useRouter();
    const [modalOpen, setModalOpen] = useState(false);
    const [actionMode, setActionMode] = useState<ScheduleMode>("now");

    const handleAction = (mode: ScheduleMode) => {
        setActionMode(mode);
        setModalOpen(true);
    };

    return (
        <div className="h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 flex flex-col overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200/80 bg-white/80 backdrop-blur-sm shrink-0">
                <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center shadow-md shadow-blue-500/20">
                        <Bot className="w-5 h-5 text-white" />
                    </div>
                    <div>
                        <h1 className="text-lg font-bold text-slate-900">Create Cleaning Job</h1>
                        {formData.robot && (
                            <p className="text-xs text-slate-400">
                                Robot: <span className="font-semibold text-blue-600">{formData.robot.name}</span>
                            </p>
                        )}
                    </div>
                </div>
                <button
                    onClick={() => router.push("/schedules")}
                    className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-500 hover:text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Back
                </button>
            </div>

            {/* Two-Panel Content */}
            <div className="flex-1 flex gap-0 overflow-hidden">
                {/* Left Panel — Map */}
                <div className="flex-1 flex flex-col p-3 min-w-0">
                    {/* Map Selector */}
                    <div className="mb-2">
                        <MapSelector />
                    </div>

                    {/* Interactive Map */}
                    {formData.selectedMap ? (
                        <div className="flex-1">
                            <InteractiveMap />
                        </div>
                    ) : (
                        <div className="flex-1 flex items-center justify-center">
                            <div className="text-center space-y-3">
                                <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center mx-auto">
                                    <Map className="w-8 h-8 text-slate-300" />
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-slate-500">No map selected</p>
                                    <p className="text-xs text-slate-400">Choose a map above to start</p>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Right Panel — Sidebar */}
                <div className="w-72 border-l border-slate-200/80 bg-white/60 backdrop-blur-sm p-3 flex flex-col shrink-0">
                    <Sidebar onAction={handleAction} />
                </div>
            </div>

            {/* Confirmation Modal */}
            <ConfirmationModal
                isOpen={modalOpen}
                onClose={() => setModalOpen(false)}
                actionMode={actionMode}
            />
        </div>
    );
}

// ─── Entrypoint ───
function CreateJobPageInner() {
    const searchParams = useSearchParams();
    const robotId = searchParams.get("robotId");
    const initialRobot = robotId ? MOCK_ROBOTS.find((r) => r.id === robotId) || null : null;

    return (
        <JobCreationProvider initialRobot={initialRobot}>
            <JobCreationContent />
        </JobCreationProvider>
    );
}

export default function CreateJobPage() {
    return (
        <Suspense
            fallback={
                <div className="h-screen flex items-center justify-center">
                    <div className="animate-spin w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full" />
                </div>
            }
        >
            <CreateJobPageInner />
        </Suspense>
    );
}
