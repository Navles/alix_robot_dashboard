"use client";

import React, { useState, useEffect } from "react";
import { ArrowLeft, Building2, Layers } from "lucide-react";
import { Robot } from "../../robots/robotUtils";
import { FloorMapCanvas, FloorArea } from "./FloorMapCanvas";
import { Select } from "@/components/common/Select";
import { locationService, Location } from "@/lib/api/services/locationService";

import { Schedule } from "../types";

interface FloorMapViewProps {
    selectedRobot: Robot;
    onBack: () => void;
    onAreaSelect: (area: FloorArea, robot: Robot) => void;
    editingSchedule?: Schedule;
}

export function FloorMapView({ selectedRobot, onBack, onAreaSelect, editingSchedule }: FloorMapViewProps) {
    const [locations, setLocations] = useState<Location[]>([]);
    const [selectedLocationCode, setSelectedLocationCode] = useState<string>("");
    const [selectedFloorNo, setSelectedFloorNo] = useState<string>("1");
    const [locationDetails, setLocationDetails] = useState<any>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);

    // Fetch locations on mount
    useEffect(() => {
        const fetchLocations = async () => {
            try {
                const response = await locationService.getLocations({
                    pageNo: 0,
                    pageSize: 100,
                    sortBy: "locationName",
                });
                if (response && response.data) {
                    setLocations(response.data);
                    if (response.data.length > 0) {
                        setSelectedLocationCode(response.data[0].locationCode);
                    }
                }
            } catch (error) {
                console.error("Failed to fetch locations:", error);
            }
        };
        fetchLocations();
    }, []);

    // When editing, pre-select location and floor
    useEffect(() => {
        if (editingSchedule && editingSchedule.locationCode && locations.length > 0) {
            setSelectedLocationCode(editingSchedule.locationCode);
            if (editingSchedule.floorNo) {
                setSelectedFloorNo(editingSchedule.floorNo);
            }
        }
    }, [editingSchedule, locations]);

    // Fetch location details when location changes
    useEffect(() => {
        if (!selectedLocationCode) return;

        const fetchLocationDetails = async () => {
            setIsLoading(true);
            try {
                const details = await locationService.getLocationByCode(selectedLocationCode);
                setLocationDetails(details);
            } catch (error) {
                console.error("Failed to fetch location details:", error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchLocationDetails();
    }, [selectedLocationCode]);

    // Generate floor areas from location details
    const generateFloorAreas = (): FloorArea[] => {
        if (!locationDetails?.buildingDetailsDTO?.washroomsDto) {
            // Return mock areas if no real data
            return [
                { id: "r1", name: "Men's Restroom", type: "restroom", x: 50, y: 50, width: 200, height: 150, washroomCode: "WR-M-01" },
                { id: "r2", name: "Women's Restroom", type: "restroom", x: 300, y: 50, width: 200, height: 150, washroomCode: "WR-W-01" },
                { id: "r3", name: "Accessible Restroom", type: "restroom", x: 550, y: 50, width: 200, height: 150, washroomCode: "WR-A-01" },
                { id: "o1", name: "Office Area A", type: "office", x: 50, y: 250, width: 300, height: 150 },
                { id: "o2", name: "Office Area B", type: "office", x: 400, y: 250, width: 300, height: 150 },
                { id: "c1", name: "Common Area", type: "common", x: 50, y: 450, width: 650, height: 100 },
            ];
        }

        // Filter washrooms for selected floor
        const washrooms = locationDetails.buildingDetailsDTO.washroomsDto
            .filter((w: any) => w.floorNo === selectedFloorNo);

        // Generate areas from real data
        const areas: FloorArea[] = washrooms.map((washroom: any, index: number) => {
            const col = index % 3;
            const row = Math.floor(index / 3);
            return {
                id: washroom.washroomCode,
                name: `${washroom.typeCode} Washroom`,
                type: "restroom" as const,
                x: 50 + col * 250,
                y: 50 + row * 200,
                width: 200,
                height: 150,
                washroomCode: washroom.washroomCode,
            };
        });

        return areas;
    };

    const floorAreas = generateFloorAreas();
    const selectedLocation = locations.find((loc) => loc.locationCode === selectedLocationCode);
    const floors = locationDetails?.locationsDto?.noOfFloors
        ? Array.from({ length: locationDetails.locationsDto.noOfFloors }, (_, i) => (i + 1).toString())
        : ["1", "2", "3"];

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            {/* Header with Back Button */}
            <div className="flex items-center gap-4">
                <button
                    onClick={onBack}
                    className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
                >
                    <ArrowLeft className="w-4 h-4" />
                    Back to Robots
                </button>
            </div>

            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-sm text-slate-600">
                <span className="font-medium text-slate-400">Create Schedule</span>
                <span className="text-slate-300">/</span>
                <span className="font-semibold text-blue-600">{selectedRobot.name}</span>
                <span className="text-slate-300">/</span>
                <span className="font-medium text-slate-700">Select Location</span>
            </div>

            {/* Robot Info Card */}
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-200 p-4">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center">
                        <span className="text-white font-bold text-sm">{selectedRobot.id}</span>
                    </div>
                    <div>
                        <p className="text-sm text-slate-600">Scheduling for:</p>
                        <p className="font-semibold text-slate-900">{selectedRobot.name}</p>
                    </div>
                </div>
            </div>

            {/* Location and Floor Selectors */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-2">
                        <Building2 className="w-4 h-4" />
                        Location
                    </label>
                    <Select
                        value={selectedLocationCode}
                        onChange={(e) => {
                            setSelectedLocationCode(e.target.value);
                            setSelectedFloorNo("1");
                        }}
                        options={[
                            { label: "Select Location", value: "" },
                            ...locations.map((loc) => ({
                                label: loc.locationName,
                                value: loc.locationCode,
                            })),
                        ]}
                        className="h-12 rounded-xl"
                    />
                </div>

                <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-2">
                        <Layers className="w-4 h-4" />
                        Floor
                    </label>
                    <Select
                        value={selectedFloorNo}
                        onChange={(e) => setSelectedFloorNo(e.target.value)}
                        options={floors.map((f) => ({ label: `Floor ${f}`, value: f }))}
                        className="h-12 rounded-xl"
                        disabled={!selectedLocationCode}
                    />
                </div>
            </div>

            {/* Floor Map */}
            <div className="space-y-3">
                <h3 className="text-lg font-semibold text-slate-900">
                    {selectedLocation?.locationName || "Floor Plan"} - Floor {selectedFloorNo}
                </h3>
                {isLoading ? (
                    <div className="bg-slate-50 rounded-xl border border-slate-200 p-20 text-center">
                        <div className="inline-block w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                        <p className="mt-4 text-sm text-slate-500">Loading floor plan...</p>
                    </div>
                ) : (
                    <FloorMapCanvas
                        areas={floorAreas}
                        onAreaClick={(area) => onAreaSelect(area, selectedRobot)}
                        highlightedAreaCode={editingSchedule?.washroomCode}
                    />
                )}
            </div>
        </div>
    );
}
