"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { organizationService, type Organization } from "@/lib/api/services/organizationService";
import { MRT_SortingState, MRT_ColumnFiltersState } from "material-react-table";
import { OrganizationFormData, INITIAL_FORM_DATA, validateOrganizationForm } from './organizationUtils';

interface OrganizationContextType {
    data: Organization[];
    isLoading: boolean;
    rowCount: number;
    pagination: { pageIndex: number; pageSize: number };
    setPagination: React.Dispatch<React.SetStateAction<{ pageIndex: number; pageSize: number }>>;
    sorting: MRT_SortingState;
    setSorting: React.Dispatch<React.SetStateAction<MRT_SortingState>>;
    columnFilters: MRT_ColumnFiltersState;
    setColumnFilters: React.Dispatch<React.SetStateAction<MRT_ColumnFiltersState>>;

    isAddModalOpen: boolean;
    setIsAddModalOpen: (open: boolean) => void;
    isEditMode: boolean;
    editingId: string | null;
    isFetchingDetails: boolean;
    formData: OrganizationFormData;
    errors: Record<string, string>;

    handleInputChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
    handleSelectChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
    handleEdit: (orgCode: string) => Promise<void>;
    handleDelete: (orgCode: string) => Promise<void>;
    handleSubmit: () => Promise<void>;
    handleCloseModal: () => void;
    fetchData: () => Promise<void>;
}

const OrganizationContext = createContext<OrganizationContextType | undefined>(undefined);

export function OrganizationProvider({ children }: { children: ReactNode }) {
    const [data, setData] = useState<Organization[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [rowCount, setRowCount] = useState(0);
    const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 10 });
    const [sorting, setSorting] = useState<MRT_SortingState>([{ id: 'createdDateTime', desc: false }]);
    const [columnFilters, setColumnFilters] = useState<MRT_ColumnFiltersState>([]);

    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [isEditMode, setIsEditMode] = useState(false);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [isFetchingDetails, setIsFetchingDetails] = useState(false);
    const [formData, setFormData] = useState<OrganizationFormData>(INITIAL_FORM_DATA);
    const [errors, setErrors] = useState<Record<string, string>>({});

    const fetchData = async () => {
        setIsLoading(true);
        try {
            const sortField = sorting.length > 0 ? sorting[0].id : 'createdDateTime';
            const baseParams = {
                pageNo: pagination.pageIndex,
                pageSize: pagination.pageSize,
                sortBy: sortField,
            };

            let response;
            if (columnFilters.length > 0) {
                const filterParams: any = {};
                columnFilters.forEach(filter => {
                    if (filter.id === 'orgName') filterParams.orgName = filter.value;
                    if (filter.id === 'emailId') filterParams.emailId = filter.value;
                    if (filter.id === 'phoneNo') filterParams.phoneNo = filter.value;
                    if (filter.id === 'status') filterParams.status = filter.value;
                });
                response = await organizationService.searchOrganizations({ ...baseParams, ...filterParams });
            } else {
                response = await organizationService.getOrganizations(baseParams);
            }

            if (response) {
                setData(response.data || []);
                setRowCount(response.total || 0);
            }
        } catch (error) {
            console.error("Error fetching organizations:", error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, [pagination.pageIndex, pagination.pageSize, sorting, columnFilters]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) {
            setErrors(prev => {
                const newErrors = { ...prev };
                delete newErrors[name];
                return newErrors;
            });
        }
    };

    const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) {
            setErrors(prev => {
                const newErrors = { ...prev };
                delete newErrors[name];
                return newErrors;
            });
        }
    };

    const handleEdit = async (orgCode: string) => {
        setIsEditMode(true);
        setEditingId(orgCode);
        setIsAddModalOpen(true);
        setIsFetchingDetails(true);
        try {
            const org = await organizationService.getOrganizationByCode(orgCode);
            if (org) {
                setFormData({
                    name: org.orgName || "",
                    email: org.emailId || "",
                    phone: org.phoneNo || "",
                    emergencyName: org.emergencyName || "",
                    emergencyPhone: org.emergencyPhone || "",
                    city: org.city || "",
                    state: org.state || "",
                    country: org.country || "",
                    zipCode: org.zipCode || "",
                    address: org.address || "",
                    status: (org.status && ["Active", "Inactive", "Pending"].includes(org.status.charAt(0).toUpperCase() + org.status.slice(1).toLowerCase())
                        ? org.status.charAt(0).toUpperCase() + org.status.slice(1).toLowerCase()
                        : "Pending")
                });
            }
        } catch (error) {
            console.error("Failed to fetch organization details", error);
        } finally {
            setIsFetchingDetails(false);
        }
    };

    const handleDelete = async (orgCode: string) => {
        if (confirm('Are you sure you want to delete this organization?')) {
            try {
                await organizationService.deleteOrganization(orgCode);
                fetchData();
            } catch (error) {
                console.error("Failed to delete organization", error);
            }
        }
    };

    const handleCloseModal = () => {
        setIsAddModalOpen(false);
        setIsEditMode(false);
        setEditingId(null);
        setFormData(INITIAL_FORM_DATA);
        setErrors({});
    };

    const handleSubmit = async () => {
        const validationErrors = validateOrganizationForm(formData);
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        try {
            const payload = {
                orgCode: isEditMode && editingId ? editingId : undefined,
                orgName: formData.name,
                industry: "Information Technology",
                emailId: formData.email,
                phoneNo: formData.phone,
                address: formData.address,
                city: formData.city,
                state: formData.state,
                country: formData.country,
                zipCode: formData.zipCode,
                emergencyName: formData.emergencyName,
                emergencyPhone: formData.emergencyPhone,
                status: formData.status.toUpperCase() as 'ACTIVE' | 'PENDING' | 'INACTIVE',
            };

            if (isEditMode && editingId) {
                await organizationService.updateOrganization(editingId, payload as any);
            } else {
                const createPayload = { ...payload };
                delete createPayload.orgCode;
                delete (createPayload as any).status;
                await organizationService.createOrganization(createPayload as any);
            }

            fetchData();
            handleCloseModal();
        } catch (error) {
            console.error("Failed to submit organization", error);
        }
    };

    return (
        <OrganizationContext.Provider
            value={{
                data,
                isLoading,
                rowCount,
                pagination,
                setPagination,
                sorting,
                setSorting,
                columnFilters,
                setColumnFilters,
                isAddModalOpen,
                setIsAddModalOpen,
                isEditMode,
                editingId,
                isFetchingDetails,
                formData,
                errors,
                handleInputChange,
                handleSelectChange,
                handleEdit,
                handleDelete,
                handleSubmit,
                handleCloseModal,
                fetchData
            }}
        >
            {children}
        </OrganizationContext.Provider>
    );
}

export function useOrganization() {
    const context = useContext(OrganizationContext);
    if (context === undefined) {
        throw new Error('useOrganization must be used within an OrganizationProvider');
    }
    return context;
}
