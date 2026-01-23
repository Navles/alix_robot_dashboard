"use client";

import React from 'react';
import { Check, Info, Building2, FileText, Layout } from 'lucide-react';
import { useLocation } from '../LocationContext';
import { cn } from '@/lib/utils';

const steps = [
  { id: 1, label: 'Basic Info', icon: Info },
  { id: 2, label: 'Building Details', icon: Building2 },
  { id: 3, label: 'Files & Media', icon: FileText },
  { id: 4, label: 'Review', icon: Layout },
];

export default function StepIndicator() {
  const { currentStep } = useLocation();

  return (
    <div className="flex items-center justify-between relative w-full max-w-4xl mx-auto px-4">
      {/* Background Line */}
      <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-100 -translate-y-1/2 z-0" />
      
      {/* Progress Line */}
      <div 
        className="absolute top-1/2 left-0 h-0.5 bg-blue-500 -translate-y-1/2 z-0 transition-all duration-500"
        style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
      />

      {steps.map((step) => {
        const Icon = step.icon;
        const isActive = currentStep === step.id;
        const isCompleted = currentStep > step.id;

        return (
          <div key={step.id} className="relative z-10 flex flex-col items-center">
            <div
              className={cn(
                "w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 border-4",
                isActive ? "bg-blue-600 border-blue-100 text-white scale-110 shadow-lg shadow-blue-500/20" : 
                isCompleted ? "bg-green-500 border-green-100 text-white" : 
                "bg-white border-slate-50 text-slate-400"
              )}
            >
              {isCompleted ? <Check className="w-5 h-5" /> : <Icon className="w-6 h-6" />}
            </div>
            <span className={cn(
              "absolute -bottom-5 whitespace-nowrap text-sm font-bold tracking-tight transition-colors duration-300",
              isActive ? "text-blue-600" : isCompleted ? "text-green-600" : "text-slate-400"
            )}>
              {step.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}
