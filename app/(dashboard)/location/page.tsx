"use client";

import React from "react";
import Link from "next/link";
import { Table } from "@/components/common/Table";
import { Badge } from "@/components/common/Badge";
import { Plus, Edit2, Trash2, MapPin } from "lucide-react";
import { MRT_ColumnDef } from "material-react-table";
import { Select } from "@/components/common/Select";
import { locationService, Location } from "@/lib/api/services/locationService";
import { organizationService, Organization } from "@/lib/api/services/organizationService";
import { useEffect, useState, useCallback } from "react";

export default function LocationPage() {
  const [organizationId, setOrganizationId] = useState<string>("");
  const [data, setData] = useState<Location[]>([]);
  const [organizations, setOrganizations] = useState<Organization[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [pagination, setPagination] = useState({
    pageIndex: 0,
    pageSize: 10,
  });
  const [totalRows, setTotalRows] = useState(0);

  const fetchOrganizations = async () => {
    try {
      // Fetch organizations with empty parameters as requested
      const response = await organizationService.getOrganizations({});
      if (response && response.data && response.data.length > 0) {
        setOrganizations(response.data);
        // Set first organization as default if none selected
        if (!organizationId || organizationId === "all") {
          setOrganizationId(response.data[0].orgCode);
        }
      }
    } catch (error) {
      console.error("Error fetching organizations:", error);
    }
  };

  const fetchLocations = useCallback(async () => {
    setIsLoading(true);
    try {
      let response;

      if (!organizationId || organizationId === "all") {
        setIsLoading(false);
        return;
      }

      response = await locationService.getLocations({
        pageNo: pagination.pageIndex,
        pageSize: pagination.pageSize,
        sortBy: "locationName",
        organizationCode: organizationId,
      });

      if (response) {
        setData(response.data || []);
        setTotalRows(response.total || 0);
      }
    } catch (error) {
      console.error("Error fetching locations:", error);
    } finally {
      setIsLoading(false);
    }
  }, [organizationId, pagination.pageIndex, pagination.pageSize]);

  useEffect(() => {
    fetchOrganizations();
  }, []);

  useEffect(() => {
    fetchLocations();
  }, [fetchLocations]);

  const handleDelete = async (locationCode: string) => {
    if (window.confirm("Are you sure you want to delete this location?")) {
      try {
        await locationService.deleteLocation(locationCode);
        fetchLocations();
      } catch (error) {
        console.error("Failed to delete location:", error);
      }
    }
  };

  const columns: MRT_ColumnDef<Location>[] = [
    {
      accessorKey: "locationName",
      header: "Location Name",
      size: 200,
      Cell: ({ cell }) => (
        <span className="font-medium text-slate-800">{cell.getValue() as string}</span>
      ),
    },
    {
      accessorKey: "address",
      header: "Address",
      size: 300,
      Cell: ({ cell }) => (
        <span className="text-slate-600 line-clamp-1">{cell.getValue() as string}</span>
      ),
    },
    {
      accessorKey: "contactName",
      header: "Contact Person",
      size: 150,
    },
    {
      accessorKey: "status",
      header: "Status",
      Cell: ({ cell }) => {
        const status = cell.getValue<string>();
        let variant: "primary" | "warning" | "error" | "neutral" = "neutral";

        if (status === "ACTIVE") variant = "primary";
        else if (status === "PENDING") variant = "warning";
        else if (status === "INACTIVE") variant = "error";

        return <Badge variant={variant}>{status}</Badge>;
      },
    },
    {
      id: "actions",
      header: "Actions",
      size: 100,
      Cell: ({ row }) => (
        <div className="flex items-center gap-2">
          <Link href={`/location/add?id=${row.original.locationCode}`}>
            <button className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-md transition-colors">
              <Edit2 className="h-4 w-4" />
            </button>
          </Link>
          <button
            onClick={() => handleDelete(row.original.locationCode)}
            className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-md transition-colors"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <>
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-blue-600 rounded-lg text-white shadow-sm">
            <MapPin className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold font-heading text-slate-900 tracking-tight">
              Site & Locations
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
              options={organizations.map(org => ({ label: org.orgName, value: org.orgCode }))}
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
        manualPagination
        rowCount={totalRows}
        onPaginationChange={setPagination}
        state={{
          pagination,
          isLoading
        }}
        emptyMessage="No locations found. Click 'Add Location' to get started."
        renderTopToolbarCustomActions={() => (
          <h3 className="text-lg font-medium text-slate-700 p-2">
            Location List
          </h3>
        )}
      />
    </>
  );
}
