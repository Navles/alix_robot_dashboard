"use client";

import React from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

export interface StepConfig {
    label: string;
    icon: React.ReactNode;
    description?: string;
}

interface StepperProps {
    steps: StepConfig[];
    activeStep: number;
    onStepClick?: (step: number) => void;
    children: React.ReactNode;
}

export function Stepper({ steps, activeStep, onStepClick, children }: StepperProps) {
    return (
        <div className="w-full">
            {/* Step Indicators */}
            <div className="relative mb-8">
                <div className="flex items-center justify-between">
                    {steps.map((step, index) => {
                        const isCompleted = index < activeStep;
                        const isActive = index === activeStep;
                        const isClickable = isCompleted && onStepClick;

                        return (
                            <React.Fragment key={index}>
                                {/* Step Circle + Label */}
                                <div className="flex flex-col items-center relative z-10">
                                    <button
                                        onClick={() => isClickable && onStepClick(index)}
                                        disabled={!isClickable}
                                        className={cn(
                                            "w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300 border-2",
                                            isCompleted && "bg-emerald-500 border-emerald-500 text-white shadow-lg shadow-emerald-500/25 cursor-pointer hover:bg-emerald-600",
                                            isActive && "bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-500/30 scale-110",
                                            !isCompleted && !isActive && "bg-white border-slate-200 text-slate-400"
                                        )}
                                    >
                                        {isCompleted ? (
                                            <Check className="w-5 h-5" />
                                        ) : (
                                            <span className="flex items-center justify-center w-5 h-5">
                                                {step.icon}
                                            </span>
                                        )}
                                    </button>
                                    <span
                                        className={cn(
                                            "mt-2 text-xs font-medium text-center max-w-[80px] leading-tight hidden sm:block",
                                            isActive && "text-blue-600 font-semibold",
                                            isCompleted && "text-emerald-600",
                                            !isCompleted && !isActive && "text-slate-400"
                                        )}
                                    >
                                        {step.label}
                                    </span>
                                </div>

                                {/* Connector Line */}
                                {index < steps.length - 1 && (
                                    <div className="flex-1 h-0.5 mx-2 mt-[-20px] sm:mt-[-24px]">
                                        <div
                                            className={cn(
                                                "h-full rounded-full transition-all duration-500",
                                                index < activeStep ? "bg-emerald-500" : "bg-slate-200"
                                            )}
                                        />
                                    </div>
                                )}
                            </React.Fragment>
                        );
                    })}
                </div>
            </div>

            {/* Step Content with Animation */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={activeStep}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                >
                    {children}
                </motion.div>
            </AnimatePresence>
        </div>
    );
}
