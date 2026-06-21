import type { Subscription } from "./types";
import { categoryMeta } from "./categories";

/** Converts any billing cycle into its monthly-equivalent cost. */
export function monthlyEquivalent(sub: Subscription): number {
  switch (sub.cycle) {
    case "yearly":
      return sub.amount / 12;
    case "weekly":
      return sub.amount * 4.345; // average weeks per month
    default:
      return sub.amount;
  }
}

export function totalMonthly(subs: Subscription[]): number {
  return subs.reduce((sum, s) => sum + monthlyEquivalent(s), 0);
}

export function totalYearly(subs: Subscription[]): number {
  return totalMonthly(subs) * 12;
}

export interface CategorySlice {
  id: string;
  label: string;
  color: string;
  monthly: number;
  percent: number;
}

/** Groups subscriptions by category for the spend chart, sorted by size. */
export function byCategory(subs: Subscription[]): CategorySlice[] {
  const totals = new Map<string, number>();
  for (const s of subs) {
    const monthly = monthlyEquivalent(s);
    totals.set(s.category, (totals.get(s.category) ?? 0) + monthly);
  }
  const grandTotal = totalMonthly(subs);
  return Array.from(totals.entries())
    .map(([id, monthly]) => {
      const meta = categoryMeta(id as Subscription["category"]);
      return {
        id,
        label: meta.label,
        color: meta.color,
        monthly,
        percent: grandTotal > 0 ? (monthly / grandTotal) * 100 : 0,
      };
    })
    .sort((a, b) => b.monthly - a.monthly);
}

export function formatINR(n: number): string {
  return "₹" + Math.round(n).toLocaleString("en-IN");
}

/** Builds a downloadable CSV string from the current subscription list. */
export function toCSV(subs: Subscription[]): string {
  const header = "Name,Amount,Cycle,Category,Monthly Equivalent (INR)";
  const rows = subs.map((s) => {
    const meta = categoryMeta(s.category);
    const monthly = monthlyEquivalent(s).toFixed(2);
    const safeName = `"${s.name.replace(/"/g, '""')}"`;
    return [safeName, s.amount, s.cycle, meta.label, monthly].join(",");
  });
  return [header, ...rows].join("\n");
}
