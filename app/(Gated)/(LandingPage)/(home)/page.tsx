import type { Metadata } from "next";
import StructuredData, { legalServiceStructuredData, organizationStructuredData, websiteStructuredData } from "@/components/structured-data";
import About from "./_components/about";
import ConsultationMarketplace from "./_components/consultation-market-place";
import Contact from "./_components/contact";
import CoreFeatures from "./_components/core-features";
import { CTA } from "./_components/cta";
import { HeroGeometric } from "./_components/hero-geometric";
import BlogNewsTeaser from "./_components/legal-blogs";
// import ChatBotButton from "./_components/chat-bot-button"
import { LegalChatbotDemo } from "./_components/legal-chatbot-demo";
import LegalKnowledgeBase from "./_components/legal-knowledge-base";
import LegalSummaries from "./_components/legal-summaries";
import { Pricing } from "./_components/pricing";

export const metadata: Metadata = {
  title: "QanoonMate - AI-Powered Legal Platform for Pakistan",
  description:
    "Get instant legal advice, connect with qualified lawyers, and access Pakistan's largest legal database. QanoonMate simplifies legal access with AI-driven solutions, case law research, and expert legal consultations.",
  keywords:
    "legal advice Pakistan, lawyer consultation, Pakistan law, legal database, AI legal assistant, case law, legal documents, law firm Pakistan, legal tech, Islamic law, Pakistani constitution",
  openGraph: {
    title: "QanoonMate - AI-Powered Legal Platform for Pakistan",
    description: "Get instant legal advice, connect with qualified lawyers, and access Pakistan's largest legal database with AI-driven solutions.",
    type: "website",
    url: "https://qanoonmate.com",
    images: [{ url: "/Pictures/qanoonmate-hero-og.jpg", width: 1200, height: 630, alt: "QanoonMate - Legal Tech Platform for Pakistan" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "QanoonMate - AI-Powered Legal Platform for Pakistan",
    description: "Get instant legal advice, connect with qualified lawyers, and access Pakistan's largest legal database.",
    images: ["/Pictures/qanoonmate-hero-twitter.jpg"],
  },
};

export default function Home() {
  // Pulse beam
  return (
    <>
      {/* Structured Data for SEO */}
      <StructuredData data={organizationStructuredData} />
      <StructuredData data={websiteStructuredData} />
      <StructuredData data={legalServiceStructuredData} />

      <main className="flex-1">
        <HeroGeometric />
        <About />
        <CoreFeatures />
        <LegalChatbotDemo />
        <LegalKnowledgeBase />
        <LegalSummaries />
        <ConsultationMarketplace />
        <BlogNewsTeaser />
        <Pricing />
        <CTA />
        <Contact />
        {/* <ChatBotButton /> */}
      </main>
    </>
  );
}
