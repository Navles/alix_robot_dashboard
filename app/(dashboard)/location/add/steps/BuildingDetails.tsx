"use client";

import React, { useState, useEffect } from "react";
import { useLocation } from "../LocationContext";
import { Input } from "@/components/common/Input";
import { Plus, Trash2, ChevronDown, ChevronUp, Layers, Settings2, ArrowRight, ArrowLeft, MapPin, User, Users, Accessibility, Baby, Droplets, Zap, Bath, Waves, ShowerHead, Building2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Washroom, LocationPayload, WashroomDto, WashroomAssetDto } from "../types";
import { Select } from "@/components/common/Select";
import { useRouter, useSearchParams } from "next/navigation";
import { locationService } from "@/lib/api/services/locationService";

const FemaleIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <circle cx="12" cy="4" r="3" />
    <path d="M9 17L7 7h10l-2 10H9z" />
    <path d="M10 17v4" />
    <path d="M14 17v4" />
  </svg>
);

const Tooltip = ({ children, text }: { children: React.ReactNode; text: string }) => {
  const [show, setShow] = useState(false);
  return (
    <div
      className="relative flex flex-col items-center group isolate"
      onMouseEnter={() => setShow(true)}
      onMouseLeave={() => setShow(false)}
    >
      {children}
      {show && (
        <div className="absolute bottom-full mb-3 flex flex-col items-center z-[9999] pointer-events-none">
          <div className="relative z-50 p-2 text-[10px] font-black leading-none text-white whitespace-no-wrap bg-slate-900 shadow-2xl rounded-lg animate-in fade-in zoom-in-95 duration-150 uppercase tracking-widest border border-white/10">
            {text}
          </div>
          <div className="w-2.5 h-2.5 -mt-1.5 rotate-45 bg-slate-900 border-r border-b border-white/10" />
        </div>
      )}
    </div>
  );
};

const WASHROOM_TYPE_ICONS: Record<Washroom["type"], any> = {
  Male: User,
  Female: FemaleIcon,
  Unisex: Users,
  Disabled: Accessibility,
};

export default function BuildingDetails() {
  const { formData, updateFormData, nextStep, prevStep, setIsLoading, isLoading, locationCode } = useLocation();
  const searchParams = useSearchParams();
  const isEditMode = !!searchParams.get("id");
  const [numFloors, setNumFloors] = useState<string>("0");

  useEffect(() => {
    if (formData.floors.length > 0 && numFloors === "0") {
      setNumFloors(formData.floors.length.toString());
    }
  }, [formData.floors.length]);

  const [expandedFloor, setExpandedFloor] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    const n = parseInt(numFloors);
    if (!isNaN(n) && n >= 0) {
      const currentFloors = [...formData.floors];
      if (n > currentFloors.length) {
        for (let i = currentFloors.length; i < n; i++) {
          currentFloors.push({
            id: crypto.randomUUID(),
            floorNumber: i + 1,
            washrooms: [],
          });
        }
      } else if (n < currentFloors.length) {
        currentFloors.splice(n);
      }
      updateFormData({ floors: currentFloors });
    }
  }, [numFloors]);

  const addWashroom = (floorId: string) => {
    const updatedFloors = formData.floors.map((f) => {
      if (f.id === floorId) {
        return {
          ...f,
          washrooms: [
            ...f.washrooms,
            { id: crypto.randomUUID(), type: "Male", fixtures: [] } as Washroom,
          ],
        };
      }
      return f;
    });
    updateFormData({ floors: updatedFloors });
  };

  const removeWashroom = (floorId: string, washroomId: string) => {
    const updatedFloors = formData.floors.map((f) => {
      if (f.id === floorId) {
        return {
          ...f,
          washrooms: f.washrooms.filter((w) => w.id !== washroomId),
        };
      }
      return f;
    });
    updateFormData({ floors: updatedFloors });
  };

  const updateWashroomType = (floorId: string, washroomId: string, type: Washroom["type"]) => {
    const updatedFloors = formData.floors.map((f) => {
      if (f.id === floorId) {
        return {
          ...f,
          washrooms: f.washrooms.map((w) => (w.id === washroomId ? { ...w, type } : w)),
        };
      }
      return f;
    });
    updateFormData({ floors: updatedFloors });
  };

  const addFixture = (floorId: string, washroomId: string, type: string, count: number) => {
    const updatedFloors = formData.floors.map((f) => {
      if (f.id === floorId) {
        return {
          ...f,
          washrooms: f.washrooms.map((w) => {
            if (w.id === washroomId) {
              return {
                ...w,
                fixtures: [...w.fixtures, { id: crypto.randomUUID(), type, count }],
              };
            }
            return w;
          }),
        };
      }
      return f;
    });
    updateFormData({ floors: updatedFloors });
  };

  const removeFixture = (floorId: string, washroomId: string, fixtureId: string) => {
    const updatedFloors = formData.floors.map((f) => {
      if (f.id === floorId) {
        return {
          ...f,
          washrooms: f.washrooms.map((w) => {
            if (w.id === washroomId) {
              return {
                ...w,
                fixtures: w.fixtures.filter((fix) => fix.id !== fixtureId),
              };
            }
            return w;
          }),
        };
      }
      return f;
    });
    updateFormData({ floors: updatedFloors });
  };

  const handleNext = async () => {
    setIsLoading(true);
    try {
      // Map formData to LocationPayload
      const washroomsDto: WashroomDto[] = [];

      formData.floors.forEach((floor) => {
        floor.washrooms.forEach((washroom) => {
          const washroomAssetsDto: WashroomAssetDto[] = [];

          washroom.fixtures.forEach((fixture) => {
            // Add entries based on count
            const count = fixture.count || 0;
            for (let i = 0; i < count; i++) {
              washroomAssetsDto.push({
                washroomCode: washroom.id,
                assetTypeCode: fixture.type,
                status: "ACTIVE",
              });
            }
          });

          washroomsDto.push({
            typeCode: washroom.type.toUpperCase(),
            locationCode: locationCode,
            washroomCode: washroom.id,
            floorNo: floor.floorNumber.toString(),
            status: "ACTIVE",
            washroomAssetsDto: washroomAssetsDto,
          });
        });
      });

      const payload: LocationPayload = {
        location: {
          noOfFloors: formData.floors.length,
          hasElevator: formData.hasElevator,
        },
        washroomsDto: washroomsDto,
      };

      console.log("Saving Building Details Payload:", payload);
      if (isEditMode || locationCode) {
        const response = await locationService.updateBuilding(locationCode, payload);
        console.log("Building details updated successfully:", response);
      } else {
        const response = await locationService.createBuilding(locationCode, payload);
        console.log("Building details created successfully:", response);
      }

      nextStep();
    } catch (error) {
      console.error("Failed to save building details:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const totalWashrooms = formData.floors.reduce((acc, f) => acc + f.washrooms.length, 0);

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Quick Setup Header - Now more compact */}
      <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl p-6 text-white shadow-xl shadow-blue-500/10 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <h2 className="text-xl font-bold tracking-tight">Setup Building Details</h2>
            <p className="text-blue-100 text-xs font-medium max-w-xs">Configure your building's floors and washroom facilities.</p>
          </div>
          <div className="flex gap-3">
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-3 text-center min-w-[90px]">
              <span className="block text-xl font-black">{formData.floors.length}</span>
              <span className="text-[10px] uppercase tracking-widest font-bold opacity-70">Floors</span>
            </div>
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-3 text-center min-w-[90px]">
              <span className="block text-xl font-black">{totalWashrooms}</span>
              <span className="text-[10px] uppercase tracking-widest font-bold opacity-70">Washrooms</span>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="max-w-xs space-y-2">
          <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Total Floors</label>
          <div className="group relative">
            <Input
              type="number"
              min="0"
              icon={<Layers className="w-4 h-4 text-blue-500 translate-y-[1px]" />}
              value={numFloors}
              onChange={(e) => setNumFloors(e.target.value)}
              placeholder="0"
              className="font-bold bg-white border-slate-100 hover:border-blue-200 focus:border-blue-500 transition-all rounded-xl h-12 pl-12"
            />
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-2 ml-1">
            <Settings2 className="w-4 h-4 text-blue-600" />
            <span className="text-[10px] font-black text-slate-800 uppercase tracking-[0.15em]">Visual Floor Editor</span>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {formData.floors.map((floor) => (
              <div
                key={floor.id}
                className={cn(
                  "group transition-all duration-300 rounded-2xl overflow-hidden border",
                  expandedFloor === floor.id
                    ? "bg-white border-blue-500 shadow-lg shadow-blue-500/5"
                    : "bg-slate-50 border-slate-100 hover:border-blue-200 hover:bg-white"
                )}
              >
                <button
                  onClick={() => setExpandedFloor(expandedFloor === floor.id ? null : floor.id)}
                  className="w-full flex items-center justify-between px-6 py-5 text-left"
                >
                  <div className="flex items-center gap-4">
                    <div className={cn(
                      "w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300",
                      expandedFloor === floor.id ? "bg-blue-600 text-white" : "bg-white text-blue-600 shadow-sm"
                    )}>
                      <Layers className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-slate-900 tracking-tight">Floor {floor.floorNumber}</h3>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{floor.washrooms.length} FACILITIES</p>
                    </div>
                  </div>
                  <div className={cn(
                    "w-8 h-8 rounded-full flex items-center justify-center transition-all",
                    expandedFloor === floor.id ? "bg-blue-50 text-blue-600 rotate-180" : "bg-slate-200 text-slate-400"
                  )}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {expandedFloor === floor.id && (
                  <div className="px-6 pb-6 space-y-4 animate-in fade-in zoom-in-95 duration-200">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {floor.washrooms.map((washroom) => (
                        <WashroomCard
                          key={washroom.id}
                          washroom={washroom}
                          onUpdateType={(type: Washroom["type"]) => updateWashroomType(floor.id, washroom.id, type)}
                          onRemove={() => removeWashroom(floor.id, washroom.id)}
                          onAddFixture={(type: string, count: number) => addFixture(floor.id, washroom.id, type, count)}
                          onRemoveFixture={(fixtureId: string) => removeFixture(floor.id, washroom.id, fixtureId)}
                        />
                      ))}

                      <button
                        onClick={() => addWashroom(floor.id)}
                        className="group flex flex-col items-center justify-center gap-3 h-[140px] border-2 border-dashed border-slate-200 rounded-2xl hover:border-blue-400 hover:bg-blue-50/20 transition-all"
                      >
                        <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-md group-hover:bg-blue-600 transition-all">
                          <Plus className="w-5 h-5 text-slate-400 group-hover:text-white" />
                        </div>
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest group-hover:text-blue-600">Add Washroom</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Elevator Toggle Section - Now more compact */}
        <div className="p-6 rounded-2xl bg-white border border-slate-100 flex items-center justify-between shadow-sm group hover:border-blue-200 transition-all">
          <div className="space-y-1">
            <h3 className="text-base font-bold text-slate-900 tracking-tight">Elevator Access</h3>
            <p className="text-slate-400 font-bold text-[10px] uppercase tracking-wider">Automated elevator integration</p>
          </div>
          <button
            onClick={() => updateFormData({ hasElevator: !formData.hasElevator })}
            className={cn(
              "w-14 h-7 rounded-full p-1 transition-all duration-300 relative",
              formData.hasElevator ? "bg-blue-600" : "bg-slate-200"
            )}
          >
            <div className={cn(
              "w-5 h-5 bg-white rounded-full transition-all duration-300 flex items-center justify-center shadow-md",
              formData.hasElevator ? "translate-x-7" : "translate-x-0"
            )}>
              <Zap className={cn("w-3 h-3 transition-colors", formData.hasElevator ? "text-blue-600" : "text-slate-300")} />
            </div>
          </button>
        </div>
      </div>

      <div className="flex flex-col-reverse md:flex-row justify-between items-center gap-4 pt-6 border-t border-slate-100">
        <button
          onClick={prevStep}
          className="text-slate-400 font-bold hover:text-slate-600 transition-colors uppercase tracking-widest text-xs flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>
        <div className="flex items-center gap-3 w-full md:w-auto">
          <button
            onClick={handleNext}
            disabled={isLoading}
            className="w-full md:w-auto flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-bold uppercase tracking-widest text-xs shadow-lg shadow-blue-500/20 transition-all active:scale-[0.98] disabled:opacity-50"
          >
            {isLoading ? "Saving..." : "Save and Continue"}
            {!isLoading && <ArrowRight className="w-4 h-4 animate-pulse" />}
          </button>
        </div>
      </div>
    </div>
  );
}

function WashroomCard({ washroom, onUpdateType, onRemove, onAddFixture, onRemoveFixture }: any) {
  const [showAddFixture, setShowAddFixture] = useState(false);

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-6 relative transition-all hover:shadow-md hover:border-blue-100">
      <div className="flex items-center justify-between">
        <div className="flex gap-1.5 items-end">
          {(["Male", "Female", "Unisex", "Disabled"] as const).map((t) => {
            const Icon = WASHROOM_TYPE_ICONS[t];
            const isActive = washroom.type === t;
            return (
              <Tooltip text={`${t} Washroom`} key={t}>
                <button
                  onClick={() => onUpdateType(t)}
                  className={cn(
                    "w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 border",
                    isActive
                      ? "bg-blue-600 border-blue-600 text-white shadow-md shadow-blue-500/10"
                      : "bg-slate-50 border-slate-100 text-slate-400 hover:border-blue-200 hover:text-blue-500"
                  )}
                  aria-label={`${t} Washroom`}
                >
                  <Icon className="w-5 h-5" />
                </button>
              </Tooltip>
            );
          })}
        </div>
        <button onClick={onRemove} className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-300 hover:text-red-500 transition-colors hover:bg-red-50">
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between px-1">
          <span className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em]">Assets</span>
          <button
            onClick={() => setShowAddFixture(!showAddFixture)}
            className="text-[9px] font-black text-blue-600 uppercase tracking-[0.2em] hover:opacity-70"
          >
            {showAddFixture ? "Hide" : "+ Add"}
          </button>
        </div>

        {showAddFixture && (
          <div className="bg-slate-50 rounded-xl p-4 space-y-3 animate-in zoom-in-95 duration-200">
            <FixtureAdder onAdd={(t: string, c: number) => { onAddFixture(t, c); setShowAddFixture(false); }} />
          </div>
        )}

        <div className="space-y-2">
          {washroom.fixtures.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-4 opacity-20 grayscale">
              <Building2 className="w-8 h-8 mb-1" />
              <span className="text-[8px] font-black uppercase tracking-widest">Empty</span>
            </div>
          ) : (
            washroom.fixtures.map((f: any) => {
              const AssetIcon = f.type === "Washbasins" ? Droplets :
                f.type === "Toilets" ? Bath :
                  f.type === "Urinals" ? Waves :
                    f.type === "Showers" ? ShowerHead :
                      Building2;
              return (
                <div key={f.id} className="flex items-center justify-between p-3 rounded-xl bg-slate-50/50 border border-slate-100 group/item transition-all hover:bg-white hover:border-blue-100">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-blue-600 shadow-sm border border-slate-100">
                      <AssetIcon className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-bold text-slate-700">{f.type}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="bg-blue-100 text-blue-700 px-2.5 py-1 rounded-lg text-[10px] font-black">{String(f.count).padStart(2, '0')}</span>
                    <button onClick={() => onRemoveFixture(f.id)} className="text-slate-300 hover:text-red-500 opacity-0 group-hover/item:opacity-100 transition-all">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

function FixtureAdder({ onAdd }: any) {
  const [type, setType] = useState("Washbasins");
  const [count, setCount] = useState("1");

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <label className="text-[8px] font-black text-slate-500 uppercase tracking-widest ml-1">Label</label>
          <Select
            value={type}
            onChange={(e) => setType(e.target.value)}
            options={[
              { label: "Washbasins", value: "Washbasins" },
              { label: "Toilets", value: "Toilets" },
              { label: "Urinals", value: "Urinals" },
              { label: "Showers", value: "Showers" },
            ]}
            className="h-10 text-xs font-bold border-slate-200 bg-white"
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-[8px] font-black text-slate-500 uppercase tracking-widest ml-1">Qty</label>
          <Input
            type="number"
            placeholder="0"
            value={count}
            onChange={(e) => setCount(e.target.value)}
            className="h-10 text-xs font-bold bg-white border-slate-200"
          />
        </div>
      </div>
      <button
        onClick={() => onAdd(type, parseInt(count))}
        className="w-full h-10 bg-slate-900 text-white rounded-lg font-black uppercase tracking-[0.2em] text-[9px] hover:bg-black transition-all shadow-md active:scale-95"
      >
        Save Asset
      </button>
    </div>
  );
}
