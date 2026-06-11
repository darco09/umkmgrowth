import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface DashboardCardProps {
  title: string;
  value: string;
  icon: LucideIcon;
  trend?: string;
  variant?: "default" | "success" | "danger" | "info";
}

const variantStyles = {
  default: "bg-white border-slate-200",
  success: "bg-emerald-50 border-emerald-200",
  danger: "bg-red-50 border-red-200",
  info: "bg-blue-50 border-blue-200",
};

const iconStyles = {
  default: "bg-slate-100 text-slate-600",
  success: "bg-emerald-100 text-emerald-600",
  danger: "bg-red-100 text-red-600",
  info: "bg-blue-100 text-blue-600",
};

export function DashboardCard({
  title,
  value,
  icon: Icon,
  trend,
  variant = "default",
}: DashboardCardProps) {
  return (
    <div
      className={cn(
        "rounded-xl border p-5 shadow-sm",
        variantStyles[variant]
      )}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <p className="mt-2 text-2xl font-bold text-slate-900">{value}</p>
          {trend && (
            <p className="mt-1 text-xs text-slate-500">{trend}</p>
          )}
        </div>
        <div
          className={cn(
            "flex h-10 w-10 items-center justify-center rounded-lg",
            iconStyles[variant]
          )}
        >
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </div>
  );
}
