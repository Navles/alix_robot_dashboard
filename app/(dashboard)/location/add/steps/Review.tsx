"use client";

import React from "react";
import { useLocation } from "../LocationContext";
import {
  CheckCircle2,
  MapPin,
  Building2,
  Layers,
  FileText,
  ArrowLeft,
  Bot,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { Country, State } from "country-state-city";
import { locationService } from "@/lib/api/services/locationService";

export default function Review() {
  const { formData, prevStep, setIsLoading, isLoading } = useLocation();
  const router = useRouter();

  const countryName = Country.getCountryByCode(formData.country)?.name || formData.country;
  const stateName = State.getStateByCodeAndCountry(formData.state, formData.country)?.name || formData.state;

  const handleFinish = async () => {
    setIsLoading(true);
    try {
      const payload = {
        organizationCode: formData.organizationCode,
        locationName: formData.locationName,
        contactName: formData.contactName,
        contactNumber: formData.contactNumber,
        contactEmail: formData.contactEmail,
        emergencyName: formData.emergencyName,
        emergencyNumber: formData.emergencyNumber,
        address: formData.address,
        noOfFloors: formData.floors.length,
        hasElevator: formData.hasElevator,
        status: formData.status.toUpperCase() as 'ACTIVE' | 'INACTIVE',
      };

      if (formData.locationCode) {
        await locationService.updateLocation(formData.locationCode, payload);
      } else {
        await locationService.createLocation(payload);
      }
      router.push("/location");
    } catch (error) {
      console.error("Failed to submit location:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const totalWashrooms = formData.floors.reduce(
    (acc, f) => acc + f.washrooms.length,
    0
  );

  return (
    <div className="space-y-10">
      {/* <div className="bg-blue-50/50 rounded-[2.5rem] p-10 flex flex-col items-center text-center border border-blue-100/50">
        <div className="w-20 h-20 bg-blue-600 rounded-3xl flex items-center justify-center mb-6 shadow-xl shadow-blue-600/20">
          <CheckCircle2 className="w-10 h-10 text-white" />
        </div>
        <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Ready to Create Location</h2>
        <p className="text-slate-500 mt-2 font-medium max-w-md">Please review the details below before finalizing the location setup.</p>
      </div> */}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Basic Info Summary */}
        <div className="p-8 rounded-3xl bg-white border border-slate-100 shadow-sm space-y-6">
          <div className="flex items-center gap-3 text-blue-600">
            <Building2 className="w-5 h-5" />
            <h3 className="text-sm font-black uppercase tracking-[0.2em]">
              Basic Information
            </h3>
          </div>
          <div className="space-y-4">
            <SummaryItem label="Location Name" value={formData.locationName} />
            <SummaryItem label="Status" value={formData.status} />
            <SummaryItem
              label="Contact"
              value={`${formData.contactName} (+${formData.countryCode} ${formData.contactNumber})`}
            />
            <SummaryItem label="Email" value={formData.contactEmail} />
            <SummaryItem
              label="Address"
              value={`${formData.address}, ${stateName}, ${countryName} - ${formData.zipCode}`}
            />
          </div>
        </div>

        {/* Configuration Summary */}
        <div className="p-8 rounded-3xl bg-white border border-slate-100 shadow-sm space-y-6">
          <div className="flex items-center gap-3 text-blue-600">
            <Layers className="w-5 h-5" />
            <h3 className="text-sm font-black uppercase tracking-[0.2em]">
              Building Layout
            </h3>
          </div>
          <div className="space-y-4">
            <SummaryItem
              label="Total Floors"
              value={formData.floors.length.toString()}
            />
            <SummaryItem
              label="Total Washrooms"
              value={totalWashrooms.toString()}
            />
            <SummaryItem
              label="Elevator Access"
              value={formData.hasElevator ? "Yes" : "No"}
            />
          </div>
        </div>

        {/* Media Summary */}
        <div className="p-8 rounded-3xl bg-white border border-slate-100 shadow-sm space-y-6 md:col-span-2">
          <div className="flex items-center gap-3 text-blue-600">
            <FileText className="w-5 h-5" />
            <h3 className="text-sm font-black uppercase tracking-[0.2em]">
              Uploaded Media
            </h3>
          </div>
          <div className="space-y-4">
            <FileCategory label="3D Models" files={formData.files3d} />
            <FileCategory label="2D Maps" files={formData.files2d} />
            <FileCategory label="Checklists" files={formData.filesChecklist} />
          </div>
        </div>
      </div>

      <div className="flex flex-col-reverse md:flex-row justify-between items-center gap-4 pt-8 border-t border-slate-100">
        <button
          onClick={prevStep}
          className="text-slate-400 font-bold hover:text-slate-600 transition-colors uppercase tracking-widest text-xs flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>
        <div className="flex items-center gap-3 w-full md:w-auto">
          <button
            onClick={handleFinish}
            disabled={isLoading}
            className="w-full md:w-auto flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-bold uppercase tracking-widest text-xs shadow-lg shadow-blue-600/20 transition-all active:scale-[0.98] disabled:opacity-50"
          >
            {isLoading ? "Finalizing..." : "OK"}
            {!isLoading && <Bot className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </div>
  );
}

function SummaryItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
        {label}
      </span>
      <span className="text-sm font-bold text-slate-700">{value || "N/A"}</span>
    </div>
  );
}

function FileCategory({ label, files }: { label: string; files: File[] }) {
  if (files.length === 0) return null;
  return (
    <div className="space-y-2">
      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
        {label}
      </span>
      <div className="flex flex-wrap gap-2">
        {files.map((file, i) => (
          <span
            key={i}
            className="px-3 py-1.5 bg-slate-50 rounded-lg text-xs font-bold text-slate-600 border border-slate-100"
          >
            {file.name}
          </span>
        ))}
      </div>
    </div>
  );
}
