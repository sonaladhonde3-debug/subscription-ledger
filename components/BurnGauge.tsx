import { formatINR } from "@/lib/calculations";

export function BurnGauge({
  monthly,
  yearly,
}: {
  monthly: number;
  yearly: number;
}) {
  return (
    <section className="bg-paper text-ink rounded shadow-card relative overflow-hidden mb-4">
      <div className="paper-ruled absolute inset-0 pointer-events-none" />
      <div className="relative flex justify-between items-end flex-wrap gap-4 px-7 py-6">
        <div>
          <p className="font-mono text-[13px] font-bold tracking-[0.14em] uppercase text-ink mb-1">
            Monthly burn
          </p>
          <p className="font-mono font-semibold text-4xl sm:text-[46px] leading-none text-copper-deep tabular-nums">
            {formatINR(monthly)}
          </p>
        </div>
        <div className="text-right">
          <p className="font-mono text-[13px] font-bold tracking-[0.14em] uppercase text-ink mb-1">
            Per year
          </p>
          <p className="font-mono font-semibold text-xl text-ink tabular-nums">
            {formatINR(yearly)}
          </p>
        </div>
      </div>
    </section>
  );
}
