"use client";

import { formatCurrency, formatShortDate } from "@/lib/utils";
import { Pencil, Trash2 } from "lucide-react";

interface Transaction {
  id: string;
  amount: number;
  category: string;
  description: string | null;
  transaction_date: string;
}

interface TransactionTableProps {
  transactions: Transaction[];
  type: "income" | "expense";
  onEdit: (transaction: Transaction) => void;
  onDelete: (id: string) => void;
}

export function TransactionTable({
  transactions,
  type,
  onEdit,
  onDelete,
}: TransactionTableProps) {
  if (transactions.length === 0) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-12 text-center">
        <p className="text-slate-500">
          Belum ada data {type === "income" ? "pemasukan" : "pengeluaran"}.
        </p>
        <p className="mt-1 text-sm text-slate-400">
          Klik tombol tambah untuk mencatat transaksi pertama Anda.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50">
            <tr>
              <th className="px-4 py-3 font-medium text-slate-600">Tanggal</th>
              <th className="px-4 py-3 font-medium text-slate-600">Kategori</th>
              <th className="px-4 py-3 font-medium text-slate-600">
                Keterangan
              </th>
              <th className="px-4 py-3 font-medium text-slate-600 text-right">
                Nominal
              </th>
              <th className="px-4 py-3 font-medium text-slate-600 text-center">
                Aksi
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {transactions.map((tx) => (
              <tr key={tx.id} className="hover:bg-slate-50">
                <td className="px-4 py-3 text-slate-700">
                  {formatShortDate(tx.transaction_date)}
                </td>
                <td className="px-4 py-3">
                  <span className="inline-flex rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">
                    {tx.category}
                  </span>
                </td>
                <td className="px-4 py-3 text-slate-600">
                  {tx.description || "-"}
                </td>
                <td
                  className={`px-4 py-3 text-right font-medium ${
                    type === "income" ? "text-emerald-600" : "text-red-600"
                  }`}
                >
                  {type === "income" ? "+" : "-"}
                  {formatCurrency(tx.amount)}
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-center gap-2">
                    <button
                      onClick={() => onEdit(tx)}
                      className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-emerald-600"
                      title="Edit"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => onDelete(tx.id)}
                      className="rounded-lg p-1.5 text-slate-500 hover:bg-red-50 hover:text-red-600"
                      title="Hapus"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
