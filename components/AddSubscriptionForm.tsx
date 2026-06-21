"use client";

import { useState } from "react";
import type { Cycle, CategoryId, Subscription } from "@/lib/types";
import { CATEGORIES } from "@/lib/categories";
import { makeId } from "@/lib/storage";

export function AddSubscriptionForm({
  onAdd,
}: {
  onAdd: (sub: Subscription) => void;
}) {
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [cycle, setCycle] = useState<Cycle>("monthly");
  const [category, setCategory] = useState<CategoryId>("streaming");
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmedName = name.trim();
    const parsedAmount = parseFloat(amount);

    if (!trimmedName) {
      setError("Give it a name.");
      return;
    }
    if (!parsedAmount || parsedAmount <= 0) {
      setError("Enter an amount greater than zero.");
      return;
    }

    setError("");
    onAdd({
      id: makeId(),
      name: trimmedName,
      amount: parsedAmount,
      cycle,
      category,
    });
    setName("");
    setAmount("");
    setCycle("monthly");
    setCategory("streaming");
  }

  return (
    <section className="bg-paper text-ink rounded shadow-card mb-4 px-6 py-5">
      <form onSubmit={handleSubmit} className="flex flex-wrap gap-3 items-end">
        <div className="flex flex-col gap-1.5 flex-1 min-w-[140px]">
          <label htmlFor="subName" className="font-mono text-[13px] font-bold tracking-[0.1em] uppercase text-ink">
            Subscription
          </label>
          <input
            id="subName"
            type="text"
            placeholder="Netflix"
            autoComplete="off"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="text-sm px-3 py-2 border border-paper-line rounded bg-[#FBF5DD] text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-copper focus-visible:outline-offset-2"
          />
        </div>

        <div className="flex flex-col gap-1.5 w-[110px]">
          <label htmlFor="subAmount" className="font-mono text-[13px] font-bold tracking-[0.1em] uppercase text-ink">
            Amount (₹)
          </label>
          <input
            id="subAmount"
            type="number"
            min="0"
            step="0.01"
            placeholder="649"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="text-sm px-3 py-2 border border-paper-line rounded bg-[#FBF5DD] text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-copper focus-visible:outline-offset-2"
          />
        </div>

        <div className="flex flex-col gap-1.5 w-[110px]">
          <label htmlFor="subCycle" className="font-mono text-[13px] font-bold tracking-[0.1em] uppercase text-ink">
            Billed
          </label>
          <select
            id="subCycle"
            value={cycle}
            onChange={(e) => setCycle(e.target.value as Cycle)}
            className="text-sm px-3 py-2 border border-paper-line rounded bg-[#FBF5DD] text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-copper focus-visible:outline-offset-2"
          >
            <option value="monthly">Monthly</option>
            <option value="yearly">Yearly</option>
            <option value="weekly">Weekly</option>
          </select>
        </div>

        <div className="flex flex-col gap-1.5 w-[150px]">
          <label htmlFor="subCategory" className="font-mono text-[13px] font-bold tracking-[0.1em] uppercase text-ink">
            Category
          </label>
          <select
            id="subCategory"
            value={category}
            onChange={(e) => setCategory(e.target.value as CategoryId)}
            className="text-sm px-3 py-2 border border-paper-line rounded bg-[#FBF5DD] text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-copper focus-visible:outline-offset-2"
          >
            {CATEGORIES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          className="bg-ink text-paper font-semibold text-sm px-5 py-2.5 rounded hover:bg-copper-deep transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-copper focus-visible:outline-offset-2"
        >
          Add to ledger
        </button>

        {error && (
          <p className="w-full text-xs text-brick" role="alert">
            {error}
          </p>
        )}
      </form>
    </section>
  );
}
