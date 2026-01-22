"use client";

import React from "react";
import { Table } from "@/components/common/Table";
import { Badge } from "@/components/common/Badge";
import { Edit2, Trash2 } from "lucide-react";
import { MRT_ColumnDef } from "material-react-table";
import { Organization } from "@/lib/api/services/organizationService";
import { useOrganization } from "../OrganizationContext";
import { getStatusVariant, formatStatus } from "../organizationUtils";

export function OrganizationTable() {
    const {
        data,
        isLoading,
        rowCount,
        pagination,
        setPagination,
        sorting,
        setSorting,
        columnFilters,
        setColumnFilters,
        handleEdit,
        handleDelete
    } = useOrganization();

    const columns: MRT_ColumnDef<Organization>[] = [
        {
            header: "Organization Name",
            accessorKey: "orgName",
            size: 200,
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
                const status = cell.getValue<string>();
                return (
                    <Badge variant={getStatusVariant(status)}>
                        {formatStatus(status)}
                    </Badge>
                );
            },
        },
        {
            accessorKey: "address",
            header: "Full Address",
            size: 250,
        },
        {
            id: "actions",
            header: "Actions",
            size: 100,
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

    return (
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
    );
}
