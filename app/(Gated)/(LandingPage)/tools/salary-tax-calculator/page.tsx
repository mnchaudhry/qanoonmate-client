import type { Metadata } from 'next';
import SalaryTaxPage from './_components/salary-tax-page';

const TITLE = 'Salary tax calculator Pakistan 2026-27';
const DESCRIPTION = 'Work out your income tax on salary in Pakistan for 2026-27. Enter your monthly or yearly salary to see tax per month, tax per year and take-home pay.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: 'https://qanoonmate.com/tools/salary-tax-calculator' },
  openGraph: { title: TITLE, description: DESCRIPTION, url: 'https://qanoonmate.com/tools/salary-tax-calculator', type: 'website' },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

export default function Page() {
  return <SalaryTaxPage />;
}
