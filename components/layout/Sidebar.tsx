"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Building2,
  Users,
  BarChart3,
  FileText,
  Settings,
  Bot,
  MapPin,
  Sparkles,
  Bell,
  Wrench,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  LogOut,
  LucideIcon,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { MENU_ITEMS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { theme } from "@/lib/theme";

// Icon mapping
const iconMap: Record<string, LucideIcon> = {
  LayoutDashboard,
  Building2,
  Users,
  BarChart3,
  FileText,
  Settings,
  Bot,
  MapPin,
  Sparkles,
  Bell,
  Wrench,
  ShieldCheck,
};

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      localStorage.removeItem("isLoggedIn");
      router.push("/");
    }
  };

  const handleCollapseToggle = () => {
    setCollapsed(!collapsed);
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed left-0 top-0 h-screen flex flex-col border-r transition-all duration-300 z-50 md:translate-x-0",
          isOpen ? "translate-x-0" : "-translate-x-full",
        )}
        style={{
          width: collapsed ? "80px" : theme.spacing.sidebar.width,
          backgroundColor: theme.colors.sidebar.bg,
          borderColor: theme.colors.sidebar.border,
        }}
      >
        {/* Logo Section */}
        <div
          className="flex items-center justify-between border-b px-4"
          style={{
            height: theme.spacing.header.height,
            borderColor: theme.colors.sidebar.border,
          }}
        >
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <div className="bg-white/10 p-1.5 rounded-lg flex-shrink-0 animate-logo-glow">
              <img
                src="/logo.png"
                alt="Logo"
                style={{
                  width: "32px",
                  height: "32px",
                  objectFit: "contain",
                }}
                onClick={() => {
                  if (collapsed) {
                    handleCollapseToggle();
                  }
                }}
              />
            </div>
            {!collapsed && (
              <h1
                className="text-lg font-bold tracking-wider font-heading whitespace-nowrap"
                style={{ color: "#ffffff" }}
              >
                ALIX
              </h1>
            )}
          </div>

          {/* Toggle Button */}
          <button
            onClick={handleCollapseToggle}
            className="text-white/50 hover:text-white hover:bg-white/10 transition-colors p-1.5 rounded flex-shrink-0"
            title={collapsed ? "Expand" : "Collapse"}
          >
            {collapsed ? null : <ChevronLeft size={18} />}
          </button>

          {/* Mobile Close Button */}
          {isOpen && (
            <button
              onClick={onClose}
              className="text-white/50 hover:text-white transition-colors md:hidden ml-2"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 overflow-y-auto py-4 px-3">
          <ul className="space-y-1">
            {MENU_ITEMS.map((item) => {
              const Icon = iconMap[item.icon];
              const isActive = pathname === item.href;

              return (
                <li key={item.id} title={collapsed ? item.label : ""}>
                  <Link
                    href={item.href}
                    onClick={() => onClose()}
                    className={cn(
                      "flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 group relative",
                      isActive ? "shadow-lg bg-blue-500/20" : "",
                    )}
                    style={{
                      backgroundColor: isActive
                        ? "rgba(26, 140, 255, 0.2)"
                        : "transparent",
                      color: isActive ? "#1a8cff" : theme.colors.sidebar.text,
                      boxShadow: isActive
                        ? "0 0 10px rgba(26, 140, 255, 0.3)"
                        : "none",
                      justifyContent: collapsed ? "center" : "flex-start",
                      paddingLeft: collapsed ? "12px" : "12px",
                      paddingRight: collapsed ? "12px" : "12px",
                    }}
                    onMouseEnter={(e) => {
                      if (!isActive) {
                        e.currentTarget.style.backgroundColor =
                          theme.colors.sidebar.bgHover;
                        e.currentTarget.style.color =
                          theme.colors.sidebar.textHover;
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!isActive) {
                        e.currentTarget.style.backgroundColor = "transparent";
                        e.currentTarget.style.backgroundColor = "transparent";
                        e.currentTarget.style.color = theme.colors.sidebar.text;
                      }
                    }}
                  >
                    {Icon && (
                      <Icon
                        className="w-4 h-4 opacity-80 group-hover:opacity-100 transition-opacity flex-shrink-0"
                        style={{
                          color: isActive ? "#1a8cff" : "currentColor",
                        }}
                      />
                    )}
                    {!collapsed && (
                      <span className="text-[13px] font-medium">
                        {item.label}
                      </span>
                    )}
                    {isActive && !collapsed && (
                      <div className="ml-auto w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse-dot" />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Footer Section */}
        <div
          className="border-t p-4 flex flex-col gap-4"
          style={{
            borderColor: theme.colors.sidebar.border,
          }}
        >
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 text-white/70 hover:text-white hover:bg-white/10 w-full group"
            style={{
              justifyContent: collapsed ? "center" : "flex-start",
            }}
            title={collapsed ? "Logout" : ""}
          >
            <LogOut className="w-4 h-4 opacity-80 group-hover:opacity-100 transition-opacity flex-shrink-0" />
            {!collapsed && (
              <span className="text-[13px] font-medium">Logout</span>
            )}
          </button>

          {!collapsed && (
            <div
              className="text-xs px-3"
              style={{ color: theme.colors.sidebar.text }}
            >
              <p className="font-medium">Version 1.0.0</p>
              <p className="opacity-70 mt-1">© 2026 Alix</p>
            </div>
          )}
        </div>
      </aside>
    </>
  );
}
