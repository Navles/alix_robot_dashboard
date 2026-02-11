"use client";

import React from "react";
import { Table } from "@/components/common/Table";
import { Badge } from "@/components/common/Badge";
import { Edit2, Trash2, Bot } from "lucide-react";
import { MRT_ColumnDef } from "material-react-table";
import { useSchedule } from "../ScheduleContext";
import { Schedule } from "../types";

export function ScheduleTable() {
    const { schedules, isLoading, deleteSchedule, setEditingSchedule } = useSchedule();

    const handleDelete = async (id: string) => {
        if (window.confirm("Are you sure you want to delete this schedule?")) {
            await deleteSchedule(id);
        }
    };

    const columns: MRT_ColumnDef<Schedule>[] = [
        {
            accessorKey: "heading",
            header: "Schedule Name",
            size: 200,
            Cell: ({ row }) => (
                <div className="flex flex-col">
                    <span className="font-medium text-slate-800">{row.original.heading}</span>
                    {row.original.robotName && (
                        <div className="flex items-center gap-1.5 mt-1">
                            <Bot className="w-3 h-3 text-slate-400" />
                            <span className="text-xs text-slate-500">{row.original.robotName}</span>
                        </div>
                    )}
                </div>
            ),
        },
        {
            accessorKey: "time",
            header: "Time",
            size: 100,
            Cell: ({ cell }) => (
                <span className="text-slate-800 font-medium">{cell.getValue() as string}</span>
            ),
        },
        {
            accessorKey: "frequency",
            header: "Frequency",
            size: 120,
            Cell: ({ cell }) => {
                const freq = cell.getValue<string>();
                return (
                    <span className="text-slate-600 capitalize">{freq}</span>
                );
            },
        },
        {
            accessorKey: "location",
            header: "Location",
            size: 150,
            Cell: ({ row }) => (
                <div className="flex flex-col">
                    <span className="text-slate-800">{row.original.location}</span>
                    <span className="text-xs text-slate-500">
                        {row.original.floor} • {row.original.restroom}
                    </span>
                </div>
            ),
        },
        {
            accessorKey: "cleaningType",
            header: "Type",
            size: 120,
            Cell: ({ cell }) => (
                <span className="text-slate-600">{cell.getValue() as string}</span>
            ),
        },
        {
            accessorKey: "status",
            header: "Status",
            Cell: ({ cell }) => {
                const status = cell.getValue<string>();
                let variant: "primary" | "warning" | "error" | "neutral" = "neutral";

                if (status === "active") variant = "primary";
                else if (status === "pending") variant = "warning";
                else if (status === "inactive") variant = "error";

                return <Badge variant={variant}>{status.toUpperCase()}</Badge>;
            },
        },
        {
            id: "actions",
            header: "Actions",
            size: 100,
            Cell: ({ row }) => (
                <div className="flex items-center gap-2">
                    <button
                        onClick={() => setEditingSchedule(row.original)}
                        className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
                    >
                        <Edit2 className="h-4 w-4" />
                    </button>
                    <button
                        onClick={() => handleDelete(row.original.id)}
                        className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-md transition-colors"
                    >
                        <Trash2 className="h-4 w-4" />
                    </button>
                </div>
            ),
        },
    ];

    return (
        <Table
            data={schedules}
            columns={columns}
            state={{
                isLoading
            }}
            emptyMessage="No schedules found. Click 'Create New Schedule' to get started."
            renderTopToolbarCustomActions={() => (
                <h3 className="text-lg font-medium text-slate-700 p-2">
                    Schedule List
                </h3>
            )}
        />
    );
}
