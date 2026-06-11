import { NextRequest, NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase-server";

export async function GET(request: NextRequest) {
  try {
    const supabase = await createServerSupabaseClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const startDate = searchParams.get("startDate");
    const endDate = searchParams.get("endDate");

    const now = new Date();
    const defaultStart = new Date(now.getFullYear(), now.getMonth(), 1)
      .toISOString()
      .split("T")[0];
    const defaultEnd = now.toISOString().split("T")[0];

    const from = startDate || defaultStart;
    const to = endDate || defaultEnd;

    const [incomeResult, expenseResult] = await Promise.all([
      supabase
        .from("income")
        .select("amount, transaction_date")
        .eq("user_id", user.id)
        .gte("transaction_date", from)
        .lte("transaction_date", to),
      supabase
        .from("expense")
        .select("amount, transaction_date")
        .eq("user_id", user.id)
        .gte("transaction_date", from)
        .lte("transaction_date", to),
    ]);

    if (incomeResult.error || expenseResult.error) {
      return NextResponse.json(
        { error: "Gagal mengambil data dashboard" },
        { status: 400 }
      );
    }

    const incomes = incomeResult.data || [];
    const expenses = expenseResult.data || [];

    const totalRevenue = incomes.reduce((sum, i) => sum + Number(i.amount), 0);
    const totalExpense = expenses.reduce(
      (sum, e) => sum + Number(e.amount),
      0
    );

    const chartMap = new Map<string, { revenue: number; expense: number }>();

    incomes.forEach((i) => {
      const existing = chartMap.get(i.transaction_date) || {
        revenue: 0,
        expense: 0,
      };
      existing.revenue += Number(i.amount);
      chartMap.set(i.transaction_date, existing);
    });

    expenses.forEach((e) => {
      const existing = chartMap.get(e.transaction_date) || {
        revenue: 0,
        expense: 0,
      };
      existing.expense += Number(e.amount);
      chartMap.set(e.transaction_date, existing);
    });

    const chartData = Array.from(chartMap.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([date, values]) => ({
        date: new Intl.DateTimeFormat("id-ID", {
          day: "2-digit",
          month: "short",
        }).format(new Date(date)),
        revenue: values.revenue,
        expense: values.expense,
      }));

    return NextResponse.json({
      totalRevenue,
      totalExpense,
      netProfit: totalRevenue - totalExpense,
      transactionCount: incomes.length + expenses.length,
      chartData,
    });
  } catch {
    return NextResponse.json(
      { error: "Terjadi kesalahan server" },
      { status: 500 }
    );
  }
}
