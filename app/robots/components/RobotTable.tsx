"use client";

import React from "react";
import { Table } from "@/components/common/Table";
import { Badge } from "@/components/common/Badge";
import { MRT_ColumnDef } from "material-react-table";
import { Bot, Battery, MapPin, Calendar, Eye, Settings } from "lucide-react";
import { Robot, getBatteryColor } from "../robotUtils";
import { useRobot } from "../RobotContext";

export function RobotTable() {
    const {
        filteredRobots,
        setSelectedRobot,
        setIsSpecModalOpen,
        setIsAssignModalOpen,
        setAssigningRobot
    } = useRobot();

    const columns: MRT_ColumnDef<Robot>[] = [
        {
            accessorKey: "id",
            header: "ID",
            Cell: ({ row }) => (
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center">
                        <Bot className="w-4 h-4 text-blue-600" />
                    </div>
                    <div>
                        <span className="font-medium text-slate-900">{row.original.id}</span>
                        <p className="text-xs text-slate-500">{row.original.name}</p>
                    </div>
                </div>
            ),
        },
        {
            accessorKey: "status",
            header: "Status",
            Cell: ({ cell }) => {
                const status = cell.getValue<string>();
                let variant: "primary" | "warning" | "error" | "neutral" = "neutral";
                if (status === "online") variant = "primary";
                else if (status === "warning") variant = "warning";
                else if (status === "offline") variant = "error";
                return <Badge variant={variant}>{status.toUpperCase()}</Badge>;
            },
        },
        {
            accessorKey: "battery",
            header: "Battery",
            Cell: ({ cell }) => {
                const battery = cell.getValue<number>();
                return (
                    <div className="flex items-center gap-2">
                        <Battery className={`w-4 h-4 ${getBatteryColor(battery)}`} />
                        <span className="text-sm font-medium">{battery}%</span>
                    </div>
                );
            },
        },
        {
            accessorKey: "location",
            header: "Location",
            Cell: ({ cell }) => (
                <div className="flex items-center gap-2">
                    <MapPin className="w-3 h-3 text-slate-400" />
                    <span className="text-sm">{cell.getValue() as string}</span>
                </div>
            ),
        },
        {
            accessorKey: "lastMaintenance",
            header: "Last Maintenance",
            Cell: ({ cell }) => (
                <div className="flex items-center gap-2">
                    <Calendar className="w-3 h-3 text-slate-400" />
                    <span className="text-sm">{cell.getValue() as string}</span>
                </div>
            ),
        },
        {
            id: "actions",
            header: "Actions",
            size: 100,
            Cell: ({ row }) => (
                <div className="flex items-center gap-1">
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            setSelectedRobot(row.original);
                            setIsSpecModalOpen(true);
                        }}
                        className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
                        title="View Specifications"
                    >
                        <Eye className="w-4 h-4" />
                    </button>
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            setAssigningRobot(row.original);
                            setIsAssignModalOpen(true);
                        }}
                        className="p-1.5 text-slate-400 hover:bg-slate-50 rounded-md transition-colors"
                        title="Settings / Assign"
                    >
                        <Settings className="w-4 h-4" />
                    </button>
                </div>
            ),
        },
    ];

    return (
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
            <Table
                data={filteredRobots}
                columns={columns}
                muiTableBodyRowProps={({ row }) => ({
                    onClick: () => setSelectedRobot(row.original),
                    className: "cursor-pointer hover:bg-slate-50/50 transition-colors",
                })}
            />
        </div>
    );
}
