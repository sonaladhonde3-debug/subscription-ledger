"use client";

import { Download } from "lucide-react";
import type { Subscription } from "@/lib/types";
import { toCSV } from "@/lib/calculations";

export function LedgerFooter({
  subs,
  onReset,
}: {
  subs: Subscription[];
  onReset: () => void;
}) {
  function handleExport() {
    const csv = toCSV(subs);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "subscription-ledger.csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  function handleReset() {
    if (subs.length === 0) return;
    if (window.confirm("Clear every subscription from the ledger? This cannot be undone.")) {
      onReset();
    }
  }

  return (
    <footer className="text-center mt-6 flex flex-col items-center gap-2">
      <div className="flex items-center gap-4 flex-wrap justify-center">
        <button
          onClick={handleExport}
          disabled={subs.length === 0}
          className="flex items-center gap-1.5 font-mono text-[11.5px] text-white/80 hover:text-copper disabled:opacity-40 disabled:cursor-not-allowed underline underline-offset-4 px-1.5 py-1"
        >
          <Download size={13} /> export as CSV
        </button>
        <button
          onClick={handleReset}
          disabled={subs.length === 0}
          className="font-mono text-[11.5px] text-white/80 hover:text-brick disabled:opacity-40 disabled:cursor-not-allowed underline underline-offset-4 px-1.5 py-1"
        >
          clear the whole ledger
        </button>
      </div>
      <p className="font-mono text-[11px] text-white/60">
        stored only in this browser · nothing leaves your device
      </p>
    </footer>
  );
}
