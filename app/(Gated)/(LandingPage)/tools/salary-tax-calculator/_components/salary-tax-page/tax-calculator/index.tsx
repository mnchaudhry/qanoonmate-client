"use client";

import { cn } from "@/lib/utils";
import { SALARY_PERIODS } from "../salary-tax.constants";
import { SALARY_TAX_COPY } from "../salary-tax.copy";
import { describeSlab, formatRate, formatRupees } from "../salary-tax.utils";
import { useTaxCalculator } from "./use-tax-calculator";

const TaxCalculator = () => {
  const calc = useTaxCalculator();
  const copy = SALARY_TAX_COPY;

  return (
    <div className="grid overflow-hidden rounded-3xl border border-border lg:grid-cols-2">
      <div className="flex flex-col gap-6 p-6 md:p-10">
        <div className="flex items-center justify-between gap-4">
          <label htmlFor="salary" className="text-sm font-medium text-foreground">
            {copy.salaryLabel}
          </label>
          <fieldset className="m-0 flex min-w-0 rounded-full border-0 bg-secondary p-1">
            <legend className="sr-only">Salary period</legend>
            {SALARY_PERIODS.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={calc.period === item}
                onClick={() => calc.setPeriod(item)}
                className={cn("rounded-full px-4 py-1.5 text-sm font-medium transition-colors", {
                  "bg-background text-foreground": calc.period === item,
                  "text-muted-foreground hover:text-foreground": calc.period !== item,
                })}
              >
                {copy.periods[item]}
              </button>
            ))}
          </fieldset>
        </div>
        <div className="flex items-baseline gap-3 border-b-2 border-foreground pb-3 focus-within:border-primary">
          <span className="text-2xl font-medium text-muted-foreground">Rs</span>
          <input
            id="salary"
            inputMode="numeric"
            value={calc.displaySalary}
            onChange={(event) => calc.onSalaryChange(event.target.value)}
            placeholder="0"
            className="w-full min-w-0 bg-transparent text-5xl font-medium tracking-tighter text-foreground outline-none placeholder:text-muted-foreground md:text-6xl"
          />
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground">{copy.note}</p>
      </div>
      <div className="flex flex-col justify-between gap-8 bg-primary-dark p-6 text-white md:p-10">
        <div className="flex flex-col gap-1">
          <p className="text-sm text-white/60">{copy.results.monthlyTax}</p>
          <p className="text-5xl font-medium tracking-tighter md:text-6xl">{formatRupees(calc.result.monthlyTax)}</p>
        </div>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-5">
          <div className="flex flex-col gap-1">
            <dt className="text-sm text-white/60">{copy.results.annualTax}</dt>
            <dd className="text-xl font-medium">{formatRupees(calc.result.annualTax)}</dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt className="text-sm text-white/60">{copy.results.takeHome}</dt>
            <dd className="text-xl font-medium">{formatRupees(calc.result.monthlyTakeHome)}</dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt className="text-sm text-white/60">{copy.results.effective}</dt>
            <dd className="text-xl font-medium">{formatRate(calc.result.effectiveRate)}</dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt className="text-sm text-white/60">{copy.results.slab}</dt>
            <dd className="text-sm font-medium leading-snug">{describeSlab(calc.result.slabIndex)}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
};

export default TaxCalculator;
