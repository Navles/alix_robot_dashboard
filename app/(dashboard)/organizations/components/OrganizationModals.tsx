"use client";

import React from "react";
import Dialog from "@/components/common/Dialog";
import { Input } from "@/components/common/Input";
import { Select } from "@/components/common/Select";
import { Building2, Mail, Phone, User, MapPin } from "lucide-react";
import { useOrganization } from "../OrganizationContext";

export function OrganizationModals() {
    const {
        isAddModalOpen,
        isEditMode,
        formData,
        errors,
        handleInputChange,
        handleSelectChange,
        handleSubmit,
        handleCloseModal,
        isFetchingDetails
    } = useOrganization();

    return (
        <Dialog
            isOpen={isAddModalOpen}
            onClose={handleCloseModal}
            title={isEditMode ? "Edit Organization" : "Add Organization"}
            maxWidth="2xl"
            footer={
                <div className="flex items-center justify-end gap-3">
                    <button
                        onClick={handleCloseModal}
                        className="px-4 py-2 text-sm font-medium text-slate-700 hover:text-slate-900 hover:bg-slate-50 rounded-lg transition-colors"
                        disabled={isFetchingDetails}
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleSubmit}
                        className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-sm transition-colors disabled:opacity-50"
                        disabled={isFetchingDetails}
                    >
                        {isEditMode ? "Update Organization" : "Add Organization"}
                    </button>
                </div>
            }
        >
            <div className="relative">
                {isFetchingDetails && (
                    <div className="absolute inset-0 z-50 flex items-center justify-center bg-white/60 rounded-xl backdrop-blur-[1px]">
                        <div className="flex flex-col items-center gap-2">
                            <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent"></div>
                            <p className="text-xs font-medium text-slate-500">Loading details...</p>
                        </div>
                    </div>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                        <label className="text-sm font-medium text-slate-700">Organization Name *</label>
                        <Input
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            placeholder="Enter organization name"
                            icon={<Building2 className="h-4 w-4" />}
                            error={!!errors.name}
                        />
                        {errors.name && <p className="text-xs text-red-500">{errors.name}</p>}
                    </div>

                    <div className="space-y-1">
                        <label className="text-sm font-medium text-slate-700">Email Address *</label>
                        <Input
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            placeholder="contact@org.com"
                            type="email"
                            icon={<Mail className="h-4 w-4" />}
                            error={!!errors.email}
                        />
                        {errors.email && <p className="text-xs text-red-500">{errors.email}</p>}
                    </div>

                    <div className="space-y-1">
                        <label className="text-sm font-medium text-slate-700">Phone Number *</label>
                        <Input
                            name="phone"
                            value={formData.phone}
                            onChange={handleInputChange}
                            placeholder="+1 (555) 000-0000"
                            type="tel"
                            icon={<Phone className="h-4 w-4" />}
                            error={!!errors.phone}
                        />
                        {errors.phone && <p className="text-xs text-red-500">{errors.phone}</p>}
                    </div>

                    <div className="space-y-1">
                        <label className="text-sm font-medium text-slate-700">Emergency Name</label>
                        <Input
                            name="emergencyName"
                            value={formData.emergencyName}
                            onChange={handleInputChange}
                            placeholder="Enter emergency name"
                            icon={<User className="h-4 w-4" />}
                            error={!!errors.emergencyName}
                        />
                        {errors.emergencyName && <p className="text-xs text-red-500">{errors.emergencyName}</p>}
                    </div>

                    <div className="space-y-1">
                        <label className="text-sm font-medium text-slate-700">Emergency Phone Number</label>
                        <Input
                            name="emergencyPhone"
                            value={formData.emergencyPhone}
                            onChange={handleInputChange}
                            placeholder="Enter emergency phone"
                            type="tel"
                            icon={<Phone className="h-4 w-4" />}
                            error={!!errors.emergencyPhone}
                        />
                        {errors.emergencyPhone && <p className="text-xs text-red-500">{errors.emergencyPhone}</p>}
                    </div>

                    {isEditMode && (
                        <div className="space-y-1">
                            <label className="text-sm font-medium text-slate-700">Status</label>
                            <Select
                                name="status"
                                value={formData.status}
                                onChange={(e) => handleSelectChange(e as any)}
                                options={[
                                    { label: "Active", value: "Active" },
                                    { label: "Pending", value: "Pending" },
                                    { label: "Inactive", value: "Inactive" }
                                ]}
                            />
                        </div>
                    )}

                    <div className="space-y-1">
                        <label className="text-sm font-medium text-slate-700">City *</label>
                        <Input
                            name="city"
                            value={formData.city}
                            onChange={handleInputChange}
                            placeholder="Enter city"
                            error={!!errors.city}
                        />
                        {errors.city && <p className="text-xs text-red-500">{errors.city}</p>}
                    </div>

                    <div className="space-y-1">
                        <label className="text-sm font-medium text-slate-700">State *</label>
                        <Input
                            name="state"
                            value={formData.state}
                            onChange={handleInputChange}
                            placeholder="Enter state"
                            error={!!errors.state}
                        />
                        {errors.state && <p className="text-xs text-red-500">{errors.state}</p>}
                    </div>

                    <div className="space-y-1">
                        <label className="text-sm font-medium text-slate-700">Country *</label>
                        <Input
                            name="country"
                            value={formData.country}
                            onChange={handleInputChange}
                            placeholder="Enter country"
                            error={!!errors.country}
                        />
                        {errors.country && <p className="text-xs text-red-500">{errors.country}</p>}
                    </div>

                    <div className="space-y-1 sm:col-span-2">
                        <label className="text-sm font-medium text-slate-700">Zip Code *</label>
                        <Input
                            name="zipCode"
                            value={formData.zipCode}
                            onChange={handleInputChange}
                            placeholder="Enter zip code"
                            className="sm:w-1/2"
                            error={!!errors.zipCode}
                        />
                        {errors.zipCode && <p className="text-xs text-red-500">{errors.zipCode}</p>}
                    </div>

                    <div className="space-y-1 sm:col-span-2">
                        <label className="text-sm font-medium text-slate-700">Full Address *</label>
                        <div className="relative">
                            <div className="absolute left-3 top-3 text-slate-400">
                                <MapPin className="h-4 w-4" />
                            </div>
                            <textarea
                                name="address"
                                value={formData.address}
                                onChange={handleInputChange}
                                maxLength={300}
                                className={`flex min-h-[80px] w-full rounded-md border bg-white px-3 py-2 pl-10 text-sm placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${errors.address ? "border-red-500 focus-visible:ring-red-500" : "border-slate-200"
                                    }`}
                                placeholder="Enter organization address"
                            />
                            <div className="absolute right-3 bottom-2 text-xs text-slate-400">
                                {formData.address.length}/300
                            </div>
                        </div>
                        {errors.address && <p className="text-xs text-red-500">{errors.address}</p>}
                    </div>
                </div>
            </div>
        </Dialog>
    );
}
