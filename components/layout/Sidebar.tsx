"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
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
  Calendar,
  Truck,
  ChevronDown,
  MonitorDot,
  GitCompareArrows,
  LayoutPanelLeft,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { motion } from "framer-motion";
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
  Calendar,
  Truck,
  MonitorDot,
  GitCompareArrows,
};

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
}

export default function Sidebar({
  isOpen,
  onClose,
  collapsed,
  onToggleCollapse,
}: SidebarProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      localStorage.removeItem("isLoggedIn");
      router.push("/");
    }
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
            <motion.button
              onClick={onToggleCollapse}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.1, type: "spring" }}
              className="w-12 h-12 bg-blue-400/10 backdrop-blur-2xl rounded-xl flex items-center justify-center border border-white/20 shadow-[0_0_20px_rgba(59,130,246,0.3)] relative overflow-hidden group shrink-0 border-none outline-none cursor-pointer"
              title={collapsed ? "Expand" : "Collapse"}
            >
              <motion.div
                animate={{ x: ["-150%", "150%"] }}
                transition={{
                  repeat: Infinity,
                  duration: 2.5,
                  ease: "easeInOut",
                  repeatDelay: 3,
                }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12 z-0"
              />
              <img
                src="/logo.png"
                alt="Logo"
                className="w-8 h-8 z-10 drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]"
              />
              <div className="absolute inset-0 rounded-xl border border-blue-400/20 pointer-events-none" />
            </motion.button>
            {!collapsed && (
              <h1
                className="text-lg font-bold tracking-wider font-heading whitespace-nowrap"
                style={{ color: "#ffffff" }}
              >
                ALIX
              </h1>
            )}
          </div>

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
        <nav className="flex-1 overflow-y-auto py-4 px-3 custom-scrollbar">
          <ul className="space-y-1">
            {MENU_ITEMS.map((item) => {
              const Icon = iconMap[item.icon];
              const isActive = pathname === item.href || item.submenu?.some(sub => pathname === sub.href);
              const isExpanded = expandedId === item.id;
              const hasSubmenu = item.submenu && item.submenu.length > 0;
              const isFleet = item.id === 'fleet-management';

              return (
                <li key={item.id} className="flex flex-col">
                  {hasSubmenu ? (
                    <button
                      onClick={() => {
                        if (!collapsed) {
                          toggleExpand(item.id);
                          // Navigate to first submenu item if opening
                          if (expandedId !== item.id && item.submenu?.[0]) {
                            router.push(item.submenu[0].href);
                          }
                        }
                      }}
                      className={cn(
                        "flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 group relative w-full",
                        isActive ? "bg-blue-500/10 text-[#1a8cff]" : "text-[#ffffff]/70 hover:bg-white/5 hover:text-white"
                      )}
                      style={{
                        justifyContent: collapsed ? "center" : "flex-start",
                      }}
                      title={collapsed ? item.label : ""}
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
                        <>
                          <span className="text-[13px] font-medium flex-1 text-left">
                            {item.label}
                          </span>
                          <ChevronDown
                            className={cn(
                              "w-3.5 h-3.5 transition-transform duration-300 opacity-40 group-hover:opacity-100",
                              isExpanded ? "rotate-180 text-blue-400" : ""
                            )}
                          />
                        </>
                      )}
                    </button>
                  ) : (
                    <Link
                      href={item.href}
                      onClick={() => {
                        onClose();
                        setExpandedId(null); // Auto-collapse submenu when clicking other items
                      }}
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
                        <span className="text-[13px] font-medium text-left flex-1">
                          {item.label}
                        </span>
                      )}
                      {isActive && !collapsed && (
                        <div className="ml-auto w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse-dot" />
                      )}
                    </Link>
                  )}

                  {/* Submenu rendering */}
                  {hasSubmenu && isExpanded && !collapsed && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-1 ml-4 flex flex-col overflow-hidden"
                    >
                      <div className="ml-3.5 pl-3.5 border-l border-white/5 space-y-0.5">
                        {item.submenu?.map((subItem) => {
                          const SubIcon = subItem.icon ? iconMap[subItem.icon] : null;

                          // Simple path check
                          const isSubActive = pathname === (subItem.href.split('?')[0]) &&
                            searchParams.get('tab') === (new URLSearchParams(subItem.href.split('?')[1]).get('tab'));

                          return (
                            <li key={subItem.id} className="list-none">
                              <Link
                                href={subItem.href}
                                onClick={() => onClose()}
                                className={cn(
                                  "flex items-center gap-3 px-3 py-1.5 rounded-md transition-all duration-200 group relative",
                                  isSubActive
                                    ? "text-[#1a8cff] bg-blue-500/10"
                                    : "text-[#ffffff]/40 hover:text-white hover:bg-white/5"
                                )}
                              >
                                {subItem.icon && SubIcon && (
                                  <SubIcon className="w-3 h-3 opacity-60 group-hover:opacity-100" />
                                )}
                                <span className="text-[12px] font-medium">
                                  {subItem.label}
                                </span>
                                {isSubActive && (
                                  <div className="absolute left-0 w-1 h-3 bg-blue-600/60 rounded-full -ml-[19px]" />
                                )}
                              </Link>
                            </li>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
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
