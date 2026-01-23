export type Step = 1 | 2 | 3 | 4;

export interface WashroomFixture {
  id: string;
  type: string;
  count?: number;
  status?: string;
}

export interface Washroom {
  id: string;
  type: 'Male' | 'Female' | 'Unisex' | 'Disabled';
  fixtures: WashroomFixture[];
  name?: string;

}

export interface FloorConfig {
  id: string;
  floorNumber: number;
  washrooms: Washroom[];
}

export interface LocationFormData {
  // Step 1: Basic Info
  organizationCode: string;
  locationName: string;
  contactName: string;
  status: 'ACTIVE' | 'INACTIVE' | 'PENDING';
  contactNumber: string;
  contactEmail: string;
  emergencyName: string;
  emergencyNumber: string;
  address: string;
  state: string;
  country: string;
  countryCode: string; // Added countryCode
  zipCode: string;
  emergencyCountryCode: string; // Added emergencyCountryCode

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
  locationCode: string;
  setLocationCode: (locationCode: string) => void;
}

export interface WashroomAssetDto {
  washroomCode: string;
  assetTypeCode: string;
  status: "ACTIVE" | "INACTIVE";
}

export interface WashroomDto {
  typeCode: string;
  locationCode: string;
  washroomCode: string;
  floorNo: string;
  status: "ACTIVE" | "INACTIVE";
  washroomAssetsDto: WashroomAssetDto[];
}

export interface BuildingInfo {
  noOfFloors: number;
  hasElevator: boolean;
}

export interface LocationPayload {
  location: BuildingInfo;
  washroomsDto: WashroomDto[];
}
