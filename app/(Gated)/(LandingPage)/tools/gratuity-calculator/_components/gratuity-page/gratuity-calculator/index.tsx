"use client";

import { GRATUITY_COPY } from "../gratuity.copy";
import { formatRupees } from "../gratuity.utils";
import { useGratuityCalculator } from "./use-gratuity-calculator";

const GratuityCalculator = () => {
  const calc = useGratuityCalculator();
  const copy = GRATUITY_COPY;

  return (
    <div className="grid overflow-hidden rounded-3xl border border-border lg:grid-cols-2">
      <div className="flex flex-col gap-6 p-6 md:p-10">
        <div className="flex flex-col gap-3">
          <label htmlFor="wages" className="text-sm font-medium text-foreground">
            {copy.wagesLabel}
          </label>
          <div className="flex items-baseline gap-3 border-b-2 border-foreground pb-3 focus-within:border-primary">
            <span className="text-2xl font-medium text-muted-foreground">Rs</span>
            <input
              id="wages"
              inputMode="numeric"
              value={calc.displayWages}
              onChange={(event) => calc.onWagesChange(event.target.value)}
              placeholder="0"
              className="w-full min-w-0 bg-transparent text-4xl font-medium tracking-tighter text-foreground outline-none placeholder:text-muted-foreground md:text-5xl"
            />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <label className="flex flex-col gap-2 text-sm font-medium text-foreground">
            {copy.yearsLabel}
            <input
              inputMode="numeric"
              value={calc.years}
              onChange={(event) => calc.onYearsChange(event.target.value)}
              className="rounded-2xl border border-border bg-background px-4 py-3 text-2xl font-medium tracking-tight text-foreground outline-none focus:border-primary"
            />
          </label>
          <label className="flex flex-col gap-2 text-sm font-medium text-foreground">
            {copy.monthsLabel}
            <input
              inputMode="numeric"
              value={calc.months}
              onChange={(event) => calc.onMonthsChange(event.target.value)}
              className="rounded-2xl border border-border bg-background px-4 py-3 text-2xl font-medium tracking-tight text-foreground outline-none focus:border-primary"
            />
          </label>
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground">{copy.note}</p>
      </div>
      <div className="flex flex-col justify-between gap-8 bg-primary-dark p-6 text-white md:p-10">
        <div className="flex flex-col gap-1">
          <p className="text-sm text-white/60">{copy.results.amount}</p>
          <p className="text-5xl font-medium tracking-tighter md:text-6xl">{formatRupees(calc.result.amount)}</p>
        </div>
        <dl className="grid grid-cols-2 gap-6">
          <div className="flex flex-col gap-1">
            <dt className="text-sm text-white/60">{copy.results.years}</dt>
            <dd className="text-xl font-medium">{calc.result.counted}</dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt className="text-sm text-white/60">{copy.results.basis}</dt>
            <dd className="text-xl font-medium">{formatRupees(calc.result.wages)}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
};

export default GratuityCalculator;
