"use client";
import { MetricCard } from "@/components/dashboard/MetricCard";
import { StatusBadge } from "@/components/dashboard/StatusBadge";
import { ProgressRing } from "@/components/dashboard/ProgressRing";
import {
  Bot,
  Activity,
  WifiOff,
  ShieldCheck,
  Bell,
  CheckCircle2,
  Clock,
  XCircle,
  AlertTriangle,
} from "lucide-react";

const topIssues = [
  {
    id: 1,
    message: "Robot R-03 missed 2 cleanings",
    severity: "warning" as const,
  },
  {
    id: 2,
    message: "Peak-hour congestion on Floor 2",
    severity: "warning" as const,
  },
  { id: 3, message: "Low battery alert on R-12", severity: "warning" as const },
  { id: 4, message: "Maintenance due for R-08", severity: "warning" as const },
];

export default function Dashboard() {
  return (
    <div className="w-full min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-sm text-gray-600 mt-1">
              Real-time fleet monitoring and performance overview
            </p>
          </div>
          <div className="flex items-center gap-3">
            <StatusBadge status="pass" label="SLA: PASS" />
            <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-lg border border-gray-200">
              <Bell className="w-4 h-4 text-yellow-500" />
              <span className="text-sm font-medium text-gray-900">
                4 Alerts
              </span>
            </div>
          </div>
        </div>

        {/* Top Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <MetricCard
            title="Total Robots"
            value={25}
            icon={Bot}
            status="neutral"
            subtitle="Fleet size"
          />
          <MetricCard
            title="Active"
            value={22}
            icon={Activity}
            status="success"
            trend="up"
            trendValue="2 from yesterday"
          />
          <MetricCard
            title="Offline"
            value={3}
            icon={WifiOff}
            status="error"
            subtitle="Requires attention"
          />
          <MetricCard
            title="SLA Status"
            value="PASS"
            icon={ShieldCheck}
            status="success"
            subtitle="All targets met"
          />
        </div>

        {/* Performance Rings & Today's Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Performance Metrics */}
          <div className="lg:col-span-2 bg-white rounded-xl p-6 border border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">
              Performance Metrics
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="flex flex-col items-center">
                <ProgressRing value={96} label="Completion" status="success" />
                <span className="text-xs text-gray-500 mt-2">Target: 95%</span>
              </div>
              <div className="flex flex-col items-center">
                <ProgressRing value={98} label="Uptime" status="success" />
                <span className="text-xs text-gray-500 mt-2">Target: 97%</span>
              </div>
              <div className="flex flex-col items-center">
                <ProgressRing value={92} label="Hygiene" status="success" />
                <span className="text-xs text-gray-500 mt-2">
                  Score: 92/100
                </span>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="w-[120px] h-[120px] rounded-full bg-blue-100 border-4 border-blue-500 flex flex-col items-center justify-center">
                  <span className="text-2xl font-bold text-blue-600">4.2</span>
                  <span className="text-xs text-gray-600">hrs/day</span>
                </div>
                <span className="text-xs text-gray-500 mt-2">
                  Labor Savings
                </span>
              </div>
            </div>
          </div>

          {/* Today's Summary */}
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Today's Summary
            </h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-blue-100">
                    <Clock className="w-4 h-4 text-blue-600" />
                  </div>
                  <span className="text-sm font-medium text-gray-900">
                    Planned
                  </span>
                </div>
                <span className="text-xl font-bold text-gray-900">120</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-green-100">
                    <CheckCircle2 className="w-4 h-4 text-green-600" />
                  </div>
                  <span className="text-sm font-medium text-gray-900">
                    Complete
                  </span>
                </div>
                <span className="text-xl font-bold text-green-600">115</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-red-100">
                    <XCircle className="w-4 h-4 text-red-600" />
                  </div>
                  <span className="text-sm font-medium text-gray-900">
                    Missed
                  </span>
                </div>
                <span className="text-xl font-bold text-red-600">5</span>
              </div>
            </div>
          </div>
        </div>

        {/* Top Issues */}
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">
              Top Issues Today
            </h2>
            <span className="text-xs text-gray-500">
              Last updated: Just now
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {topIssues.map((issue) => (
              <div
                key={issue.id}
                className="flex items-center gap-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg"
              >
                <AlertTriangle className="w-4 h-4 text-yellow-600 flex-shrink-0" />
                <span className="text-sm text-gray-900">{issue.message}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Organization Performance Chart */}
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Organization Performance
          </h2>
          <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg border border-gray-200">
            <div className="text-center">
              <div className="flex items-end justify-center gap-2 h-40 mb-4">
                {[40, 65, 80, 55, 90, 75, 85].map((height, i) => (
                  <div
                    key={i}
                    className="w-8 bg-blue-500 rounded-t transition-all hover:bg-blue-600"
                    style={{ height: `${height}%` }}
                  />
                ))}
              </div>
              <p className="text-sm text-gray-600">Weekly Performance Trends</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
