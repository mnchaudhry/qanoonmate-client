"use client";

import { useMemo, useState } from "react";
import { calculateGratuity } from "../gratuity.utils";

const digits = (value: string) => value.replace(/[^0-9]/g, "");

export const useGratuityCalculator = () => {
  const [rawWages, setRawWages] = useState("60000");
  const [rawYears, setRawYears] = useState("5");
  const [rawMonths, setRawMonths] = useState("0");

  const wages = Number(digits(rawWages)) || 0;
  const years = Number(digits(rawYears)) || 0;
  const months = Math.min(11, Number(digits(rawMonths)) || 0);
  const result = useMemo(() => calculateGratuity(wages, years, months), [wages, years, months]);

  return {
    displayWages: wages ? wages.toLocaleString("en-PK") : "",
    onWagesChange: (value: string) => setRawWages(digits(value)),
    years: rawYears,
    months: rawMonths,
    onYearsChange: (value: string) => setRawYears(digits(value).slice(0, 2)),
    onMonthsChange: (value: string) => setRawMonths(digits(value).slice(0, 2)),
    result,
  };
};
