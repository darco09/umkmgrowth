"use client";

import { useEffect, useState, useCallback } from "react";
import { AppLayout } from "@/components/AppLayout";
import { TransactionTable } from "@/components/TransactionTable";
import { TransactionForm } from "@/components/TransactionForm";
import { Expense, EXPENSE_CATEGORIES } from "@/types";
import { Plus, Search } from "lucide-react";

export default function ExpensePage() {
  const [transactions, setTransactions] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Expense | null>(null);
  const [search, setSearch] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const fetchData = useCallback(async () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (startDate) params.set("startDate", startDate);
    if (endDate) params.set("endDate", endDate);
    if (search) params.set("search", search);

    const res = await fetch(`/api/expense?${params}`);
    if (res.ok) {
      setTransactions(await res.json());
    }
    setLoading(false);
  }, [startDate, endDate, search]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  async function handleSubmit(data: {
    amount: number;
    category: string;
    description: string;
    transaction_date: string;
  }) {
    const url = editing ? `/api/expense/${editing.id}` : "/api/expense";
    const method = editing ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error);
    }

    await fetchData();
  }

  async function handleDelete(id: string) {
    if (!confirm("Yakin ingin menghapus data pengeluaran ini?")) return;

    const res = await fetch(`/api/expense/${id}`, { method: "DELETE" });
    if (res.ok) await fetchData();
  }

  return (
    <AppLayout>
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Pengeluaran</h1>
          <p className="mt-1 text-sm text-slate-500">
            Catat semua biaya operasional usaha Anda
          </p>
        </div>
        <button
          onClick={() => {
            setEditing(null);
            setShowForm(true);
          }}
          className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-emerald-700"
        >
          <Plus className="h-4 w-4" />
          Tambah Pengeluaran
        </button>
      </div>

      <div className="mb-6 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari kategori atau keterangan..."
            className="w-full rounded-lg border border-slate-300 py-2 pl-10 pr-3 text-sm focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
          />
        </div>
        <input
          type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
        />
        <input
          type="date"
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
        />
      </div>

      {loading ? (
        <div className="flex h-32 items-center justify-center">
          <p className="text-slate-500">Memuat data...</p>
        </div>
      ) : (
        <TransactionTable
          transactions={transactions}
          type="expense"
          onEdit={(tx) => {
            setEditing(tx as Expense);
            setShowForm(true);
          }}
          onDelete={handleDelete}
        />
      )}

      {showForm && (
        <TransactionForm
          type="expense"
          categories={EXPENSE_CATEGORIES}
          initialData={
            editing
              ? {
                  amount: editing.amount,
                  category: editing.category,
                  description: editing.description || "",
                  transaction_date: editing.transaction_date,
                }
              : undefined
          }
          onSubmit={handleSubmit}
          onClose={() => {
            setShowForm(false);
            setEditing(null);
          }}
        />
      )}
    </AppLayout>
  );
}
