"use client";

import React, { useState } from "react";
import { useLocation } from "../LocationContext";
import { Input } from "@/components/common/Input";
import { Select } from "@/components/common/Select";
import {
  Building2,
  User,
  Phone,
  MapPin,
  ArrowRight,
  Mail,
  Globe,
  Search,
} from "lucide-react";
import {
  organizationService,
  Organization,
} from "@/lib/api/services/organizationService";
import { validateBasicInfo } from "../validation";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useCallback } from "react";

import { Country, State, ICountry } from "country-state-city";
import { Autocomplete, TextField, Box } from "@mui/material";
import { locationService } from "@/lib/api/services/locationService";

// Helper to convert ISO code to flag emoji
const getFlagEmoji = (isoCode: string) => {
  return isoCode
    .toUpperCase()
    .split("")
    .map((char) => String.fromCodePoint(127397 + char.charCodeAt(0)))
    .join("");
};

export default function BasicInfo() {
  const {
    formData,
    updateFormData,
    nextStep,
    setIsLoading,
    isLoading,
    locationCode,
    setLocationCode,
  } = useLocation();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [organizations, setOrganizations] = useState<Organization[]>([]);
  const router = useRouter();

  // Get all countries
  const countries = Country.getAllCountries();

  // Get states based on selected country
  const states = formData.country
    ? State.getStatesOfCountry(formData.country)
    : [];

  const fetchOrganizations = useCallback(async () => {
    try {
      const response = await organizationService.getOrganizations({});
      if (response && response.data) {
        setOrganizations(response.data);
        // Default to first organization if not set
        if (!formData.organizationCode && response.data.length > 0) {
          updateFormData({
            ...formData,
            organizationCode: response.data[0].orgCode,
          });
        }
      }
    } catch (error) {
      console.error("Failed to fetch organizations:", error);
    }
  }, [formData.organizationCode, updateFormData]);

  useEffect(() => {
    fetchOrganizations();
  }, [fetchOrganizations]);

  const searchParams = useSearchParams();
  const isEditMode = !!searchParams.get("id");

  const handleFieldChange = (field: keyof typeof formData, value: any) => {
    const updatedData = { ...formData, [field]: value };

    // Reset state and update country code when country changes
    if (field === "country") {
      const countryData = countries.find((c) => c.isoCode === value);
      updatedData.state = "";
      updatedData.countryCode = countryData?.phonecode || "";
    }

    updateFormData(updatedData);

    // Real-time validation for the specific field
    const newErrors = validateBasicInfo(updatedData);
    setErrors((prev) => {
      const updatedErrors = { ...prev };
      if (newErrors[field]) {
        updatedErrors[field] = newErrors[field];
      } else {
        delete updatedErrors[field];
      }
      return updatedErrors;
    });
  };

  const handleNumericInput = (field: keyof typeof formData, value: string) => {
    // Only allow numbers
    const numericValue = value.replace(/\D/g, "");
    handleFieldChange(field, numericValue);
  };

  const isFormValid = Object.keys(validateBasicInfo(formData)).length === 0;

  const handleNext = async () => {
    if (isFormValid) {
      setIsLoading(true);
      try {
        // Simulation / API Call
        console.log("Saving Basic Info:", formData);
        const effectiveLocationCode = locationCode || searchParams.get("id") || "";

        if (effectiveLocationCode || locationCode) {
          await locationService.updateLocation(effectiveLocationCode, formData);
        } else {
          const response = await locationService.createLocation(formData);
          if (response && response.LocationCode) {
            console.log("Location created:", response.LocationCode);
            setLocationCode(response.LocationCode);
            updateFormData({ locationCode: response.LocationCode });
          }
        }

        // Mock delay
        await new Promise((resolve) => setTimeout(resolve, 800));
        nextStep();
      } catch (error) {
        console.error("Failed to save basic info", error);
      } finally {
        setIsLoading(false);
      }
    }
  };

  return (
    <div className="space-y-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-700 uppercase tracking-wider ml-1">
            Organization *
          </label>
          <Select
            name="organizationCode"
            value={formData.organizationCode}
            onChange={(e) =>
              handleFieldChange("organizationCode", e.target.value)
            }
            options={organizations.map((org) => ({
              label: org.orgName,
              value: org.orgCode,
            }))}
          />
        </div>

        {isEditMode && (
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 uppercase tracking-wider ml-1">
              Status *
            </label>
            <Select
              name="status"
              value={formData.status}
              onChange={(e) =>
                handleFieldChange(
                  "status",
                  e.target.value as "ACTIVE" | "PENDING" | "INACTIVE",
                )
              }
              options={[
                { label: "Active", value: "ACTIVE" },
                { label: "Pending", value: "PENDING" },
                { label: "Inactive", value: "INACTIVE" },
              ]}
            />
          </div>
        )}

        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-700 uppercase tracking-wider ml-1">
            Location Name *
          </label>
          <Input
            placeholder="e.g. Chennai Headquarters"
            icon={<Building2 className="w-5 h-5 text-blue-500" />}
            value={formData.locationName}
            onChange={(e) => handleFieldChange("locationName", e.target.value)}
            error={!!errors.locationName}
          />
          {errors.locationName && (
            <span className="text-xs text-red-500 ml-1">
              {errors.locationName}
            </span>
          )}
        </div>

        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-700 uppercase tracking-wider ml-1">
            Email *
          </label>
          <Input
            placeholder="e.g. contact@example.com"
            icon={<Mail className="w-5 h-5 text-blue-500" />}
            value={formData.contactEmail}
            onChange={(e) => handleFieldChange("contactEmail", e.target.value)}
            error={!!errors.contactEmail}
          />
          {errors.contactEmail && (
            <span className="text-xs text-red-500 ml-1">
              {errors.contactEmail}
            </span>
          )}
        </div>

        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-700 uppercase tracking-wider ml-1">
            Contact Name *
          </label>
          <Input
            placeholder="e.g. John Doe"
            icon={<User className="w-5 h-5 text-blue-500" />}
            value={formData.contactName}
            onChange={(e) => handleFieldChange("contactName", e.target.value)}
            error={!!errors.contactName}
          />
          {errors.contactName && (
            <span className="text-xs text-red-500 ml-1">
              {errors.contactName}
            </span>
          )}
        </div>

        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-700 uppercase tracking-wider ml-1">
            Contact No *
          </label>
          <div className="flex gap-2">
            <div className="w-1/3">
              <Autocomplete
                options={countries}
                getOptionLabel={(option) =>
                  `+${option.phonecode} (${option.isoCode})`
                }
                value={
                  countries.find((c) => c.phonecode === formData.countryCode) ||
                  null
                }
                onChange={(_, newValue) =>
                  handleFieldChange("countryCode", newValue?.phonecode || "")
                }
                renderOption={(props, option) => (
                  <Box component="li" {...props} sx={{ fontSize: "0.875rem" }}>
                    <span className="mr-2 text-lg">
                      {getFlagEmoji(option.isoCode)}
                    </span>
                    +{option.phonecode} ({option.isoCode})
                  </Box>
                )}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    placeholder="+91"
                    size="small"
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        borderRadius: "0.75rem",
                        backgroundColor: "#f8fafc",
                        "& fieldset": { border: "1px solid #e2e8f0" },
                        "&:hover fieldset": { borderColor: "#3b82f6" },
                        "&.Mui-focused fieldset": {
                          borderColor: "#3b82f6",
                          borderWidth: "1px",
                        },
                      },
                    }}
                  />
                )}
              />
            </div>
            <div className="flex-1">
              <Input
                placeholder="Mobile number"
                icon={<Phone className="w-5 h-5 text-blue-500" />}
                value={formData.contactNumber}
                onChange={(e) =>
                  handleNumericInput("contactNumber", e.target.value)
                }
                error={!!errors.contactNumber}
              />
            </div>
          </div>
          {errors.contactNumber && (
            <span className="text-xs text-red-500 ml-1">
              {errors.contactNumber}
            </span>
          )}
        </div>

        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-700 uppercase tracking-wider ml-1">
            Emergency Contact Name *
          </label>
          <Input
            placeholder="e.g. Jane Smith"
            icon={<User className="w-5 h-5 text-blue-500" />}
            value={formData.emergencyName}
            onChange={(e) => handleFieldChange("emergencyName", e.target.value)}
            error={!!errors.emergencyName}
          />
          {errors.emergencyName && (
            <span className="text-xs text-red-500 ml-1">
              {errors.emergencyName}
            </span>
          )}
        </div>

        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-700 uppercase tracking-wider ml-1">
            Emergency Contact Number *
          </label>
          <div className="flex gap-2">
            <div className="w-1/3">
              <Autocomplete
                options={countries}
                getOptionLabel={(option) =>
                  `+${option.phonecode} (${option.isoCode})`
                }
                value={
                  countries.find(
                    (c) => c.phonecode === formData.emergencyCountryCode,
                  ) || null
                }
                onChange={(_, newValue) =>
                  handleFieldChange(
                    "emergencyCountryCode",
                    newValue?.phonecode || "",
                  )
                }
                renderOption={(props, option) => (
                  <Box component="li" {...props} sx={{ fontSize: "0.875rem" }}>
                    <span className="mr-2 text-lg">
                      {getFlagEmoji(option.isoCode)}
                    </span>
                    +{option.phonecode} ({option.isoCode})
                  </Box>
                )}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    placeholder="+91"
                    size="small"
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        borderRadius: "0.75rem",
                        backgroundColor: "#f8fafc",
                        "& fieldset": { border: "1px solid #e2e8f0" },
                        "&:hover fieldset": { borderColor: "#3b82f6" },
                        "&.Mui-focused fieldset": {
                          borderColor: "#3b82f6",
                          borderWidth: "1px",
                        },
                      },
                    }}
                  />
                )}
              />
            </div>
            <div className="flex-1">
              <Input
                placeholder="Emergency number"
                icon={<Phone className="w-5 h-5 text-blue-500" />}
                value={formData.emergencyNumber}
                onChange={(e) =>
                  handleNumericInput("emergencyNumber", e.target.value)
                }
                error={!!errors.emergencyNumber}
              />
            </div>
          </div>
          {errors.emergencyNumber && (
            <span className="text-xs text-red-500 ml-1">
              {errors.emergencyNumber}
            </span>
          )}
        </div>

        <div className="md:col-span-2 space-y-2">
          <label className="text-sm font-bold text-slate-700 uppercase tracking-wider ml-1">
            Address *
          </label>
          <div className="relative">
            <MapPin className="absolute left-4 top-4 w-5 h-5 text-blue-500" />
            <textarea
              className="w-full min-h-[140px] pl-12 pr-4 py-4 rounded-2xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all outline-none text-slate-700 placeholder:text-slate-400 shadow-sm"
              placeholder="Street Address"
              value={formData.address}
              onChange={(e) => handleFieldChange("address", e.target.value)}
            />
          </div>
          {errors.address && (
            <span className="text-xs text-red-500 ml-1">{errors.address}</span>
          )}
        </div>

        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-700 uppercase tracking-wider ml-1">
            Country *
          </label>
          <Autocomplete
            options={countries}
            getOptionLabel={(option) => option.name}
            value={
              countries.find((c) => c.isoCode === formData.country) || null
            }
            onChange={(_, newValue) =>
              handleFieldChange("country", newValue?.isoCode || "")
            }
            renderOption={(props, option) => (
              <Box component="li" {...props} sx={{ fontSize: "0.875rem" }}>
                <span className="mr-2 text-lg">
                  {getFlagEmoji(option.isoCode)}
                </span>
                {option.name}
              </Box>
            )}
            renderInput={(params) => (
              <TextField
                {...params}
                placeholder="Select Country"
                size="small"
                error={!!errors.country}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "0.75rem",
                    padding: "4px 12px",
                    backgroundColor: "#f8fafc",
                    "& fieldset": { border: "1px solid #e2e8f0" },
                    "&:hover fieldset": { borderColor: "#3b82f6" },
                    "&.Mui-focused fieldset": {
                      borderColor: "#3b82f6",
                      borderWidth: "1px",
                    },
                  },
                }}
              />
            )}
          />
          {errors.country && (
            <span className="text-xs text-red-500 ml-1">{errors.country}</span>
          )}
        </div>

        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-700 uppercase tracking-wider ml-1">
            Province/State *
          </label>
          <Autocomplete
            options={states}
            getOptionLabel={(option) => option.name}
            value={states.find((s) => s.isoCode === formData.state) || null}
            onChange={(_, newValue) =>
              handleFieldChange("state", newValue?.isoCode || "")
            }
            disabled={!formData.country}
            renderInput={(params) => (
              <TextField
                {...params}
                placeholder="Select State"
                size="small"
                error={!!errors.state}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "0.75rem",
                    padding: "4px 12px",
                    backgroundColor: formData.country ? "#f8fafc" : "#f1f5f9",
                    "& fieldset": { border: "1px solid #e2e8f0" },
                    "&:hover fieldset": { borderColor: "#3b82f6" },
                    "&.Mui-focused fieldset": {
                      borderColor: "#3b82f6",
                      borderWidth: "1px",
                    },
                  },
                }}
              />
            )}
          />
          {errors.state && (
            <span className="text-xs text-red-500 ml-1">{errors.state}</span>
          )}
        </div>

        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-700 uppercase tracking-wider ml-1">
            Zip Code *
          </label>
          <Input
            placeholder="e.g. 600001"
            value={formData.zipCode}
            onChange={(e) => handleNumericInput("zipCode", e.target.value)}
            error={!!errors.zipCode}
          />
          {errors.zipCode && (
            <span className="text-xs text-red-500 ml-1">{errors.zipCode}</span>
          )}
        </div>
      </div>

      <div className="flex flex-col-reverse md:flex-row justify-between items-center gap-4 pt-6 border-t border-slate-100">
        <button
          onClick={() => router.push("/location")}
          className="text-slate-400 font-bold hover:text-slate-600 transition-colors uppercase tracking-widest text-xs"
        >
          Cancel
        </button>
        <button
          onClick={handleNext}
          disabled={isLoading || !isFormValid}
          className="w-full md:w-auto flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-bold uppercase tracking-widest text-xs shadow-lg shadow-blue-500/20 transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? "Saving..." : "Save and Continue"}
          {!isLoading && <ArrowRight className="w-4 h-4 animate-pulse" />}
        </button>
      </div>
    </div>
  );
}
