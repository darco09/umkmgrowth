export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(date: string): string {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(date));
}

export function formatShortDate(date: string): string {
  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(date));
}

export function getMonthRange(year: number, month: number) {
  const start = new Date(year, month, 1);
  const end = new Date(year, month + 1, 0);
  return {
    startDate: start.toISOString().split("T")[0],
    endDate: end.toISOString().split("T")[0],
  };
}

export function getReportDateRange(type: "daily" | "weekly" | "monthly") {
  const now = new Date();
  const endDate = now.toISOString().split("T")[0];

  if (type === "daily") {
    return { startDate: endDate, endDate };
  }

  if (type === "weekly") {
    const start = new Date(now);
    start.setDate(now.getDate() - 6);
    return { startDate: start.toISOString().split("T")[0], endDate };
  }

  const start = new Date(now.getFullYear(), now.getMonth(), 1);
  return {
    startDate: start.toISOString().split("T")[0],
    endDate,
  };
}

export function calculateSellingPrice(
  productCost: number,
  operationalCost: number,
  marginPercentage: number
) {
  const totalCost = productCost + operationalCost;
  const marginAmount = totalCost * (marginPercentage / 100);
  const sellingPrice = totalCost + marginAmount;

  return {
    total_cost: totalCost,
    selling_price: sellingPrice,
    estimated_profit: marginAmount,
  };
}

export function cn(...classes: (string | boolean | undefined | null)[]) {
  return classes.filter(Boolean).join(" ");
}
