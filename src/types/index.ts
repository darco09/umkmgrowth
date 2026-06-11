export interface UserProfile {
  id: string;
  name: string;
  email: string;
  created_at: string;
}

export interface Income {
  id: string;
  user_id: string;
  amount: number;
  category: string;
  description: string | null;
  transaction_date: string;
  created_at: string;
}

export interface Expense {
  id: string;
  user_id: string;
  amount: number;
  category: string;
  description: string | null;
  transaction_date: string;
  created_at: string;
}

export interface DashboardStats {
  totalRevenue: number;
  totalExpense: number;
  netProfit: number;
  transactionCount: number;
}

export interface ChartDataPoint {
  date: string;
  revenue: number;
  expense: number;
}

export interface PriceCalculatorInput {
  product_cost: number;
  operational_cost: number;
  margin_percentage: number;
}

export interface PriceCalculatorOutput {
  total_cost: number;
  selling_price: number;
  estimated_profit: number;
}

export interface ReportFilter {
  type: "daily" | "weekly" | "monthly";
  startDate: string;
  endDate: string;
}

export const INCOME_CATEGORIES = [
  "Penjualan Produk",
  "Penjualan Jasa",
  "Pendapatan Lainnya",
] as const;

export const EXPENSE_CATEGORIES = [
  "Bahan Baku",
  "Operasional",
  "Gaji Karyawan",
  "Sewa Tempat",
  "Transportasi",
  "Pengeluaran Lainnya",
] as const;

export type IncomeCategory = (typeof INCOME_CATEGORIES)[number];
export type ExpenseCategory = (typeof EXPENSE_CATEGORIES)[number];
