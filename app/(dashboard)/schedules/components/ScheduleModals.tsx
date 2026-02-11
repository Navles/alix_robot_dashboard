"use client";

import React, { useState, useEffect } from "react";
import Dialog from "@/components/common/Dialog";
import { Input } from "@/components/common/Input";
import { Select } from "@/components/common/Select";
import { Bot, Building, MapPin, Calendar as CalendarIcon } from "lucide-react";
import { useSchedule } from "../ScheduleContext";
import { ScheduleFrequency, ScheduleStatus } from "../types";
import { locationService, Location } from "@/lib/api/services/locationService";
import { MOCK_ROBOTS } from "../../robots/robotUtils";

export function ScheduleModals() {
    const {
        isAddModalOpen,
        setIsAddModalOpen,
        editingSchedule,
        setEditingSchedule,
        prefilledScheduleData,
        setPrefilledScheduleData,
        createSchedule,
        updateSchedule,
        isLoading
    } = useSchedule();

    const [locations, setLocations] = useState<Location[]>([]);
    const [selectedLocationDetails, setSelectedLocationDetails] = useState<any>(null);
    const [washrooms, setWashrooms] = useState<any[]>([]);
    const [formData, setFormData] = useState({
        heading: "",
        date: "",
        startDate: "",
        endDate: "",
        time: "08:00",
        frequency: "once" as ScheduleFrequency,
        selectedDays: [] as string[],
        cleaningType: "Regular",
        location: "",
        locationCode: "",
        floor: "",
        floorNo: "",
        restroom: "",
        washroomCode: "",
        status: "active" as ScheduleStatus,
        robotId: "",
        robotName: "",
    });

    const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

    const toggleDay = (day: string) => {
        setFormData(prev => ({
            ...prev,
            selectedDays: prev.selectedDays.includes(day)
                ? prev.selectedDays.filter(d => d !== day)
                : [...prev.selectedDays, day]
        }));
    };

    // Fetch locations on mount
    useEffect(() => {
        const fetchLocations = async () => {
            try {
                const response = await locationService.getLocations({
                    pageNo: 0,
                    pageSize: 100,
                    sortBy: "locationName"
                });
                if (response && response.data) {
                    setLocations(response.data);
                }
            } catch (error) {
                console.error("Error fetching locations:", error);
            }
        };
        fetchLocations();
    }, []);

    // Update form data when editing or when prefilled data is provided
    useEffect(() => {
        if (editingSchedule) {
            setFormData({
                heading: editingSchedule.heading,
                date: editingSchedule.date || "",
                startDate: editingSchedule.startDate || "",
                endDate: editingSchedule.endDate || "",
                time: editingSchedule.time,
                frequency: editingSchedule.frequency,
                selectedDays: editingSchedule.selectedDays || [],
                cleaningType: editingSchedule.cleaningType,
                location: editingSchedule.location,
                locationCode: editingSchedule.locationCode || "",
                floor: editingSchedule.floor,
                floorNo: editingSchedule.floorNo || "",
                restroom: editingSchedule.restroom,
                washroomCode: editingSchedule.washroomCode || "",
                status: editingSchedule.status,
                robotId: editingSchedule.robotId || "",
                robotName: editingSchedule.robotName || "",
            });
            if (editingSchedule.locationCode) {
                handleLocationChange(editingSchedule.locationCode);
            }
        } else if (prefilledScheduleData) {
            // Use prefilled data from map flow
            setFormData({
                heading: "",
                date: "",
                startDate: "",
                endDate: "",
                time: "08:00",
                frequency: "once",
                selectedDays: [],
                cleaningType: "Regular",
                location: prefilledScheduleData.location || "",
                locationCode: prefilledScheduleData.locationCode || "",
                floor: prefilledScheduleData.floor || "",
                floorNo: prefilledScheduleData.floorNo || "",
                restroom: prefilledScheduleData.restroom || "",
                washroomCode: prefilledScheduleData.washroomCode || "",
                status: "active",
                robotId: prefilledScheduleData.robotId || "",
                robotName: prefilledScheduleData.robotName || "",
            });
            if (prefilledScheduleData.locationCode) {
                handleLocationChange(prefilledScheduleData.locationCode);
            }
        } else {
            setFormData({
                heading: "",
                date: "",
                startDate: "",
                endDate: "",
                time: "08:00",
                frequency: "once",
                selectedDays: [],
                cleaningType: "Regular",
                location: "",
                locationCode: "",
                floor: "",
                floorNo: "",
                restroom: "",
                washroomCode: "",
                status: "active",
                robotId: "",
                robotName: "",
            });
            setSelectedLocationDetails(null);
        }
    }, [editingSchedule, prefilledScheduleData]);

    const handleLocationChange = async (locCode: string) => {
        const loc = locations.find(l => l.locationCode === locCode);
        if (loc) {
            setFormData(prev => ({
                ...prev,
                location: loc.locationName,
                locationCode: locCode,
                floor: "",
                floorNo: "",
                restroom: "",
                washroomCode: ""
            }));

            try {
                const details = await locationService.getLocationByCode(locCode);
                setSelectedLocationDetails(details);
            } catch (error) {
                console.error("Error fetching location details:", error);
            }
        }
    };

    const handleFloorChange = (floorNo: string) => {
        if (!selectedLocationDetails) return;

        const selectedFloor = selectedLocationDetails.building?.floors?.find(
            (f: any) => f.floorNo === floorNo
        );

        setFormData(prev => ({
            ...prev,
            floor: selectedFloor ? `Floor ${selectedFloor.floorNo}` : "",
            floorNo: floorNo,
            restroom: "",
            washroomCode: ""
        }));

        if (selectedFloor) {
            setWashrooms(selectedFloor.washrooms || []);
        } else {
            setWashrooms([]);
        }
    };

    const handleRestroomChange = (washroomCode: string) => {
        const selectedWashroom = washrooms.find((w: any) => w.washroomCode === washroomCode);
        if (selectedWashroom) {
            setFormData(prev => ({
                ...prev,
                restroom: `${selectedWashroom.typeCode} Washroom`,
                washroomCode: washroomCode
            }));
        }
    };

    const handleSubmit = async () => {
        const scheduleData = {
            ...formData,
            customTimes: [],
        };

        if (editingSchedule) {
            await updateSchedule(editingSchedule.id, scheduleData);
            setEditingSchedule(null);
        } else {
            await createSchedule(scheduleData);
            setIsAddModalOpen(false);
        }

        setPrefilledScheduleData(null);
    };

    return (
        <>
            <Dialog
                isOpen={isAddModalOpen || !!editingSchedule}
                onClose={() => {
                    setIsAddModalOpen(false);
                    setEditingSchedule(null);
                    setPrefilledScheduleData(null);
                }}
                title={editingSchedule ? "Edit Schedule" : "Create New Schedule"}
                maxWidth="2xl"
                footer={
                    <div className="flex items-center justify-end gap-3">
                        <button
                            onClick={() => {
                                setIsAddModalOpen(false);
                                setEditingSchedule(null);
                                setPrefilledScheduleData(null);
                            }}
                            className="px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={handleSubmit}
                            disabled={isLoading}
                            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors disabled:opacity-50"
                        >
                            {isLoading ? "Saving..." : editingSchedule ? "Update Schedule" : "Create Schedule"}
                        </button>
                    </div>
                }
            >
                <div className="space-y-6 py-2">
                    {/* Pre-filled Data Display */}
                    {prefilledScheduleData && (
                        <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                            <p className="text-xs font-medium text-blue-700 mb-2">Auto-Selected From Map</p>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                {formData.robotName && (
                                    <div className="space-y-1">
                                        <p className="text-xs text-slate-500">Robot</p>
                                        <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-md border border-blue-100">
                                            <Bot className="w-3 h-3 text-blue-600" />
                                            <span className="text-sm font-medium text-slate-800">{formData.robotName}</span>
                                        </div>
                                    </div>
                                )}
                                {formData.location && (
                                    <div className="space-y-1">
                                        <p className="text-xs text-slate-500">Location</p>
                                        <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-md border border-blue-100">
                                            <Building className="w-3 h-3 text-blue-600" />
                                            <span className="text-sm font-medium text-slate-800">{formData.location}</span>
                                        </div>
                                    </div>
                                )}
                                {formData.floor && (
                                    <div className="space-y-1">
                                        <p className="text-xs text-slate-500">Floor</p>
                                        <div className="bg-white px-3 py-2 rounded-md border border-blue-100">
                                            <span className="text-sm font-medium text-slate-800">{formData.floor}</span>
                                        </div>
                                    </div>
                                )}
                                {formData.restroom && (
                                    <div className="space-y-1">
                                        <p className="text-xs text-slate-500">Area</p>
                                        <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-md border border-blue-100">
                                            <MapPin className="w-3 h-3 text-green-600" />
                                            <span className="text-sm font-medium text-slate-800">{formData.restroom}</span>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {/* Basic Info */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1">
                            <label className="text-sm font-medium text-slate-700">Schedule Name</label>
                            <Input
                                value={formData.heading}
                                onChange={(e) => setFormData({ ...formData, heading: e.target.value })}
                                placeholder="e.g. Daily Morning Clean"
                            />
                        </div>
                        <div className="space-y-1">
                            <label className="text-sm font-medium text-slate-700">Execution Time</label>
                            <Input
                                type="time"
                                value={formData.time}
                                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                            />
                        </div>
                    </div>

                    {/* Frequency */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700">Repeat Pattern</label>
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
                            {[
                                { label: "Once", value: "once" },
                                { label: "Daily", value: "daily" },
                                { label: "Weekdays", value: "weekdays" },
                                { label: "Weekends", value: "weekends" },
                                { label: "Custom", value: "custom" },
                            ].map((option) => (
                                <button
                                    key={option.value}
                                    onClick={() => setFormData({ ...formData, frequency: option.value as any })}
                                    className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${formData.frequency === option.value
                                        ? "bg-blue-600 text-white"
                                        : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                                        }`}
                                >
                                    {option.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Custom Days */}
                    {formData.frequency === "custom" && (
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700">Select Days</label>
                            <div className="flex gap-2 flex-wrap">
                                {DAYS.map(day => (
                                    <button
                                        key={day}
                                        onClick={() => toggleDay(day)}
                                        className={`w-12 h-12 rounded-full text-sm font-medium transition-colors ${formData.selectedDays.includes(day)
                                            ? "bg-blue-600 text-white"
                                            : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                                            }`}
                                    >
                                        {day}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Date Range */}
                    {formData.frequency !== "once" && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-1">
                                <label className="text-sm font-medium text-slate-700">Start Date</label>
                                <Input
                                    type="date"
                                    value={formData.startDate}
                                    onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                                />
                            </div>
                            <div className="space-y-1">
                                <label className="text-sm font-medium text-slate-700">End Date (Optional)</label>
                                <Input
                                    type="date"
                                    value={formData.endDate}
                                    onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                                />
                            </div>
                        </div>
                    )}

                    {formData.frequency === "once" && (
                        <div className="space-y-1">
                            <label className="text-sm font-medium text-slate-700">Date</label>
                            <Input
                                type="date"
                                value={formData.date}
                                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                            />
                        </div>
                    )}

                    {/* Cleaning Type */}
                    <div className="space-y-1">
                        <label className="text-sm font-medium text-slate-700">Cleaning Type</label>
                        <Select
                            value={formData.cleaningType}
                            onChange={(e) => setFormData({ ...formData, cleaningType: e.target.value })}
                            options={[
                                { label: "Regular Cleaning", value: "Regular" },
                                { label: "Deep Cleaning", value: "Deep Clean" },
                                { label: "Disinfection", value: "Disinfection" },
                                { label: "Window Cleaning", value: "Windows" },
                                { label: "Floor Polishing", value: "Polishing" },
                            ]}
                        />
                    </div>

                    {/* Robot Selection - Only if not pre-filled */}
                    {!prefilledScheduleData?.robotId && (
                        <div className="space-y-1">
                            <label className="text-sm font-medium text-slate-700">Assigned Robot</label>
                            <Select
                                value={formData.robotId}
                                onChange={(e) => {
                                    const robot = MOCK_ROBOTS.find(r => r.id === e.target.value);
                                    setFormData({ ...formData, robotId: e.target.value, robotName: robot?.name || "" });
                                }}
                                options={[
                                    { label: "Select Robot", value: "" },
                                    ...MOCK_ROBOTS.map(robot => ({ label: robot.name, value: robot.id }))
                                ]}
                            />
                        </div>
                    )}

                    {/* Location Selection - Only if not pre-filled */}
                    {!prefilledScheduleData?.locationCode && (
                        <>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div className="space-y-1">
                                    <label className="text-sm font-medium text-slate-700">Location</label>
                                    <Select
                                        value={formData.locationCode}
                                        onChange={(e) => handleLocationChange(e.target.value)}
                                        options={[
                                            { label: "Select Location", value: "" },
                                            ...locations.map(loc => ({ label: loc.locationName, value: loc.locationCode }))
                                        ]}
                                    />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-sm font-medium text-slate-700">Floor</label>
                                    <Select
                                        value={formData.floorNo}
                                        onChange={(e) => handleFloorChange(e.target.value)}
                                        disabled={!formData.locationCode || !selectedLocationDetails}
                                        options={[
                                            { label: "Select Floor", value: "" },
                                            ...(selectedLocationDetails?.building?.floors || []).map((floor: any) => ({
                                                label: `Floor ${floor.floorNo}`,
                                                value: floor.floorNo
                                            }))
                                        ]}
                                    />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-sm font-medium text-slate-700">Restroom</label>
                                    <Select
                                        value={formData.washroomCode}
                                        onChange={(e) => handleRestroomChange(e.target.value)}
                                        disabled={!formData.floorNo}
                                        options={[
                                            { label: "Select Restroom", value: "" },
                                            ...washrooms.map((w: any) => ({ label: `${w.typeCode} Washroom (${w.washroomCode})`, value: w.washroomCode }))
                                        ]}
                                    />
                                </div>
                            </div>
                        </>
                    )}
                </div>
            </Dialog>
        </>
    );
}
