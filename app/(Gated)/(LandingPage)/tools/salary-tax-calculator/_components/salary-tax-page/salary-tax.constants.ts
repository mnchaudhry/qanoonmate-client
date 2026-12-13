import type { SalaryPeriod, TaxSlab } from "./salary-tax.types";

export const TAX_YEAR_LABEL = "2026-27";

export const SALARY_TAX_SLABS: TaxSlab[] = [
  { from: 0, to: 600_000, fixed: 0, rate: 0 },
  { from: 600_000, to: 1_200_000, fixed: 0, rate: 0.01 },
  { from: 1_200_000, to: 2_200_000, fixed: 6_000, rate: 0.11 },
  { from: 2_200_000, to: 3_200_000, fixed: 116_000, rate: 0.2 },
  { from: 3_200_000, to: 4_100_000, fixed: 316_000, rate: 0.25 },
  { from: 4_100_000, to: 5_600_000, fixed: 541_000, rate: 0.29 },
  { from: 5_600_000, to: 7_000_000, fixed: 976_000, rate: 0.32 },
  { from: 7_000_000, to: null, fixed: 1_424_000, rate: 0.35 },
];

export const DEFAULT_MONTHLY_SALARY = 150_000;

export const SALARY_PERIODS: SalaryPeriod[] = ["monthly", "yearly"];
