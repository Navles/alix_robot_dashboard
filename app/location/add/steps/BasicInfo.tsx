"use client";

import React, { useState } from 'react';
import { useLocation } from '../LocationContext';
import { Input } from '@/components/common/Input';
import { Select } from '@/components/common/Select';
import { Building2, User, Phone, MapPin, ArrowRight } from 'lucide-react';
import { locationService } from '../utils';
import { useRouter } from 'next/navigation';

export default function BasicInfo() {
  const { formData, updateFormData, nextStep, setIsLoading, isLoading } = useLocation();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const router = useRouter();

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.locationName) newErrors.locationName = 'Location name is required';
    if (!formData.contactName) newErrors.contactName = 'Contact name is required';
    if (!formData.contactNo) newErrors.contactNo = 'Contact number is required';
    if (!formData.address) newErrors.address = 'Address is required';
    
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
            onChange={(e) => updateFormData({ organizationId: e.target.value })}
            options={[
              { label: 'All Organization', value: 'all' },
              { label: 'Alai Technologies', value: 'alai' },
            ]}
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-700 uppercase tracking-wider ml-1">Location Name</label>
          <Input
            placeholder="e.g. Chennai Headquarters"
            icon={<Building2 className="w-5 h-5 text-blue-500" />}
            value={formData.locationName}
            onChange={(e) => updateFormData({ locationName: e.target.value })}
            error={!!errors.locationName}
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-700 uppercase tracking-wider ml-1">Contact Name *</label>
          <Input
            placeholder="e.g. John Doe"
            icon={<User className="w-5 h-5 text-blue-500" />}
            value={formData.contactName}
            onChange={(e) => updateFormData({ contactName: e.target.value })}
            error={!!errors.contactName}
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-700 uppercase tracking-wider ml-1">Contact No *</label>
          <Input
            placeholder="e.g. 9876543210"
            icon={<Phone className="w-5 h-5 text-blue-500" />}
            value={formData.contactNo}
            onChange={(e) => updateFormData({ contactNo: e.target.value })}
            error={!!errors.contactNo}
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-700 uppercase tracking-wider ml-1">Emergency Contact Name *</label>
          <Input
            placeholder="e.g. Jane Smith"
            icon={<User className="w-5 h-5 text-blue-500" />}
            value={formData.emergencyContactName}
            onChange={(e) => updateFormData({ emergencyContactName: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-700 uppercase tracking-wider ml-1">Emergency Contact Number *</label>
          <Input
            placeholder="e.g. 9494949494"
            icon={<Phone className="w-5 h-5 text-blue-500" />}
            value={formData.emergencyContactNumber}
            onChange={(e) => updateFormData({ emergencyContactNumber: e.target.value })}
          />
        </div>

        <div className="md:col-span-2 space-y-2">
          <label className="text-sm font-bold text-slate-700 uppercase tracking-wider ml-1">Address</label>
          <div className="relative">
            <MapPin className="absolute left-4 top-4 w-5 h-5 text-blue-500" />
            <textarea
              className="w-full min-h-[140px] pl-12 pr-4 py-4 rounded-2xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all outline-none text-slate-700 placeholder:text-slate-400 shadow-sm"
              placeholder="Street Address, City, Zip"
              value={formData.address}
              onChange={(e) => updateFormData({ address: e.target.value })}
            />
          </div>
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
          {isLoading ? 'Saving...' : 'Next'}
          {!isLoading && <ArrowRight className="w-4 h-4 animate-pulse" />}
        </button>
      </div>
    </div>
  );
}
