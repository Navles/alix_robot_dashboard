"use client";

import React from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { LocationProvider, useLocation } from "./LocationContext";
import StepIndicator from "./components/StepIndicator";
import BasicInfo from "./steps/BasicInfo";
import BuildingDetails from "./steps/BuildingDetails";
import FilesMedia from "./steps/FilesMedia";
import Review from "./steps/Review";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

function WizardContent() {
  const { currentStep } = useLocation();
  const router = useRouter();

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <BasicInfo />;
      case 2:
        return <BuildingDetails />;
      case 3:
        return <FilesMedia />;
      case 4:
        return <Review />;
      default:
        return <BasicInfo />;
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-4">
      <div className="mb-8">
        <StepIndicator />
      </div>

      <div className="bg-white rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 p-6 md:p-8">
        {renderStep()}
      </div>
    </div>
  );
}

export default function AddLocationPage() {
  return (
    <DashboardLayout>
      <LocationProvider>
        <WizardContent />
      </LocationProvider>
    </DashboardLayout>
  );
}
