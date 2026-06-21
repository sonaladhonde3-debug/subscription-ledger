import type { Subscription } from "@/lib/types";
import { monthlyEquivalent, formatINR, totalMonthly } from "@/lib/calculations";
import { LedgerRow } from "./LedgerRow";

export function LedgerList({
  subs,
  onDelete,
  onUpdate,
}: {
  subs: Subscription[];
  onDelete: (id: string) => void;
  onUpdate: (sub: Subscription) => void;
}) {
  if (subs.length === 0) {
    return (
      <section className="bg-paper text-ink rounded shadow-card">
        <div className="px-6 py-9 text-center font-display italic text-[15px] text-ink-soft">
          No entries yet. Add one above — this is where the bleeding starts to show.
        </div>
      </section>
    );
  }

  const sorted = [...subs].sort(
    (a, b) => monthlyEquivalent(b) - monthlyEquivalent(a)
  );
  const max = monthlyEquivalent(sorted[0]);
  const total = totalMonthly(subs);

  return (
    <section className="bg-paper text-ink rounded shadow-card overflow-hidden">
      <ul>
        {sorted.map((sub, i) => (
          <LedgerRow
            key={sub.id}
            sub={sub}
            isBiggest={i === 0 && sorted.length > 1}
            scale={max > 0 ? monthlyEquivalent(sub) / max : 0}
            onDelete={onDelete}
            onUpdate={onUpdate}
          />
        ))}
      </ul>
      <div className="flex justify-between items-baseline px-5 py-4 border-t-[3px] border-double border-ink bg-black/[0.02]">
        <span className="font-mono text-[11px] tracking-[0.1em] uppercase text-ink-soft">
          Total monthly burn
        </span>
        <span className="font-mono font-semibold text-lg tabular-nums">
          {formatINR(total)}
        </span>
      </div>
    </section>
  );
}
