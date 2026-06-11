"use client";

import { useEffect, useState } from "react";
import { AppLayout } from "@/components/AppLayout";
import { DashboardCard } from "@/components/DashboardCard";
import { RevenueChart } from "@/components/Chart";
import { formatCurrency, getMonthRange } from "@/lib/utils";
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Receipt,
} from "lucide-react";
import { ChartDataPoint } from "@/types";

interface DashboardData {
  totalRevenue: number;
  totalExpense: number;
  netProfit: number;
  transactionCount: number;
  chartData: ChartDataPoint[];
}

export default function DashboardPage() {
  const now = new Date();
  const [month, setMonth] = useState(now.getMonth());
  const [year, setYear] = useState(now.getFullYear());
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchDashboard() {
      setLoading(true);
      const { startDate, endDate } = getMonthRange(year, month);
      const res = await fetch(
        `/api/dashboard?startDate=${startDate}&endDate=${endDate}`
      );
      if (res.ok) {
        const json = await res.json();
        setData(json);
      }
      setLoading(false);
    }
    fetchDashboard();
  }, [month, year]);

  const monthNames = [
    "Januari", "Februari", "Maret", "April", "Mei", "Juni",
    "Juli", "Agustus", "September", "Oktober", "November", "Desember",
  ];

  return (
    <AppLayout>
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
          <p className="mt-1 text-sm text-slate-500">
            Ringkasan kondisi bisnis Anda
          </p>
        </div>
        <div className="flex items-center gap-2">
          <select
            value={month}
            onChange={(e) => setMonth(Number(e.target.value))}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
          >
            {monthNames.map((name, i) => (
              <option key={name} value={i}>
                {name}
              </option>
            ))}
          </select>
          <select
            value={year}
            onChange={(e) => setYear(Number(e.target.value))}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
          >
            {[now.getFullYear() - 1, now.getFullYear()].map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </div>
      </div>

      {loading ? (
        <div className="flex h-64 items-center justify-center">
          <p className="text-slate-500">Memuat data...</p>
        </div>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <DashboardCard
              title="Total Omzet"
              value={formatCurrency(data?.totalRevenue || 0)}
              icon={TrendingUp}
              variant="success"
            />
            <DashboardCard
              title="Total Pengeluaran"
              value={formatCurrency(data?.totalExpense || 0)}
              icon={TrendingDown}
              variant="danger"
            />
            <DashboardCard
              title="Laba Bersih"
              value={formatCurrency(data?.netProfit || 0)}
              icon={DollarSign}
              variant={(data?.netProfit || 0) >= 0 ? "success" : "danger"}
            />
            <DashboardCard
              title="Jumlah Transaksi"
              value={String(data?.transactionCount || 0)}
              icon={Receipt}
              variant="info"
            />
          </div>

          <div className="mt-8">
            <RevenueChart data={data?.chartData || []} />
          </div>
        </>
      )}
    </AppLayout>
  );
}
