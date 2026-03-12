export interface MenuItem {
  id: string;
  label: string;
  href: string;
  icon: string;
  submenu?: {
    id: string;
    label: string;
    href: string;
    icon?: string;
  }[];
}

// API Response interfaces
export interface ApiResponse<T = any> {
  data: T;
  message?: string;
  status: number;
}

export interface ApiError {
  message: string;
  status: number;
  errors?: Record<string, string[]>;
}

// Pagination interfaces
export interface PaginationParams {
  page: number;
  pageSize: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}
