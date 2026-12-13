"use client";

import { cn } from "@/lib/utils";
import { INHERITANCE_COPY } from "../inheritance.copy";
import type { Spouse } from "../inheritance.types";
import { formatRupees } from "../inheritance.utils";
import { useInheritanceCalculator } from "./use-inheritance-calculator";

const SPOUSES: Spouse[] = ["none", "husband", "wife"];

const InheritanceCalculator = () => {
  const calc = useInheritanceCalculator();
  const copy = INHERITANCE_COPY;

  return (
    <div className="grid overflow-hidden rounded-3xl border border-border lg:grid-cols-2">
      <div className="flex flex-col gap-6 p-6 md:p-10">
        <div className="flex flex-col gap-3">
          <label htmlFor="estate" className="text-sm font-medium text-foreground">
            {copy.estateLabel}
          </label>
          <div className="flex items-baseline gap-3 border-b-2 border-foreground pb-3 focus-within:border-primary">
            <span className="text-2xl font-medium text-muted-foreground">Rs</span>
            <input
              id="estate"
              inputMode="numeric"
              value={calc.displayEstate}
              onChange={(event) => calc.onEstateChange(event.target.value)}
              placeholder="0"
              className="w-full min-w-0 bg-transparent text-4xl font-medium tracking-tighter text-foreground outline-none placeholder:text-muted-foreground md:text-5xl"
            />
          </div>
        </div>
        <fieldset className="m-0 flex min-w-0 flex-col gap-2 border-0 p-0">
          <legend className="text-sm font-medium text-foreground">{copy.spouseLabel}</legend>
          <div className="flex rounded-full bg-secondary p-1">
            {SPOUSES.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={calc.spouse === item}
                onClick={() => calc.setSpouse(item)}
                className={cn("flex-1 rounded-full px-3 py-1.5 text-sm font-medium transition-colors", {
                  "bg-background text-foreground": calc.spouse === item,
                  "text-muted-foreground hover:text-foreground": calc.spouse !== item,
                })}
              >
                {copy.spouses[item]}
              </button>
            ))}
          </div>
        </fieldset>
        <div className="grid grid-cols-2 gap-4">
          <label className="flex flex-col gap-2 text-sm font-medium text-foreground">
            {copy.sonsLabel}
            <input
              inputMode="numeric"
              value={calc.sons}
              onChange={(event) => calc.onSonsChange(event.target.value)}
              className="rounded-2xl border border-border bg-background px-4 py-3 text-2xl font-medium tracking-tight text-foreground outline-none focus:border-primary"
            />
          </label>
          <label className="flex flex-col gap-2 text-sm font-medium text-foreground">
            {copy.daughtersLabel}
            <input
              inputMode="numeric"
              value={calc.daughters}
              onChange={(event) => calc.onDaughtersChange(event.target.value)}
              className="rounded-2xl border border-border bg-background px-4 py-3 text-2xl font-medium tracking-tight text-foreground outline-none focus:border-primary"
            />
          </label>
        </div>
        <div className="flex gap-3">
          <button
            type="button"
            aria-pressed={calc.father}
            onClick={calc.toggleFather}
            className={cn("rounded-full border px-4 py-2 text-sm font-medium", { "border-primary bg-primary text-primary-foreground": calc.father, "border-border text-foreground": !calc.father })}
          >
            {copy.fatherLabel}
          </button>
          <button
            type="button"
            aria-pressed={calc.mother}
            onClick={calc.toggleMother}
            className={cn("rounded-full border px-4 py-2 text-sm font-medium", { "border-primary bg-primary text-primary-foreground": calc.mother, "border-border text-foreground": !calc.mother })}
          >
            {copy.motherLabel}
          </button>
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground">{copy.note}</p>
      </div>
      <div className="flex flex-col gap-6 bg-primary-dark p-6 text-white md:p-10">
        {calc.result.ok ? (
          <ul className="flex flex-col divide-y divide-white/15">
            {calc.result.lines.map((line) => (
              <li key={line.label} className="flex items-start justify-between gap-4 py-3">
                <div className="flex flex-col gap-1">
                  <p className="text-sm text-white/60">{line.label}</p>
                  <p className="text-sm text-white/80">{line.each !== null ? `${line.share}, ${formatRupees(line.each)} each` : line.share}</p>
                </div>
                <p className="text-right text-xl font-medium">{formatRupees(line.amount)}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-lg leading-relaxed">{calc.result.reason}</p>
        )}
        <p className="text-sm leading-relaxed text-white/70">{calc.result.ok ? calc.result.note : copy.note}</p>
      </div>
    </div>
  );
};

export default InheritanceCalculator;
