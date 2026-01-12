"use client";

import { ReactNode, useState } from 'react';
import Sidebar from './Sidebar';
import { theme } from '@/lib/theme';
import { Menu } from 'lucide-react';

interface DashboardLayoutProps {
  children: ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen" style={{ backgroundColor: theme.colors.background.main }}>
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      
      {/* Main Content Area */}
      <main
        className="flex-1 ml-5 transition-all duration-300 w-full"
        style={{
          // On mobile, margin is 0. On desktop, it matches sidebar width.
          // We handle this via CSS media query logic or responsive classes if theme value is static.
          // Since theme.spacing.sidebar.width is a JS variable, we'll use a responsive approach.
        }}
      >
        {/* We use a wrapper div or dynamic style for margin */}
        <div className="md:ml-[260px] min-h-screen flex flex-col">
          {/* Header */}
          <header
            className="sticky top-0 z-10 border-b bg-white shadow-sm"
            style={{
              height: theme.spacing.header.height,
              borderColor: theme.colors.border.light,
            }}
          >
            <div className="h-full px-4 md:px-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                {/* Mobile Toggle Button */}
                <button
                  onClick={() => setSidebarOpen(true)}
                  className="p-2 -ml-2 text-slate-500 hover:text-slate-700 md:hidden"
                >
                  <Menu className="w-6 h-6" />
                </button>
                
                <h2 className="text-xl font-semibold" style={{ color: theme.colors.text.primary }}>
                  {/* Page title placeholder */}
                </h2>
              </div>
              
              <div className="flex items-center gap-4">
                {/* Add user menu, notifications, etc. here */}
              </div>
            </div>
          </header>

          {/* Page Content */}
          <div className="p-4 md:p-6 flex-1">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
