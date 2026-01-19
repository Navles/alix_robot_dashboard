"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Step, LocationFormData, LocationContextType, FloorConfig } from './types';

const initialFormData: LocationFormData = {
  organizationId: 'all',
  locationName: '',
  contactName: '',
  contactNo: '',
  emergencyContactName: '',
  emergencyContactNumber: '',
  address: '',
  floors: [],
  hasElevator: false,
  files: [],
};

const LocationContext = createContext<LocationContextType | undefined>(undefined);

export function LocationProvider({ children }: { children: ReactNode }) {
  const [currentStep, setCurrentStep] = useState<Step>(1);
  const [formData, setFormData] = useState<LocationFormData>(initialFormData);
  const [isLoading, setIsLoading] = useState(false);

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
      }}
    >
      {children}
    </LocationContext.Provider>
  );
}

export function useLocation() {
  const context = useContext(LocationContext);
  if (context === undefined) {
    throw new Error('useLocation must be used within a LocationProvider');
  }
  return context;
}
