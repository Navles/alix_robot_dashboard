"use client";

import React, { useState } from "react";
import { Mail, User, Trash2, Edit } from "lucide-react";
import PageHeader from "@/components/common/PageHeader";
import { Table } from "@/components/common/Table";
import { Badge } from "@/components/common/Badge";
import Dialog from "@/components/common/Dialog";
import { Input } from "@/components/common/Input";
import { Select } from "@/components/common/Select";
import { Button } from "@/components/common/Button";
import { MRT_ColumnDef } from "material-react-table";

interface UserData {
  id: string;
  name: string;
  email: string;
  role: "Admin" | "Supervisor" | "Operator";
  status: "Active" | "Inactive";
  createdAt: string;
}

const mockUsers: UserData[] = [
  {
    id: "1",
    name: "John Smith",
    email: "john.smith@alix.com",
    role: "Admin",
    status: "Active",
    createdAt: "2024-01-15",
  },
  {
    id: "2",
    name: "Jane Doe",
    email: "jane.doe@alix.com",
    role: "Supervisor",
    status: "Active",
    createdAt: "2024-02-20",
  },
  {
    id: "3",
    name: "Mike Johnson",
    email: "mike.johnson@alix.com",
    role: "Operator",
    status: "Active",
    createdAt: "2024-03-10",
  },
  {
    id: "4",
    name: "Sarah Williams",
    email: "sarah.williams@alix.com",
    role: "Supervisor",
    status: "Inactive",
    createdAt: "2024-01-05",
  },
];

export default function UserManagementPage() {
  const [users, setUsers] = useState<UserData[]>(mockUsers);
  const [isOpen, setIsOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "Operator" as "Admin" | "Supervisor" | "Operator",
    status: "Active" as "Active" | "Inactive",
  });

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      password: "",
      role: "Operator",
      status: "Active",
    });
    setEditingId(null);
  };

  const handleOpenDialog = () => {
    resetForm();
    setIsOpen(true);
  };

  const handleAddUser = () => {
    if (!formData.name || !formData.email) {
      alert("Please fill in all required fields");
      return;
    }

    if (editingId) {
      setUsers(
        users.map((u) =>
          u.id === editingId
            ? {
                ...u,
                name: formData.name,
                email: formData.email,
                role: formData.role,
                status: formData.status,
              }
            : u,
        ),
      );
    } else {
      const newUser: UserData = {
        id: Date.now().toString(),
        name: formData.name,
        email: formData.email,
        role: formData.role,
        status: formData.status,
        createdAt: new Date().toISOString().split("T")[0],
      };
      setUsers([...users, newUser]);
    }

    setIsOpen(false);
    resetForm();
  };

  const handleEdit = (user: UserData) => {
    setFormData({
      name: user.name,
      email: user.email,
      password: "",
      role: user.role,
      status: user.status,
    });
    setEditingId(user.id);
    setIsOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this user?")) {
      setUsers(users.filter((u) => u.id !== id));
    }
  };

  const columns: MRT_ColumnDef<UserData>[] = [
    {
      accessorKey: "name",
      header: "Name",
      Cell: ({ row }) => (
        <div className="flex items-center gap-2">
          <User className="w-4 h-4 text-gray-400" />
          <span>{row.original.name}</span>
        </div>
      ),
    },
    {
      accessorKey: "email",
      header: "Email",
      Cell: ({ row }) => (
        <div className="flex items-center gap-2">
          <Mail className="w-4 h-4 text-gray-400" />
          <span>{row.original.email}</span>
        </div>
      ),
    },
    {
      accessorKey: "role",
      header: "Role",
      Cell: ({ row }) => (
        <Badge
          variant={
            row.original.role === "Admin"
              ? "primary"
              : row.original.role === "Supervisor"
              ? "warning"
              : "info"
          }
        >
          {row.original.role}
        </Badge>
      ),
    },
    {
      accessorKey: "status",
      header: "Status",
      Cell: ({ row }) => (
        <Badge
          variant={row.original.status === "Active" ? "success" : "error"}
        >
          {row.original.status}
        </Badge>
      ),
    },
    {
      accessorKey: "createdAt",
      header: "Created Date",
      Cell: ({ row }) => new Date(row.original.createdAt).toLocaleDateString(),
    },
    {
      header: "Actions",
      Cell: ({ row }) => (
        <div className="flex gap-2">
          <button
            onClick={() => handleEdit(row.original)}
            className="p-1 hover:bg-blue-100 rounded transition-colors"
            title="Edit user"
          >
            <Edit className="w-4 h-4 text-blue-600" />
          </button>
          <button
            onClick={() => handleDelete(row.original.id)}
            className="p-1 hover:bg-red-100 rounded transition-colors"
            title="Delete user"
          >
            <Trash2 className="w-4 h-4 text-red-600" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <PageHeader
          title="User Management"
          description="Manage system users and their roles"
        />
        <Button onClick={handleOpenDialog}>Add User</Button>
      </div>

      <Table<UserData>
        data={users}
        columns={columns}
        enableColumnFilters={true}
        enableSorting={true}
        enablePagination={true}
      />

      <Dialog
        isOpen={isOpen}
        onClose={() => {
          setIsOpen(false);
          resetForm();
        }}
        title={editingId ? "Edit User" : "Add New User"}
      >
        <div className="space-y-4">
          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-700">Full Name</label>
            <Input
              placeholder="Enter full name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-700">Email</label>
            <Input
              type="email"
              placeholder="Enter email address"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
            />
          </div>
          {!editingId && (
            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-700">Password</label>
              <Input
                type="password"
                placeholder="Enter password"
                value={formData.password}
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
              />
            </div>
          )}
          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-700">Role</label>
            <Select
              value={formData.role}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  role: e.target.value as "Admin" | "Supervisor" | "Operator",
                })
              }
              options={[
                { label: "Admin", value: "Admin" },
                { label: "Supervisor", value: "Supervisor" },
                { label: "Operator", value: "Operator" },
              ]}
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-700">Status</label>
            <Select
              value={formData.status}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  status: e.target.value as "Active" | "Inactive",
                })
              }
              options={[
                { label: "Active", value: "Active" },
                { label: "Inactive", value: "Inactive" },
              ]}
            />
          </div>
          <div className="flex gap-3 pt-4">
            <Button onClick={handleAddUser} className="flex-1">
              {editingId ? "Update User" : "Add User"}
            </Button>
            <Button
              onClick={() => {
                setIsOpen(false);
                resetForm();
              }}
              variant="secondary"
              className="flex-1"
            >
              Cancel
            </Button>
          </div>
        </div>
      </Dialog>
    </div>
  );
}
