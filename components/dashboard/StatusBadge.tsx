interface StatusBadgeProps {
  status: "pass" | "fail" | "warning";
  label: string;
}

export function StatusBadge({ status, label }: StatusBadgeProps) {
  const statusStyles = {
    pass: "bg-green-100 text-green-700 border border-green-300",
    fail: "bg-red-100 text-red-700 border border-red-300",
    warning: "bg-yellow-100 text-yellow-700 border border-yellow-300",
  };

  return (
    <div
      className={`px-3 py-1.5 rounded-lg text-sm font-medium ${statusStyles[status]}`}
    >
      {label}
    </div>
  );
}
