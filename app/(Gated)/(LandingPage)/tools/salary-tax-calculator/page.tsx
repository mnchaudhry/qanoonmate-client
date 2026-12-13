import type { Metadata } from "next";
import SalaryTaxPage from "./_components/salary-tax-page";

const TITLE = "Salary tax calculator Pakistan 2026-27";
const DESCRIPTION = "Work out income tax on a salary in Pakistan for 2026-27. Enter monthly or yearly pay to see tax per month, tax per year and take-home pay.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/tools/salary-tax-calculator" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/tools/salary-tax-calculator",
    type: "website",
    images: [{ url: "/home/library-acts.webp", alt: "White shelves of green statute volumes beside an open book with a green ribbon" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/home/library-acts.webp"] },
};

const Page = () => <SalaryTaxPage />;

export default Page;
