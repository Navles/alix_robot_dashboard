"use client";

import React from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { Table } from "@/components/common/Table";
import { Badge } from "@/components/common/Badge";
import Dialog from "@/components/common/Dialog";
import { Input } from "@/components/common/Input";
import { Plus, Edit2, Trash2, Building2, Mail, Phone, User, MapPin } from "lucide-react";
import { theme } from "@/lib/theme";
import { organizationService, type Organization } from "@/lib/api/services/organizationService";
import { MRT_ColumnDef, MRT_SortingState, MRT_ColumnFiltersState } from "material-react-table";
import { Select } from "@/components/common/Select";

export default function OrganizationsPage() {
  const [isAddModalOpen, setIsAddModalOpen] = React.useState(false);
  const [isEditMode, setIsEditMode] = React.useState(false);
  const [editingId, setEditingId] = React.useState<string | null>(null);

  const [data, setData] = React.useState<Organization[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);
  const [rowCount, setRowCount] = React.useState(0);
  
  // Table State
  const [pagination, setPagination] = React.useState({
    pageIndex: 0,
    pageSize: 10,
  });
  const [sorting, setSorting] = React.useState<MRT_SortingState>([
    { id: 'createdDateTime', desc: false }, // Default sort from user requirements
  ]);
  const [columnFilters, setColumnFilters] = React.useState<MRT_ColumnFiltersState>([]);


  const columns: MRT_ColumnDef<Organization>[] = [
    { 
      header: "Organization Name", 
      accessorKey: "orgName",
      size: 200, // Give more space to name
      Cell: ({ cell }) => <span className="font-medium">{cell.getValue() as string}</span>
    },

    {
      accessorKey: "emailId",
      header: "Email Address",
    },
    {
      accessorKey: "phoneNo",
      header: "Phone Number",
    },
    {
      accessorKey: "status",
      header: "Status",
      filterVariant: "select",
      filterSelectOptions: ["Active", "Inactive", "Pending"],
      Cell: ({ cell }) => {
        const status = cell.getValue<string>()?.toUpperCase();
        let variant: "success" | "warning" | "neutral" | "error" | "primary" = "neutral";
        
        if (status === "ACTIVE") variant = "primary";
        else if (status === "PENDING") variant = "warning";
        else if (status === "INACTIVE") variant = "error";

        return (
          <Badge variant={variant}>
            {status ? status.charAt(0).toUpperCase() + status.slice(1).toLowerCase() : ''}
          </Badge>
        );
      },
    },
    {
      accessorKey: "address",
      header: "Full Address",
      size: 250, // Give more space to address
    },
    {
      id: "actions",
      header: "Actions",
      size: 100, // Minimize actions column width
      Cell: ({ row }) => {
        if (row.original.status?.toUpperCase() === 'INACTIVE') {
          return null;
        }
        return (
          <div className="flex items-center gap-2">
            <button 
              onClick={() => handleEdit(row.original.orgCode)}
              className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
            >
              <Edit2 className="h-4 w-4" />
            </button>
            <button 
              onClick={() => handleDelete(row.original.orgCode)}
              className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-md transition-colors"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        );
      }
    }
  ];

  /* Form State */
  const [formData, setFormData] = React.useState({
    name: "",
    email: "",
    phone: "",
    emergencyName: "",
    emergencyPhone: "",
    city: "",
    state: "",
    country: "",
    zipCode: "",
    address: "",
    status: "Pending"
  });

  const [errors, setErrors] = React.useState<Record<string, string>>({});

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user types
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
    try {
        const org = await organizationService.getOrganizationByCode(orgCode);
        if (org) {
            setFormData({
                name: org.orgName || "",
                email: org.emailId || "",
                phone: org.phoneNo || "",
                emergencyName: "", 
                emergencyPhone: "",
                city: org.city || "", 
                state: org.state || "", 
                country: org.country || "",
                zipCode: org.zipCode || "",
                address: org.address || "",
                status: (org.status && ["Active", "Inactive", "Pending"].includes(org.status.charAt(0).toUpperCase() + org.status.slice(1).toLowerCase()) ? org.status.charAt(0).toUpperCase() + org.status.slice(1).toLowerCase() : "Pending")
            });
            setIsEditMode(true);
            setEditingId(orgCode);
            setIsAddModalOpen(true);
        }
    } catch (error) {
        console.error("Failed to fetch organization details", error);
    }
  };

  /* API Integration State */
 
  /* Fetch Data */
  React.useEffect(() => {
    const fetchData = async () => {
      // Don't show loading on every little update if we have data, logic varies but good for initial. actually MRT handles isLoading prop elegantly.
      setIsLoading(true);

      try {
        const sortField = sorting.length > 0 ? sorting[0].id : 'createdDateTime'; // Fallback
        // Assuming backend sort direction format if needed, user didn't specify beyond sortBy param.
        
        const baseParams = {
            pageNo: pagination.pageIndex,
            pageSize: pagination.pageSize,
            sortBy: sortField,
        };

        let response;

        if (columnFilters.length > 0) {
            // Transform columnFilters to search criteria
            // MRT filter value is generally string.
            const filterParams: any = {};
            columnFilters.forEach(filter => {
                // Map column ID (accessorKey) to API param name
                if (filter.id === 'orgName') filterParams.orgName = filter.value;
                if (filter.id === 'emailId') filterParams.emailId = filter.value;
                if (filter.id === 'phoneNo') filterParams.phoneNo = filter.value;
                if (filter.id === 'status') filterParams.status = filter.value;
            });

            response = await organizationService.searchOrganizations({
                ...baseParams,
                ...filterParams
            });
        } else {
            // Default List
            response = await organizationService.getOrganizations(baseParams);
        }

        // Update State
        // Check local vs backend structure match.
        // Backend 'PaginatedResponse': data: T[], total: number.
        if (response) {
            setData(response.data || []); 
            setRowCount(response.total || 0);
        }
      } catch (error) {
        console.error("Error fetching organizations:", error);
        // Toast error?
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [pagination.pageIndex, pagination.pageSize, sorting, columnFilters]); // Re-fetch on state change


  /* Handlers */
  const handleCloseModal = () => {
    setIsAddModalOpen(false);
    setIsEditMode(false);
    setEditingId(null);
    setFormData({
        name: "",
        email: "",
        phone: "",
        emergencyName: "",
        emergencyPhone: "",
        city: "",
        state: "",
        country: "",
        zipCode: "",
        address: "",
        status: "Pending"
    });
    setErrors({});
  };

  const handleSubmit = async () => {
    const newErrors: Record<string, string> = {};
    
    // Regex Patterns
    const alphaDotRegex = /^[a-zA-Z\s.]+$/;
    const phoneRegex = /^[0-9+]+$/;
    const alphaRegex = /^[a-zA-Z\s]+$/;

    // Organization Name: Not empty, Alphabets, dot
    if (!formData.name.trim()) {
        newErrors.name = "Organization name is required";
    } else if (!alphaDotRegex.test(formData.name)) {
        newErrors.name = "Only alphabets and dots allowed";
    }

    // Email
    if (!formData.email.trim()) {
        newErrors.email = "Email address is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        newErrors.email = "Invalid email format";
    }

    // Phone Number: + and numerics
    if (!formData.phone.trim()) {
        newErrors.phone = "Phone number is required";
    } else if (!phoneRegex.test(formData.phone)) {
        newErrors.phone = "Only + and numbers allowed";
    }

    // Emergency Name (Optional): Alphabets, dot
    if (formData.emergencyName.trim() && !alphaDotRegex.test(formData.emergencyName)) {
        newErrors.emergencyName = "Only alphabets and dots allowed";
    }

    // Emergency Phone (Optional): + and numerics
    if (formData.emergencyPhone.trim() && !phoneRegex.test(formData.emergencyPhone)) {
        newErrors.emergencyPhone = "Only + and numbers allowed";
    }

    // City: Alphabets Mandatory
    if (!formData.city.trim()) {
        newErrors.city = "City is required";
    } else if (!alphaRegex.test(formData.city)) {
        newErrors.city = "Only alphabets allowed";
    }

    // State: Alphabets Mandatory
    if (!formData.state.trim()) {
        newErrors.state = "State is required";
    } else if (!alphaRegex.test(formData.state)) {
        newErrors.state = "Only alphabets allowed";
    }

    // Country: Alphabets Mandatory
    if (!formData.country.trim()) {
        newErrors.country = "Country is required";
    } else if (!alphaRegex.test(formData.country)) {
        newErrors.country = "Only alphabets allowed";
    }

    // Zip Code: Mandatory
    if (!formData.zipCode.trim()) {
        newErrors.zipCode = "Zip code is required";
    }

    // Address: Mandatory
    if (!formData.address.trim()) {
        newErrors.address = "Address is required";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Submit logic
    try {
        const payload = {
            orgCode: isEditMode && editingId ? editingId : undefined, // Include orgCode for updates if needed by DTO
            orgName: formData.name,
            industry: "Information Technology", // Default/Hardcoded for now as per sample or add field
            emailId: formData.email,
            phoneNo: formData.phone,
            address: formData.address,
            city: formData.city,
            state: formData.state,
            country: formData.country,
            zipCode: formData.zipCode,
            status: formData.status.toUpperCase() as 'ACTIVE' | 'PENDING' | 'INACTIVE',
            // Emergency contacts - add if backend supports them, sample didn't explicitly show them but better to send if possible or ignore
        };

        if (isEditMode && editingId) {
            await organizationService.updateOrganization(editingId, payload as any);
            window.location.reload(); 
        } else {
            // Create Logic
            const createPayload = {
                orgName: formData.name,
                industry: "Information Technology",
                emailId: formData.email,
                phoneNo: formData.phone,
                address: formData.address,
                city: formData.city,
                state: formData.state,
                country: formData.country,
                zipCode: formData.zipCode
            };
            await organizationService.createOrganization(createPayload as any);
            window.location.reload();
        }
        
        handleCloseModal();
    } catch (error) {
        console.error("Failed to submit organization", error);
        // Handle error (toast etc)
    }
  };

  const handleDelete = async (orgCode: string) => {
    if (confirm('Are you sure you want to delete this organization?')) {
        try {
            await organizationService.deleteOrganization(orgCode);
            window.location.reload();
        } catch (error) {
            console.error("Failed to delete organization", error);
        }
    }
  };

  return (
    <DashboardLayout>
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-blue-600 rounded-lg text-white shadow-sm">
            <Building2 className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold font-heading text-slate-900 tracking-tight">
              Organization Management
            </h1>
            <p className="text-sm text-slate-500 mt-0.5">
              Manage your fleet organizations and their status
            </p>
          </div>
        </div>
        <button 
          onClick={() => setIsAddModalOpen(true)}
          className="flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors shadow-sm w-full sm:w-auto"
        >
          <Plus className="h-4 w-4" />
          New Organization
        </button>
      </div>
      
      {/* MRT Table handles its own pagination/filtering states internally */}
      <Table
        data={data}
        columns={columns}
        renderTopToolbarCustomActions={() => (
            <h3 className="text-lg font-medium text-slate-700 p-2">
                Organization List
            </h3>
        )}
        state={{
            isLoading,
            pagination,
            sorting,
            columnFilters,
        }}
        manualPagination
        manualSorting
        manualFiltering
        onPaginationChange={setPagination}
        onSortingChange={setSorting}
        onColumnFiltersChange={setColumnFilters}
        rowCount={rowCount}
        enableColumnFilters={true}
      />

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
                >
                    Cancel
                </button>
                <button
                    onClick={handleSubmit}
                    className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-sm transition-colors"
                >
                    {isEditMode ? "Update Organization" : "Add Organization"}
                </button>
            </div>
        }
      >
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
                        onChange={handleSelectChange}
                        options={[
                            { label: "Active", value: "Active" },
                            { label: "Pending", value: "Pending" }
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
                        className={`flex min-h-[80px] w-full rounded-md border bg-white px-3 py-2 pl-10 text-sm placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                            errors.address ? "border-red-500 focus-visible:ring-red-500" : "border-slate-200"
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
      </Dialog>
    </DashboardLayout>
  );
}
