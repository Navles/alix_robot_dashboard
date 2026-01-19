export type Step = 1 | 2 | 3 | 4;

export interface WashroomFixture {
  id: string;
  type: string;
  count: number;
}

export interface Washroom {
  id: string;
  type: 'Male' | 'Female' | 'Unisex' | 'Disabled';
  fixtures: WashroomFixture[];
}

export interface FloorConfig {
  id: string;
  floorNumber: number;
  washrooms: Washroom[];
}

export interface LocationFormData {
  // Step 1: Basic Info
  organizationId: string;
  locationName: string;
  contactName: string;
  contactNo: string;
  email: string;
  status: 'active' | 'pending';
  emergencyContactName: string;
  emergencyContactNumber: string;
  address: string;
  state: string;
  country: string;
  zipCode: string;

  // Step 2: Building Details
  floors: FloorConfig[];
  hasElevator: boolean;

  // Step 3: Files & Media
  files3d: File[];
  files2d: File[];
  filesChecklist: File[];
  
  // Internal State
  locationCode?: string;
}

export interface LocationContextType {
  currentStep: Step;
  formData: LocationFormData;
  setStep: (step: Step) => void;
  nextStep: () => void;
  prevStep: () => void;
  updateFormData: (data: Partial<LocationFormData>) => void;
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
}
