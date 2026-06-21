"use client";

import { useState } from "react";
import { X, Pencil, Check, XCircle } from "lucide-react";
import type { Subscription, Cycle, CategoryId } from "@/lib/types";
import { CATEGORIES, categoryMeta } from "@/lib/categories";
import { formatINR, monthlyEquivalent } from "@/lib/calculations";
import { CategoryIcon } from "./CategoryIcon";

function cycleLabel(sub: Subscription): string {
  if (sub.cycle === "yearly") return `${formatINR(sub.amount)} / yr`;
  if (sub.cycle === "weekly") return `${formatINR(sub.amount)} / wk`;
  return `${formatINR(sub.amount)} / mo`;
}

export function LedgerRow({
  sub,
  isBiggest,
  scale,
  onDelete,
  onUpdate,
}: {
  sub: Subscription;
  isBiggest: boolean;
  scale: number; // 0..1, relative to the largest monthly cost
  onDelete: (id: string) => void;
  onUpdate: (sub: Subscription) => void;
}) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(sub);
  const meta = categoryMeta(sub.category);

  function save() {
    if (!draft.name.trim() || !draft.amount || draft.amount <= 0) return;
    onUpdate({ ...draft, name: draft.name.trim() });
    setEditing(false);
  }

  function cancel() {
    setDraft(sub);
    setEditing(false);
  }

  if (editing) {
    return (
      <li className="flex flex-wrap items-center gap-2 px-5 py-3 border-b border-paper-line last:border-0 bg-white/40">
        <input
          value={draft.name}
          onChange={(e) => setDraft({ ...draft, name: e.target.value })}
          className="text-sm px-2 py-1.5 border border-paper-line rounded bg-white flex-1 min-w-[110px]"
          aria-label="Subscription name"
        />
        <input
          type="number"
          min="0"
          step="0.01"
          value={draft.amount}
          onChange={(e) => setDraft({ ...draft, amount: parseFloat(e.target.value) || 0 })}
          className="text-sm px-2 py-1.5 border border-paper-line rounded bg-white w-[90px]"
          aria-label="Amount"
        />
        <select
          value={draft.cycle}
          onChange={(e) => setDraft({ ...draft, cycle: e.target.value as Cycle })}
          className="text-sm px-2 py-1.5 border border-paper-line rounded bg-white"
          aria-label="Billing cycle"
        >
          <option value="monthly">Monthly</option>
          <option value="yearly">Yearly</option>
          <option value="weekly">Weekly</option>
        </select>
        <select
          value={draft.category}
          onChange={(e) => setDraft({ ...draft, category: e.target.value as CategoryId })}
          className="text-sm px-2 py-1.5 border border-paper-line rounded bg-white"
          aria-label="Category"
        >
          {CATEGORIES.map((c) => (
            <option key={c.id} value={c.id}>
              {c.label}
            </option>
          ))}
        </select>
        <button
          onClick={save}
          aria-label="Save changes"
          className="p-1.5 rounded text-sage hover:bg-sage/10"
        >
          <Check size={16} />
        </button>
        <button
          onClick={cancel}
          aria-label="Cancel edit"
          className="p-1.5 rounded text-ink-soft hover:bg-ink/5"
        >
          <XCircle size={16} />
        </button>
      </li>
    );
  }

  return (
    <li
      className={`flex items-center gap-3 px-5 py-3 border-b border-paper-line last:border-0 ${
        isBiggest ? "bg-gradient-to-r from-brick/[0.06] to-transparent" : ""
      }`}
    >
      <span
        className="w-8 h-8 rounded-full flex items-center justify-center shrink-0"
        style={{ backgroundColor: `${meta.color}1A`, color: meta.color }}
      >
        <CategoryIcon id={sub.category} className="w-4 h-4" />
      </span>

      <div className="flex-1 min-w-0">
        <div className="flex items-baseline gap-2 flex-wrap">
          <span className="font-semibold text-[14.5px] truncate">{sub.name}</span>
          {isBiggest && (
            <span className="font-mono text-[9.5px] tracking-[0.08em] uppercase text-brick border border-brick rounded-sm px-1.5 py-0.5">
              biggest leak
            </span>
          )}
        </div>
        <p className="font-mono text-[11.5px] text-ink-soft mt-0.5">
          {cycleLabel(sub)} · {meta.label}
        </p>
      </div>

      <span className="font-mono font-semibold text-[15px] text-copper-deep tabular-nums whitespace-nowrap">
        {formatINR(monthlyEquivalent(sub))}/mo
      </span>

      <button
        onClick={() => setEditing(true)}
        aria-label={`Edit ${sub.name}`}
        className="p-1.5 rounded text-ink-soft hover:bg-ink/5 shrink-0"
      >
        <Pencil size={15} />
      </button>
      <button
        onClick={() => onDelete(sub.id)}
        aria-label={`Remove ${sub.name}`}
        className="p-1.5 rounded text-ink-soft hover:text-brick hover:bg-brick/10 shrink-0"
      >
        <X size={17} />
      </button>
    </li>
  );
}
