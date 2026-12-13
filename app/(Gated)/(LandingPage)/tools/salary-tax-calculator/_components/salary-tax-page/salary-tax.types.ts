export type TaxSlab = { from: number; to: number | null; fixed: number; rate: number };

export type SalaryPeriod = 'monthly' | 'yearly';

export type TaxResult = {
  annualIncome: number;
  annualTax: number;
  monthlyTax: number;
  monthlyTakeHome: number;
  effectiveRate: number;
  slabIndex: number;
};
