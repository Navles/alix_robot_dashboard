import { MenuItem } from '@/types';

// Navigation menu items
export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    href: '/dashboard',
    icon: 'LayoutDashboard',
  },
  {
    id: 'location',
    label: 'Location',
    href: '/location',
    icon: 'MapPin',
  },
  {
    id: 'robots',
    label: 'Robots',
    href: '/robots',
    icon: 'Bot',
  },
  {
    id: 'sites',
    label: 'Sites & Locations',
    href: '/sites',
    icon: 'MapPin',
  },
  {
    id: 'cleaning',
    label: 'Cleaning Operations',
    href: '/cleaning',
    icon: 'Sparkles',
  },
  {
    id: 'kpi',
    label: 'KPIs & Performance',
    href: '/analytics',
    icon: 'BarChart3',
  },
  {
    id: 'alerts',
    label: 'Alerts & Incidents',
    href: '/alerts',
    icon: 'Bell',
  },
  {
    id: 'maintenance',
    label: 'Maintenance',
    href: '/maintenance',
    icon: 'Wrench',
  },
  {
    id: 'reports',
    label: 'Reports',
    href: '/reports',
    icon: 'FileText',
  },
  {
    id: 'compliance',
    label: 'Compliance & Safety',
    href: '/compliance',
    icon: 'ShieldCheck',
  },
  {
    id: 'organizations',
    label: 'Organization',
    href: '/organizations',
    icon: 'Building2',
  },
];

// API endpoints
export const API_ENDPOINTS = {
  ORGANIZATIONS: '/organizations',
  USERS: '/users',
  AUTH: '/auth',
  REPORTS: '/reports',
} as const;

// Application constants
export const APP_CONSTANTS = {
  DEFAULT_PAGE_SIZE: 10,
  MAX_PAGE_SIZE: 100,
  DEBOUNCE_DELAY: 300,
  REQUEST_TIMEOUT: 30000,
} as const;
