"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Step, LocationFormData, LocationContextType, FloorConfig } from './types';

const initialFormData: LocationFormData = {
  organizationId: 'all',
  locationName: '',
  contactName: '',
  contactNo: '',
  email: '',
  status: 'active',
  emergencyContactName: '',
  emergencyCountryCode: '91',
  emergencyContactNumber: '',
  address: '',
  state: '',
  country: 'IN',
  countryCode: '91',
  zipCode: '',
  floors: [],
  hasElevator: false,
  files3d: [],
  files2d: [],
  filesChecklist: [],
};

const LocationContext = createContext<LocationContextType | undefined>(undefined);

import { useSearchParams } from 'next/navigation';
import { useEffect } from 'react';

export function LocationProvider({ children }: { children: ReactNode }) {
  const [currentStep, setCurrentStep] = useState<Step>(1);
  const [formData, setFormData] = useState<LocationFormData>(initialFormData);
  const [isLoading, setIsLoading] = useState(false);
  const searchParams = useSearchParams();
  const locationId = searchParams.get('id');

  useEffect(() => {
    if (locationId) {
      // Simulate fetching data
      setIsLoading(true);
      // In a real app, this would be an API call: locationService.getById(locationId)
      // For now, we'll populate with mock data that matches the table + extra fields for other steps
      setTimeout(() => {
        setFormData({
          organizationId: 'alai',
          locationName: 'Downtown Tech Park', // Matches LOC001 from table
          contactName: 'Rahul Sharma',
          contactNo: '9876543210',
          email: 'rahul.s@techpark.com',
          status: 'active',
          emergencyContactName: 'Amit Verma',
          emergencyContactNumber: '9988776655',
          address: '123 Innovation Drive, Sector 5\nBangalore',
          state: 'Karnataka',
          country: 'India',
          zipCode: '560100',
          floors: [
            {
              floorNumber: 1,
              washrooms: [
                {
                  id: 'w1',
                  name: 'Ground Floor Restroom',
                  gender: 'male',
                  fixtures: [
                    { id: 'f1', type: 'Toilets', status: 'active', count: 2 },
                    { id: 'f2', type: 'Washbasins', status: 'low_battery', count: 2 }
                  ]
                }
              ]
            }
          ],
          hasElevator: true,
          files3d: [], // File objects can't be easily mocked/transferred, usually these would be URLs in real data
          files2d: [],
          filesChecklist: [],
          locationCode: locationId
        });
        setIsLoading(false);
      }, 500);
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
