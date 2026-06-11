"use client";

import { useState } from "react";
import { AppLayout } from "@/components/AppLayout";
import { formatCurrency, getReportDateRange } from "@/lib/utils";
import { FileText, Download } from "lucide-react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

type ReportType = "daily" | "weekly" | "monthly";

interface ReportData {
  totalRevenue: number;
  totalExpense: number;
  netProfit: number;
  transactionCount: number;
}

export default function ReportsPage() {
  const [reportType, setReportType] = useState<ReportType>("monthly");
  const [data, setData] = useState<ReportData | null>(null);
  const [loading, setLoading] = useState(false);
  const [generated, setGenerated] = useState(false);

  async function generateReport() {
    setLoading(true);
    const { startDate, endDate } = getReportDateRange(reportType);

    const res = await fetch(
      `/api/dashboard?startDate=${startDate}&endDate=${endDate}`
    );

    if (res.ok) {
      const json = await res.json();
      setData(json);
      setGenerated(true);
    }
    setLoading(false);
  }

  function exportPDF() {
    if (!data) return;

    const { startDate, endDate } = getReportDateRange(reportType);
    const typeLabel = {
      daily: "Harian",
      weekly: "Mingguan",
      monthly: "Bulanan",
    }[reportType];

    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();

    doc.setFontSize(18);
    doc.setTextColor(16, 185, 129);
    doc.text("UMKM Growth Hub", pageWidth / 2, 20, { align: "center" });

    doc.setFontSize(14);
    doc.setTextColor(30, 41, 59);
    doc.text(`Laporan Bisnis ${typeLabel}`, pageWidth / 2, 30, {
      align: "center",
    });

    doc.setFontSize(10);
    doc.setTextColor(100, 116, 139);
    doc.text(`Periode: ${startDate} s/d ${endDate}`, pageWidth / 2, 38, {
      align: "center",
    });

    autoTable(doc, {
      startY: 50,
      head: [["Keterangan", "Nilai"]],
      body: [
        ["Total Omzet", formatCurrency(data.totalRevenue)],
        ["Total Pengeluaran", formatCurrency(data.totalExpense)],
        ["Laba Bersih", formatCurrency(data.netProfit)],
        ["Jumlah Transaksi", String(data.transactionCount)],
      ],
      theme: "striped",
      headStyles: { fillColor: [16, 185, 129] },
      styles: { fontSize: 11 },
    });

    doc.setFontSize(8);
    doc.setTextColor(148, 163, 184);
    doc.text(
      `Dibuat pada: ${new Date().toLocaleString("id-ID")}`,
      pageWidth / 2,
      doc.internal.pageSize.getHeight() - 10,
      { align: "center" }
    );

    doc.save(`laporan-bisnis-${reportType}-${startDate}.pdf`);
  }

  const reportTypes: { value: ReportType; label: string }[] = [
    { value: "daily", label: "Harian" },
    { value: "weekly", label: "Mingguan" },
    { value: "monthly", label: "Bulanan" },
  ];

  return (
    <AppLayout>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Laporan Bisnis</h1>
        <p className="mt-1 text-sm text-slate-500">
          Generate dan unduh laporan keuangan bisnis Anda
        </p>
      </div>

      <div className="mx-auto max-w-2xl">
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-100">
              <FileText className="h-5 w-5 text-emerald-600" />
            </div>
            <h2 className="text-lg font-semibold text-slate-900">
              Generate Laporan
            </h2>
          </div>

          <div className="mb-6">
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Jenis Laporan
            </label>
            <div className="grid grid-cols-3 gap-3">
              {reportTypes.map(({ value, label }) => (
                <button
                  key={value}
                  onClick={() => {
                    setReportType(value);
                    setGenerated(false);
                  }}
                  className={`rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors ${
                    reportType === value
                      ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                      : "border-slate-300 text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={generateReport}
            disabled={loading}
            className="w-full rounded-lg bg-emerald-600 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-50"
          >
            {loading ? "Membuat Laporan..." : "Buat Laporan"}
          </button>
        </div>

        {generated && data && (
          <div className="mt-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="mb-4 text-lg font-semibold text-slate-900">
              Preview Laporan
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between border-b border-slate-100 pb-3">
                <span className="text-sm text-slate-600">Total Omzet</span>
                <span className="text-sm font-semibold text-emerald-600">
                  {formatCurrency(data.totalRevenue)}
                </span>
              </div>
              <div className="flex justify-between border-b border-slate-100 pb-3">
                <span className="text-sm text-slate-600">Total Pengeluaran</span>
                <span className="text-sm font-semibold text-red-600">
                  {formatCurrency(data.totalExpense)}
                </span>
              </div>
              <div className="flex justify-between border-b border-slate-100 pb-3">
                <span className="text-sm text-slate-600">Laba Bersih</span>
                <span
                  className={`text-sm font-semibold ${
                    data.netProfit >= 0 ? "text-emerald-600" : "text-red-600"
                  }`}
                >
                  {formatCurrency(data.netProfit)}
                </span>
              </div>
              <div className="flex justify-between pb-3">
                <span className="text-sm text-slate-600">Jumlah Transaksi</span>
                <span className="text-sm font-semibold text-slate-900">
                  {data.transactionCount}
                </span>
              </div>
            </div>

            <button
              onClick={exportPDF}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-emerald-600 bg-white py-2.5 text-sm font-semibold text-emerald-600 hover:bg-emerald-50"
            >
              <Download className="h-4 w-4" />
              Export PDF
            </button>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
