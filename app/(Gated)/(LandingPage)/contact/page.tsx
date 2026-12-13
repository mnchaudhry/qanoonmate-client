import type { Metadata } from "next";
import ContactPage from "./_components/contact-page";

export const metadata: Metadata = {
  title: "Contact QanoonMate: email and support",
  description: "Contact QanoonMate about your account, credits or joining as a lawyer. Email contact@qanoonmate.com or message us on social media.",
  alternates: { canonical: "https://qanoonmate.com/contact" },
  openGraph: {
    title: "Contact QanoonMate: email and support",
    description: "Contact QanoonMate about your account, credits or joining as a lawyer.",
    type: "website",
    url: "https://qanoonmate.com/contact",
  },
  twitter: { card: "summary", title: "Contact QanoonMate: email and support", description: "Contact QanoonMate about your account, credits or joining as a lawyer." },
};

export default function Page() {
  return <ContactPage />;
}
