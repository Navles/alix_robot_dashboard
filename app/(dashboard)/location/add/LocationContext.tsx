"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";
import {
  Step,
  LocationFormData,
  LocationContextType,
  FloorConfig,
} from "./types";
import { locationService } from "@/lib/api/services/locationService";

const initialFormData: LocationFormData = {
  organizationCode: "all",
  locationName: "",
  contactName: "",
  contactNumber: "",
  status: "PENDING",
  emergencyCountryCode: "91",
  emergencyName: "",
  emergencyNumber: "",
  contactEmail: "",
  address: "",
  state: "",
  country: "IN",
  countryCode: "91",
  zipCode: "",
  floors: [],
  hasElevator: false,
  files3d: [],
  files2d: [],
  filesChecklist: [],
};

const LocationContext = createContext<LocationContextType | undefined>(
  undefined,
);

import { useSearchParams } from "next/navigation";
import { useEffect } from "react";

export function LocationProvider({ children }: { children: ReactNode }) {
  const searchParams = useSearchParams();
  const locationId = searchParams.get("id");
  const [currentStep, setCurrentStep] = useState<Step>(1);
  const [formData, setFormData] = useState<LocationFormData>(initialFormData);
  const [isLoading, setIsLoading] = useState(false);
  const [locationCode, setLocationCode] = useState<string>(locationId || "");

  useEffect(() => {
    const fetchLocation = async () => {
      if (locationId) {
        setIsLoading(true);
        try {
          const response = await locationService.getLocationByCode(locationId);
          if (response) {
            const loc = response;
            setFormData({
              ...initialFormData,
              organizationCode: loc.organizationCode,
              locationName: loc.locationName,
              contactName: loc.contactName,
              contactNumber: loc.contactNumber,
              contactEmail: loc.contactEmail,
              status: loc.status,
              emergencyName: loc.emergencyName,
              emergencyNumber: loc.emergencyNumber,
              address: loc.address,
              locationCode: loc.locationCode,
              hasElevator: loc.hasElevator,
              // Note: floors and files are not directly mapped in this simple conversion
            });
            setLocationCode(loc.locationCode);
          }
        } catch (error) {
          console.error("Error fetching location:", error);
        } finally {
          setIsLoading(false);
        }
      }
    };

    if (locationId) {
      fetchLocation();
    } else {
      setFormData(initialFormData);
      setLocationCode("");
      setCurrentStep(1);
    }
  }, [locationId]);

  const setStep = (step: Step) => setCurrentStep(step);

  const nextStep = () => {
    if (currentStep < 4) setCurrentStep((prev) => (prev + 1) as Step);
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep((prev) => (prev - 1) as Step);
  };

  const updateFormData = (data: Partial<LocationFormData>) => {
    setFormData((prev) => ({ ...prev, ...data }));
  };

  return (
    <LocationContext.Provider
      value={{
        currentStep,
        formData,
        setStep,
        nextStep,
        prevStep,
        updateFormData,
        isLoading,
        setIsLoading,
        locationCode,
        setLocationCode,
      }}
    >
      {children}
    </LocationContext.Provider>
  );
}

export function useLocation() {
  const context = useContext(LocationContext);
  if (context === undefined) {
    throw new Error("useLocation must be used within a LocationProvider");
  }
  return context;
}
