import { MenuItem } from "@/types";

// Navigation menu items
export const MENU_ITEMS: MenuItem[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    href: "/dashboard",
    icon: "LayoutDashboard",
  },
  {
    id: "sites",
    label: "Sites & Locations",
    href: "/location",
    icon: "MapPin",
  },
  {
    id: "robots",
    label: "Robots",
    href: "/robots",
    icon: "Bot",
  },
  {
    id: "fleet-management",
    label: "Fleet Management",
    href: "/fleet-management",
    icon: "Truck",
  },
  {
    id: "cleaning",
    label: "Cleaning Operations",
    href: "/cleaning",
    icon: "Sparkles",
  },
  {
    id: "schedules",
    label: "Schedule",
    href: "/schedules",
    icon: "Calendar",
  },
  {
    id: "kpi",
    label: "KPIs & Performance",
    href: "/analytics",
    icon: "BarChart3",
  },
  {
    id: "alerts",
    label: "Alerts & Incidents",
    href: "/alerts",
    icon: "Bell",
  },
  {
    id: "maintenance",
    label: "Maintenance",
    href: "/maintenance",
    icon: "Wrench",
  },
  {
    id: "reports",
    label: "Reports",
    href: "/reports",
    icon: "FileText",
  },
  {
    id: "compliance",
    label: "Compliance & Safety",
    href: "/compliance",
    icon: "ShieldCheck",
  },
  {
    id: "organizations",
    label: "Organization",
    href: "/organizations",
    icon: "Building2",
  },
  {
    id: "user-management",
    label: "User Management",
    href: "/user-management",
    icon: "Users",
  },
];

// API endpoints
export const API_ENDPOINTS = {
  ORGANIZATIONS: "/organizations",
  USERS: "/users",
  AUTH: "/auth",
  REPORTS: "/reports",
} as const;

// Application constants
export const APP_CONSTANTS = {
  DEFAULT_PAGE_SIZE: 10,
  MAX_PAGE_SIZE: 100,
  DEBOUNCE_DELAY: 300,
  REQUEST_TIMEOUT: 30000,
} as const;
