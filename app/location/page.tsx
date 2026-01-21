"use client";

import React from "react";
import Link from "next/link";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { Table } from "@/components/common/Table";
import { Badge } from "@/components/common/Badge";
import Dialog from "@/components/common/Dialog";
import { Input } from "@/components/common/Input";
import { Plus, Edit2, Trash2, MapPin, User, Phone, Mail } from "lucide-react";
import { MRT_ColumnDef } from "material-react-table";
import { Select } from "@/components/common/Select";

interface LocationData {
  id: string;
  name: string;
  address: string;
  contactPerson: string;
  email: string;
  phone: string;
  status: "Active" | "Pending" | "Inactive";
}

const MOCK_LOCATIONS: LocationData[] = [
  {
    id: "LOC001",
    name: "Downtown Tech Park",
    address: "123 Innovation Drive, Sector 5, Bangalore",
    contactPerson: "Rahul Sharma",
    email: "rahul.s@techpark.com",
    phone: "+91 98765 43210",
    status: "Active",
  },
  {
    id: "LOC002",
    name: "Riverside Warehouse",
    address: "45 logistics Way, Riverside Industrial Area, Pune",
    contactPerson: "Anjali Gupta",
    email: "anjali.g@riverside.com",
    phone: "+91 87654 32109",
    status: "Active",
  },
  {
    id: "LOC003",
    name: "Airport Terminal 3",
    address: "Maintenance Zone B, International Airport, Delhi",
    contactPerson: "Vikram Singh",
    email: "v.singh@airport.gov.in",
    phone: "+91 76543 21098",
    status: "Pending",
  },
  {
    id: "LOC004",
    name: "Cloud Nine Corporate Office",
    address: "Level 14, Sky Tower, Gachibowli, Hyderabad",
    contactPerson: "Priya Das",
    email: "p.das@cloudnine.com",
    phone: "+91 65432 10987",
    status: "Inactive",
  },
];

export default function LocationPage() {
  const [isAddModalOpen, setIsAddModalOpen] = React.useState(false);
  const [organizationId, setOrganizationId] = React.useState<string>("");
  const [data] = React.useState<LocationData[]>(MOCK_LOCATIONS);

  const columns: MRT_ColumnDef<LocationData>[] = [
    {
      accessorKey: "name",
      header: "Location Name",
      size: 200,
      Cell: ({ cell }) => (
        <span className="font-medium">{cell.getValue() as string}</span>
      ),
    },
    {
      accessorKey: "address",
      header: "Address",
      size: 300,
    },
    {
      accessorKey: "contactPerson",
      header: "Contact Person",
      size: 150,
    },
    {
      accessorKey: "status",
      header: "Status",
      Cell: ({ cell }) => {
        const status = cell.getValue<string>();
        let variant: "primary" | "warning" | "error" | "neutral" = "neutral";

        if (status === "Active") variant = "primary";
        else if (status === "Pending") variant = "warning";
        else if (status === "Inactive") variant = "error";

        return <Badge variant={variant}>{status}</Badge>;
      },
    },
    {
      id: "actions",
      header: "Actions",
      size: 100,
      Cell: ({ row }) => (
        <div className="flex items-center gap-2">
          <Link href={`/location/add?id=${row.original.id}`}>
            <button className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-md transition-colors">
              <Edit2 className="h-4 w-4" />
            </button>
          </Link>
          <button className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-md transition-colors">
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <DashboardLayout>
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-blue-600 rounded-lg text-white shadow-sm">
            <MapPin className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold font-heading text-slate-900 tracking-tight">
              Location Management
            </h1>
            <p className="text-sm text-slate-500 mt-0.5">
              Manage and monitor your sites and locations
            </p>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 sm:items-end w-full sm:w-auto">
          <div className="space-y-2 w-full sm:w-64">
            <Select
              name="organizationId"
              value={organizationId}
              onChange={(e) => setOrganizationId(e.target.value)}
              options={[
                { label: "All Organization", value: "all" },
                { label: "Alai Technologies", value: "alai" },
              ]}
            />
          </div>

          <Link
            href="/location/add"
            className="flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors shadow-sm w-full sm:w-auto h-10 whitespace-nowrap"
          >
            <Plus className="h-4 w-4" />
            New Location
          </Link>
        </div>
      </div>

      <Table
        data={data}
        columns={columns}
        emptyMessage="No locations found. Click 'Add Location' to get started."
        renderTopToolbarCustomActions={() => (
          <h3 className="text-lg font-medium text-slate-700 p-2">
            Location List
          </h3>
        )}
      />

      {/* <Dialog
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Add New Location"
        maxWidth="2xl"
        footer={
          <div className="flex items-center justify-end gap-3">
            <button
              onClick={() => setIsAddModalOpen(false)}
              className="px-4 py-2 text-sm font-medium text-slate-700 hover:text-slate-900 hover:bg-slate-50 rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={() => setIsAddModalOpen(false)}
              className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-sm transition-colors"
            >
              Add Location
            </button>
          </div>
        }
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-700">
              Location Name *
            </label>
            <Input
              placeholder="Enter location name"
              icon={<MapPin className="h-4 w-4" />}
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-700">
              Contact Person *
            </label>
            <Input
              placeholder="Enter contact name"
              icon={<User className="h-4 w-4" />}
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-700">
              Email Address
            </label>
            <Input
              placeholder="contact@example.com"
              icon={<Mail className="h-4 w-4" />}
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-700">
              Phone Number
            </label>
            <Input
              placeholder="+91 00000 00000"
              icon={<Phone className="h-4 w-4" />}
            />
          </div>
          <div className="space-y-1 sm:col-span-2">
            <label className="text-sm font-medium text-slate-700">
              Full Address *
            </label>
            <textarea
              className="flex min-h-[80px] w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              placeholder="Enter full location address"
            />
          </div>
        </div>
      </Dialog> */}
    </DashboardLayout>
  );
}
