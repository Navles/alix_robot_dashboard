"use client";

import React, { useState } from 'react';
import { useLocation } from '../LocationContext';
import { Input } from '@/components/common/Input';
import { Select } from '@/components/common/Select';
import { Building2, User, Phone, MapPin, ArrowRight, Mail, Activity } from 'lucide-react';
import { locationService } from '../utils';
import { validateBasicInfo } from '../validation';
import { useRouter } from 'next/navigation';

export default function BasicInfo() {
  const { formData, updateFormData, nextStep, setIsLoading, isLoading } = useLocation();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const router = useRouter();

  const handleFieldChange = (field: keyof typeof formData, value: any) => {
    // Clear error for this specific field if it exists
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
    updateFormData({ [field]: value });
  };

  const handleNumericInput = (field: keyof typeof formData, value: string) => {
    // Only allow numbers
    const numericValue = value.replace(/\D/g, '');
    handleFieldChange(field, numericValue);
  };

  const validate = () => {
    const newErrors = validateBasicInfo(formData);
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = async () => {
    if (validate()) {
      setIsLoading(true);
      try {
        // Simulation / API Call
        console.log('Saving Basic Info:', formData);

        // Mock delay
        await new Promise(resolve => setTimeout(resolve, 800));
        nextStep();
      } catch (error) {
        console.error('Failed to save basic info', error);
      } finally {
        setIsLoading(false);
      }
    }
  };

  return (
    <div className="space-y-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-700 uppercase tracking-wider ml-1">Organization</label>
          <Select
            name="organizationId"
            value={formData.organizationId}
            onChange={(e) => handleFieldChange("organizationId", e.target.value)}
            options={[
              { label: 'All Organization', value: 'all' },
              { label: 'Alai Technologies', value: 'alai' },
            ]}
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-700 uppercase tracking-wider ml-1">Status</label>
          <Select
            name="status"
            value={formData.status}
            onChange={(e) => handleFieldChange("status", e.target.value as 'active' | 'pending')}
            options={[
              { label: 'Active', value: 'active' },
              { label: 'Pending', value: 'pending' },
            ]}
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-700 uppercase tracking-wider ml-1">Location Name</label>
          <Input
            placeholder="e.g. Chennai Headquarters"
            icon={<Building2 className="w-5 h-5 text-blue-500" />}
            value={formData.locationName}
            onChange={(e) => handleFieldChange("locationName", e.target.value)}
            error={!!errors.locationName}
          />
          {errors.locationName && <span className="text-xs text-red-500 ml-1">{errors.locationName}</span>}
        </div>

        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-700 uppercase tracking-wider ml-1">Email *</label>
          <Input
            placeholder="e.g. contact@example.com"
            icon={<Mail className="w-5 h-5 text-blue-500" />}
            value={formData.email}
            onChange={(e) => handleFieldChange("email", e.target.value)}
            error={!!errors.email}
          />
          {errors.email && <span className="text-xs text-red-500 ml-1">{errors.email}</span>}
        </div>

        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-700 uppercase tracking-wider ml-1">Contact Name *</label>
          <Input
            placeholder="e.g. John Doe"
            icon={<User className="w-5 h-5 text-blue-500" />}
            value={formData.contactName}
            onChange={(e) => handleFieldChange("contactName", e.target.value)}
            error={!!errors.contactName}
          />
          {errors.contactName && <span className="text-xs text-red-500 ml-1">{errors.contactName}</span>}
        </div>

        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-700 uppercase tracking-wider ml-1">Contact No *</label>
          <Input
            placeholder="e.g. 9876543210"
            icon={<Phone className="w-5 h-5 text-blue-500" />}
            value={formData.contactNo}
            onChange={(e) => handleNumericInput("contactNo", e.target.value)}
            error={!!errors.contactNo}
          />
          {errors.contactNo && <span className="text-xs text-red-500 ml-1">{errors.contactNo}</span>}
        </div>

        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-700 uppercase tracking-wider ml-1">Emergency Contact Name *</label>
          <Input
            placeholder="e.g. Jane Smith"
            icon={<User className="w-5 h-5 text-blue-500" />}
            value={formData.emergencyContactName}
            onChange={(e) => handleFieldChange("emergencyContactName", e.target.value)}
            error={!!errors.emergencyContactName}
          />
          {errors.emergencyContactName && <span className="text-xs text-red-500 ml-1">{errors.emergencyContactName}</span>}
        </div>

        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-700 uppercase tracking-wider ml-1">Emergency Contact Number *</label>
          <Input
            placeholder="e.g. 9494949494"
            icon={<Phone className="w-5 h-5 text-blue-500" />}
            value={formData.emergencyContactNumber}
            onChange={(e) => handleNumericInput("emergencyContactNumber", e.target.value)}
            error={!!errors.emergencyContactNumber}
          />
          {errors.emergencyContactNumber && <span className="text-xs text-red-500 ml-1">{errors.emergencyContactNumber}</span>}
        </div>

        <div className="md:col-span-2 space-y-2">
          <label className="text-sm font-bold text-slate-700 uppercase tracking-wider ml-1">Address</label>
          <div className="relative">
            <MapPin className="absolute left-4 top-4 w-5 h-5 text-blue-500" />
            <textarea
              className="w-full min-h-[140px] pl-12 pr-4 py-4 rounded-2xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all outline-none text-slate-700 placeholder:text-slate-400 shadow-sm"
              placeholder="Street Address"
              value={formData.address}
              onChange={(e) => handleFieldChange("address", e.target.value)}
            />
          </div>
          {errors.address && <span className="text-xs text-red-500 ml-1">{errors.address}</span>}
        </div>

        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-700 uppercase tracking-wider ml-1">State *</label>
          <Input
            placeholder="e.g. Tamil Nadu"
            value={formData.state}
            onChange={(e) => handleFieldChange("state", e.target.value)}
            error={!!errors.state}
          />
          {errors.state && <span className="text-xs text-red-500 ml-1">{errors.state}</span>}
        </div>

        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-700 uppercase tracking-wider ml-1">Country *</label>
          <Input
            placeholder="e.g. India"
            value={formData.country}
            onChange={(e) => handleFieldChange("country", e.target.value)}
            error={!!errors.country}
          />
          {errors.country && <span className="text-xs text-red-500 ml-1">{errors.country}</span>}
        </div>

        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-700 uppercase tracking-wider ml-1">Zip Code *</label>
          <Input
            placeholder="e.g. 600001"
            value={formData.zipCode}
            onChange={(e) => handleNumericInput("zipCode", e.target.value)}
            error={!!errors.zipCode}
          />
          {errors.zipCode && <span className="text-xs text-red-500 ml-1">{errors.zipCode}</span>}
        </div>
      </div>

      <div className="flex flex-col-reverse md:flex-row justify-between items-center gap-4 pt-6 border-t border-slate-100">
        <button
          onClick={() => router.push('/location')}
          className="text-slate-400 font-bold hover:text-slate-600 transition-colors uppercase tracking-widest text-xs"
        >
          Cancel
        </button>
        <button
          onClick={handleNext}
          disabled={isLoading}
          className="w-full md:w-auto flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-bold uppercase tracking-widest text-xs shadow-lg shadow-blue-500/20 transition-all active:scale-[0.98] disabled:opacity-50"
        >
          {isLoading ? 'Saving...' : 'Save and Continue'}
          {!isLoading && <ArrowRight className="w-4 h-4 animate-pulse" />}
        </button>
      </div>
    </div>
  );
}
