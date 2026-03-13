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
  LogOut,
  LucideIcon,
  Calendar,
  Truck,
  ChevronDown,
  MonitorDot,
  GitCompareArrows,
  Menu,
  X,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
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

export default function Topbar() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setExpandedId(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleMouseEnter = (id: string) => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
      hoverTimeoutRef.current = null;
    }
    setExpandedId(id);
  };

  const handleMouseLeave = () => {
    hoverTimeoutRef.current = setTimeout(() => {
      setExpandedId(null);
    }, 150);
  };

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
    <header
      className="fixed top-0 left-0 right-0 z-50 border-b"
      style={{
        backgroundColor: theme.colors.sidebar.bg,
        borderColor: theme.colors.sidebar.border,
      }}
    >
      <div className="flex items-center h-16 px-4">
        {/* Logo Section */}
        <div className="flex items-center gap-3 shrink-0 mr-6">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1, type: "spring" }}
            className="w-10 h-10 bg-blue-400/10 backdrop-blur-2xl rounded-xl flex items-center justify-center border border-white/20 shadow-[0_0_20px_rgba(59,130,246,0.3)] relative overflow-hidden group shrink-0"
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
              className="w-7 h-7 z-10 drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]"
            />
            <div className="absolute inset-0 rounded-xl border border-blue-400/20 pointer-events-none" />
          </motion.div>
          <h1
            className="text-lg font-bold tracking-wider font-heading whitespace-nowrap hidden sm:block"
            style={{ color: "#ffffff" }}
          >
            ALIX
          </h1>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center flex-1" ref={dropdownRef}>
          <ul className="flex items-center gap-0.5 flex-wrap">
            {MENU_ITEMS.map((item) => {
              const Icon = iconMap[item.icon];
              const isActive = pathname === item.href || item.submenu?.some(sub => pathname === sub.href);
              const isExpanded = expandedId === item.id;
              const hasSubmenu = item.submenu && item.submenu.length > 0;

              return (
                <li
                  key={item.id}
                  className="relative pb-1"
                  onMouseEnter={() => hasSubmenu && handleMouseEnter(item.id)}
                  onMouseLeave={() => hasSubmenu && handleMouseLeave()}
                >
                  {hasSubmenu ? (
                    <Link
                      href={item.submenu?.[0]?.href || item.href}
                      className={cn(
                        "flex items-center gap-1.5 px-2.5 py-2 rounded-lg transition-all duration-200 group relative whitespace-nowrap text-[12px] font-medium",
                        isActive
                          ? "bg-blue-500/20 text-[#1a8cff] shadow-[0_0_10px_rgba(26,140,255,0.3)]"
                          : "text-[#ffffff]/70 hover:bg-white/5 hover:text-white"
                      )}
                    >
                      {Icon && (
                        <Icon
                          className="w-3.5 h-3.5 opacity-80 group-hover:opacity-100 transition-opacity flex-shrink-0"
                          style={{ color: isActive ? "#1a8cff" : "currentColor" }}
                        />
                      )}
                      <span>{item.label}</span>
                      <ChevronDown
                        className={cn(
                          "w-3 h-3 transition-transform duration-300 opacity-40 group-hover:opacity-100",
                          isExpanded ? "rotate-180 text-blue-400" : ""
                        )}
                      />
                    </Link>
                  ) : (
                    <Link
                      href={item.href}
                      onClick={() => setExpandedId(null)}
                      className={cn(
                        "flex items-center gap-1.5 px-2.5 py-2 rounded-lg transition-all duration-200 group relative whitespace-nowrap text-[12px] font-medium",
                        isActive
                          ? "shadow-lg"
                          : ""
                      )}
                      style={{
                        backgroundColor: isActive ? "rgba(26, 140, 255, 0.2)" : "transparent",
                        color: isActive ? "#1a8cff" : theme.colors.sidebar.text,
                        boxShadow: isActive ? "0 0 10px rgba(26, 140, 255, 0.3)" : "none",
                      }}
                      onMouseEnter={(e) => {
                        if (!isActive) {
                          e.currentTarget.style.backgroundColor = theme.colors.sidebar.bgHover;
                          e.currentTarget.style.color = theme.colors.sidebar.textHover;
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
                          className="w-3.5 h-3.5 opacity-80 group-hover:opacity-100 transition-opacity flex-shrink-0"
                          style={{ color: isActive ? "#1a8cff" : "currentColor" }}
                        />
                      )}
                      <span>{item.label}</span>
                      {isActive && (
                        <div className="ml-1 w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse-dot" />
                      )}
                    </Link>
                  )}

                  {/* Dropdown submenu - opens on hover */}
                  {hasSubmenu && isExpanded && (
                    <div
                      className="absolute top-full left-0 pt-1 z-[100]"
                      onMouseEnter={() => handleMouseEnter(item.id)}
                      onMouseLeave={() => handleMouseLeave()}
                    >
                      <motion.div
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        transition={{ duration: 0.15 }}
                        className="min-w-[220px] rounded-xl border shadow-2xl overflow-hidden backdrop-blur-xl"
                        style={{
                          backgroundColor: "rgba(10, 55, 118, 0.98)",
                          borderColor: theme.colors.sidebar.border,
                          boxShadow: "0 20px 40px rgba(0,0,0,0.4), 0 0 20px rgba(26,140,255,0.1)",
                        }}
                      >
                        <div className="py-1.5 px-1.5">
                          {item.submenu?.map((subItem) => {
                            const SubIcon = subItem.icon ? iconMap[subItem.icon] : null;
                            const isSubActive =
                              pathname === subItem.href.split("?")[0] &&
                              searchParams.get("tab") ===
                                new URLSearchParams(subItem.href.split("?")[1]).get("tab");

                            return (
                              <Link
                                key={subItem.id}
                                href={subItem.href}
                                onClick={() => setExpandedId(null)}
                                className={cn(
                                  "flex items-center gap-2.5 px-3 py-2 rounded-lg transition-all duration-200 group relative",
                                  isSubActive
                                    ? "text-[#1a8cff] bg-blue-500/10"
                                    : "text-[#ffffff]/60 hover:text-white hover:bg-white/5"
                                )}
                              >
                                {subItem.icon && SubIcon && (
                                  <SubIcon className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100" />
                                )}
                                <span className="text-[12px] font-medium">
                                  {subItem.label}
                                </span>
                                {isSubActive && (
                                  <div className="ml-auto w-1 h-3 bg-blue-600/60 rounded-full" />
                                )}
                              </Link>
                            );
                          })}
                        </div>
                      </motion.div>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right Section - Logout & Version */}
        <div className="hidden lg:flex items-center gap-3 ml-auto shrink-0">
          <div
            className="text-[10px] px-2 py-1 rounded-md"
            style={{
              color: theme.colors.sidebar.text,
              backgroundColor: "rgba(255,255,255,0.05)",
            }}
          >
            <span className="font-medium opacity-70">v1.0.0</span>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-200 text-white/70 hover:text-white hover:bg-white/10 group"
            title="Logout"
          >
            <LogOut className="w-4 h-4 opacity-80 group-hover:opacity-100 transition-opacity" />
            <span className="text-[12px] font-medium">Logout</span>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden ml-auto text-white/70 hover:text-white p-2 rounded-lg hover:bg-white/10 transition-all"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden overflow-hidden border-t"
            style={{
              backgroundColor: theme.colors.sidebar.bg,
              borderColor: theme.colors.sidebar.border,
            }}
          >
            <nav className="max-h-[70vh] overflow-y-auto py-3 px-3 custom-scrollbar">
              <ul className="space-y-1">
                {MENU_ITEMS.map((item) => {
                  const Icon = iconMap[item.icon];
                  const isActive = pathname === item.href || item.submenu?.some(sub => pathname === sub.href);
                  const isExpanded = expandedId === item.id;
                  const hasSubmenu = item.submenu && item.submenu.length > 0;

                  return (
                    <li key={item.id} className="flex flex-col">
                      {hasSubmenu ? (
                        <button
                          onClick={() => {
                            toggleExpand(item.id);
                            if (expandedId !== item.id && item.submenu?.[0]) {
                              router.push(item.submenu[0].href);
                            }
                          }}
                          className={cn(
                            "flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 group relative w-full",
                            isActive ? "bg-blue-500/10 text-[#1a8cff]" : "text-[#ffffff]/70 hover:bg-white/5 hover:text-white"
                          )}
                        >
                          {Icon && (
                            <Icon
                              className="w-4 h-4 opacity-80 group-hover:opacity-100 transition-opacity flex-shrink-0"
                              style={{ color: isActive ? "#1a8cff" : "currentColor" }}
                            />
                          )}
                          <span className="text-[13px] font-medium flex-1 text-left">
                            {item.label}
                          </span>
                          <ChevronDown
                            className={cn(
                              "w-3.5 h-3.5 transition-transform duration-300 opacity-40 group-hover:opacity-100",
                              isExpanded ? "rotate-180 text-blue-400" : ""
                            )}
                          />
                        </button>
                      ) : (
                        <Link
                          href={item.href}
                          onClick={() => {
                            setMobileMenuOpen(false);
                            setExpandedId(null);
                          }}
                          className={cn(
                            "flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 group relative",
                            isActive ? "shadow-lg" : ""
                          )}
                          style={{
                            backgroundColor: isActive ? "rgba(26, 140, 255, 0.2)" : "transparent",
                            color: isActive ? "#1a8cff" : theme.colors.sidebar.text,
                            boxShadow: isActive ? "0 0 10px rgba(26, 140, 255, 0.3)" : "none",
                          }}
                          onMouseEnter={(e) => {
                            if (!isActive) {
                              e.currentTarget.style.backgroundColor = theme.colors.sidebar.bgHover;
                              e.currentTarget.style.color = theme.colors.sidebar.textHover;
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
                              style={{ color: isActive ? "#1a8cff" : "currentColor" }}
                            />
                          )}
                          <span className="text-[13px] font-medium text-left flex-1">
                            {item.label}
                          </span>
                          {isActive && (
                            <div className="ml-auto w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse-dot" />
                          )}
                        </Link>
                      )}

                      {/* Mobile submenu */}
                      {hasSubmenu && isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="mt-1 ml-4 flex flex-col overflow-hidden"
                        >
                          <div className="ml-3.5 pl-3.5 border-l border-white/5 space-y-0.5">
                            {item.submenu?.map((subItem) => {
                              const SubIcon = subItem.icon ? iconMap[subItem.icon] : null;
                              const isSubActive =
                                pathname === subItem.href.split("?")[0] &&
                                searchParams.get("tab") ===
                                  new URLSearchParams(subItem.href.split("?")[1]).get("tab");

                              return (
                                <li key={subItem.id} className="list-none">
                                  <Link
                                    href={subItem.href}
                                    onClick={() => setMobileMenuOpen(false)}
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

              {/* Mobile Logout */}
              <div className="border-t mt-3 pt-3" style={{ borderColor: theme.colors.sidebar.border }}>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 text-white/70 hover:text-white hover:bg-white/10 w-full group"
                >
                  <LogOut className="w-4 h-4 opacity-80 group-hover:opacity-100 transition-opacity flex-shrink-0" />
                  <span className="text-[13px] font-medium">Logout</span>
                </button>
                <div
                  className="text-xs px-3 mt-2"
                  style={{ color: theme.colors.sidebar.text }}
                >
                  <p className="font-medium">Version 1.0.0</p>
                  <p className="opacity-70 mt-1">© 2026 Alix</p>
                </div>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
