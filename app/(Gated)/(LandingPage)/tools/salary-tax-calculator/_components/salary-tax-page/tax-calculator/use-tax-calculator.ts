"use client";

import { useMemo, useState } from "react";
import { DEFAULT_MONTHLY_SALARY } from "../salary-tax.constants";
import type { SalaryPeriod } from "../salary-tax.types";
import { calculateSalaryTax } from "../salary-tax.utils";

export const useTaxCalculator = () => {
  const [period, setPeriod] = useState<SalaryPeriod>("monthly");
  const [rawSalary, setRawSalary] = useState(String(DEFAULT_MONTHLY_SALARY));

  const salary = Number(rawSalary.replace(/[^0-9]/g, "")) || 0;
  const result = useMemo(() => calculateSalaryTax(period === "monthly" ? salary * 12 : salary), [period, salary]);

  const onSalaryChange = (value: string) => setRawSalary(value.replace(/[^0-9]/g, ""));
  const displaySalary = salary ? salary.toLocaleString("en-PK") : "";

  return { period, setPeriod, displaySalary, onSalaryChange, result };
};
