"use client";

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import type { CategorySlice } from "@/lib/calculations";
import { formatINR } from "@/lib/calculations";

export function SpendChart({ slices }: { slices: CategorySlice[] }) {
  if (slices.length === 0) {
    return null;
  }

  return (
    <section className="bg-paper text-ink rounded shadow-card mb-4 px-6 py-5">
      <p className="font-mono text-[13px] font-bold tracking-[0.14em] uppercase text-ink mb-3">
        Where it&apos;s going
      </p>
      <div className="flex flex-col sm:flex-row items-center gap-4">
        <div className="w-[160px] h-[160px] shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={slices}
                dataKey="monthly"
                nameKey="label"
                innerRadius={48}
                outerRadius={72}
                paddingAngle={2}
                stroke="none"
              >
                {slices.map((s) => (
                  <Cell key={s.id} fill={s.color} />
                ))}
              </Pie>
              <Tooltip
                formatter={(value: number) => formatINR(value) + "/mo"}
                contentStyle={{
                  background: "#E7E1B1",
                  border: "1px solid #E1DDB0",
                  borderRadius: 4,
                  fontFamily: "var(--font-inter)",
                  fontSize: 12,
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <ul className="flex-1 w-full space-y-1.5">
          {slices.map((s) => (
            <li key={s.id} className="flex items-center justify-between text-sm gap-2">
              <span className="flex items-center gap-2 min-w-0">
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: s.color }}
                />
                <span className="truncate">{s.label}</span>
              </span>
              <span className="font-mono text-ink-soft tabular-nums whitespace-nowrap">
                {formatINR(s.monthly)} · {s.percent.toFixed(0)}%
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
