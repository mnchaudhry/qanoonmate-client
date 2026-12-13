export const countableYears = (years: number, months: number) => {
  const wholeYears = Math.max(0, Math.floor(years));
  const extraMonths = Math.min(11, Math.max(0, Math.floor(months)));
  return wholeYears + (extraMonths > 6 ? 1 : 0);
};

export const calculateGratuity = (monthlyWages: number, years: number, months: number) => {
  const wages = Math.max(0, Math.round(monthlyWages));
  const counted = countableYears(years, months);
  return { wages, counted, amount: wages * counted };
};

export const formatRupees = (value: number) => `Rs ${Math.round(value).toLocaleString("en-PK")}`;
