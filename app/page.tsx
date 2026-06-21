"use client";

import { useEffect, useState } from "react";
import type { Subscription } from "@/lib/types";
import { loadSubscriptions, saveSubscriptions } from "@/lib/storage";
import { totalMonthly, totalYearly, byCategory } from "@/lib/calculations";
import { Header } from "@/components/Header";
import { BurnGauge } from "@/components/BurnGauge";
import { SpendChart } from "@/components/SpendChart";
import { AddSubscriptionForm } from "@/components/AddSubscriptionForm";
import { LedgerList } from "@/components/LedgerList";
import { LedgerFooter } from "@/components/LedgerFooter";
import { Credits } from "@/components/Credits";

export default function Home() {
  const [subs, setSubs] = useState<Subscription[]>([]);
  const [hydrated, setHydrated] = useState(false);

  // Load from localStorage once, on mount, client-side only.
  useEffect(() => {
    setSubs(loadSubscriptions());
    setHydrated(true);
  }, []);

  // Persist on every change, after initial hydration.
  useEffect(() => {
    if (hydrated) saveSubscriptions(subs);
  }, [subs, hydrated]);

  function addSub(sub: Subscription) {
    setSubs((prev) => [...prev, sub]);
  }

  function deleteSub(id: string) {
    setSubs((prev) => prev.filter((s) => s.id !== id));
  }

  function updateSub(updated: Subscription) {
    setSubs((prev) => prev.map((s) => (s.id === updated.id ? updated : s)));
  }

  function resetAll() {
    setSubs([]);
  }

  return (
    <main className="max-w-[600px] mx-auto px-5 py-12 sm:py-16">
      <Header />
      <BurnGauge monthly={totalMonthly(subs)} yearly={totalYearly(subs)} />
      <SpendChart slices={byCategory(subs)} />
      <AddSubscriptionForm onAdd={addSub} />
      <LedgerList subs={subs} onDelete={deleteSub} onUpdate={updateSub} />
      <LedgerFooter subs={subs} onReset={resetAll} />
      <Credits />
    </main>
  );
}
