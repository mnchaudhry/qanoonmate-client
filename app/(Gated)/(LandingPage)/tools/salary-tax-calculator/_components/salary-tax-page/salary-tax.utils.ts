import { SALARY_TAX_SLABS } from "./salary-tax.constants";
import type { TaxResult } from "./salary-tax.types";

export const calculateSalaryTax = (annualIncome: number): TaxResult => {
  const income = Math.max(0, annualIncome);
  const slabIndex = SALARY_TAX_SLABS.findIndex((slab) => slab.to === null || income <= slab.to);
  const slab = SALARY_TAX_SLABS[slabIndex];
  const annualTax = Math.round(slab.fixed + (income - slab.from) * slab.rate);
  return {
    annualIncome: income,
    annualTax,
    monthlyTax: Math.round(annualTax / 12),
    monthlyTakeHome: Math.round((income - annualTax) / 12),
    effectiveRate: income > 0 ? annualTax / income : 0,
    slabIndex,
  };
};

export const formatRupees = (value: number) => `Rs ${Math.round(value).toLocaleString("en-PK")}`;

export const formatRate = (rate: number) => `${Number.parseFloat((rate * 100).toFixed(1))}%`;

export const describeSlab = (index: number) => {
  const slab = SALARY_TAX_SLABS[index];
  if (slab.rate === 0) return "No tax";
  if (slab.fixed === 0) return `${formatRate(slab.rate)} of income above ${formatRupees(slab.from)}`;
  return `${formatRupees(slab.fixed)} + ${formatRate(slab.rate)} of income above ${formatRupees(slab.from)}`;
};
