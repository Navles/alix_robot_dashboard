import { LucideIcon } from "lucide-react";

interface MetricCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  status: "neutral" | "success" | "error";
  subtitle?: string;
  trend?: "up" | "down";
  trendValue?: string;
}

export function MetricCard({
  title,
  value,
  icon: Icon,
  status,
  subtitle,
  trend,
  trendValue,
}: MetricCardProps) {
  const statusColors = {
    neutral: "text-slate-400",
    success: "text-green-500",
    error: "text-red-500",
  };

  const bgColors = {
    neutral: "bg-slate-50",
    success: "bg-green-50",
    error: "bg-red-50",
  };

  return (
    <div className="bg-white rounded-lg p-6 border border-gray-200 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-sm text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
          {subtitle && <p className="text-xs text-gray-500 mt-2">{subtitle}</p>}
          {trendValue && (
            <p
              className={`text-xs mt-2 ${
                trend === "up" ? "text-green-600" : "text-red-600"
              }`}
            >
              {trend === "up" ? "↑" : "↓"} {trendValue}
            </p>
          )}
        </div>
        <div className={`p-3 rounded-lg ${bgColors[status]}`}>
          <Icon className={`w-5 h-5 ${statusColors[status]}`} />
        </div>
      </div>
    </div>
  );
}
