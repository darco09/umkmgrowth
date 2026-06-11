"use client";

import { useState } from "react";
import { AppLayout } from "@/components/AppLayout";
import { calculateSellingPrice, formatCurrency } from "@/lib/utils";
import { Calculator, Package, Settings, Percent } from "lucide-react";

export default function CalculatorPage() {
  const [productCost, setProductCost] = useState("");
  const [operationalCost, setOperationalCost] = useState("");
  const [marginPercentage, setMarginPercentage] = useState("30");
  const [result, setResult] = useState<ReturnType<
    typeof calculateSellingPrice
  > | null>(null);

  function handleCalculate(e: React.FormEvent) {
    e.preventDefault();

    const product = parseFloat(productCost) || 0;
    const operational = parseFloat(operationalCost) || 0;
    const margin = parseFloat(marginPercentage) || 0;

    if (product <= 0) return;

    setResult(calculateSellingPrice(product, operational, margin));
  }

  return (
    <AppLayout>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">
          Kalkulator Harga Jual
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Hitung harga jual produk dengan margin keuntungan yang tepat
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <form
          onSubmit={handleCalculate}
          className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
        >
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-100">
              <Calculator className="h-5 w-5 text-emerald-600" />
            </div>
            <h2 className="text-lg font-semibold text-slate-900">
              Input Biaya
            </h2>
          </div>

          <div className="space-y-5">
            <div>
              <label className="mb-1.5 flex items-center gap-2 text-sm font-medium text-slate-700">
                <Package className="h-4 w-4 text-slate-400" />
                Modal Produk (Rp)
              </label>
              <input
                type="number"
                value={productCost}
                onChange={(e) => setProductCost(e.target.value)}
                placeholder="Contoh: 15000"
                min="1"
                className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                required
              />
            </div>

            <div>
              <label className="mb-1.5 flex items-center gap-2 text-sm font-medium text-slate-700">
                <Settings className="h-4 w-4 text-slate-400" />
                Biaya Operasional (Rp)
              </label>
              <input
                type="number"
                value={operationalCost}
                onChange={(e) => setOperationalCost(e.target.value)}
                placeholder="Contoh: 5000"
                min="0"
                className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="mb-1.5 flex items-center gap-2 text-sm font-medium text-slate-700">
                <Percent className="h-4 w-4 text-slate-400" />
                Margin Keuntungan (%)
              </label>
              <input
                type="number"
                value={marginPercentage}
                onChange={(e) => setMarginPercentage(e.target.value)}
                placeholder="Contoh: 30"
                min="0"
                max="100"
                className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="mt-6 w-full rounded-lg bg-emerald-600 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
          >
            Hitung Harga Jual
          </button>
        </form>

        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="mb-6 text-lg font-semibold text-slate-900">
            Hasil Perhitungan
          </h2>

          {result ? (
            <div className="space-y-4">
              <div className="rounded-lg bg-slate-50 p-4">
                <p className="text-sm text-slate-500">Total Biaya</p>
                <p className="text-xl font-bold text-slate-900">
                  {formatCurrency(result.total_cost)}
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Modal + Operasional
                </p>
              </div>

              <div className="rounded-lg bg-emerald-50 p-4">
                <p className="text-sm text-emerald-600">
                  Harga Jual Rekomendasi
                </p>
                <p className="text-2xl font-bold text-emerald-700">
                  {formatCurrency(result.selling_price)}
                </p>
              </div>

              <div className="rounded-lg bg-blue-50 p-4">
                <p className="text-sm text-blue-600">Estimasi Keuntungan</p>
                <p className="text-xl font-bold text-blue-700">
                  {formatCurrency(result.estimated_profit)}
                </p>
                <p className="mt-1 text-xs text-blue-400">
                  Margin {marginPercentage}% dari total biaya
                </p>
              </div>

              <div className="mt-4 rounded-lg border border-slate-200 p-4">
                <p className="text-xs font-medium text-slate-500">Rumus:</p>
                <p className="mt-1 text-sm text-slate-700">
                  Harga Jual = (Modal + Operasional) + Margin
                </p>
                <p className="mt-1 font-mono text-sm text-slate-600">
                  {formatCurrency(result.total_cost)} +{" "}
                  {formatCurrency(result.estimated_profit)} ={" "}
                  {formatCurrency(result.selling_price)}
                </p>
              </div>
            </div>
          ) : (
            <div className="flex h-64 items-center justify-center">
              <p className="text-center text-sm text-slate-400">
                Isi form di sebelah kiri lalu klik
                <br />
                &quot;Hitung Harga Jual&quot;
              </p>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
