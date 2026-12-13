import { Metadata } from 'next'
import About from "./_components/About"
// import ChatBotButton from "./_components/ChatBotButton"
import HomeAnswerDemo from "./_components/home-answer-demo"
import HomeBlog from "./_components/home-blog"
import HomeLawyers from "./_components/home-lawyers"
import CoreFeatures from "./_components/core-features"
import HomeFaq from "./_components/home-faq"
import HomeLawLibrary from "./_components/home-law-library"
import HomeSummaries from "./_components/home-summaries"
import { HeroGeometric } from "./_components/HeroGeometric"
import HomePricing from "./_components/home-pricing"
import StructuredData, { organizationStructuredData, websiteStructuredData, legalServiceStructuredData } from "@/components/structured-data"

export const metadata: Metadata = {
  title: 'QanoonMate - AI-Powered Legal Platform for Pakistan',
  description: 'Get instant legal advice, connect with qualified lawyers, and access Pakistan\'s largest legal database. QanoonMate simplifies legal access with AI-driven solutions, case law research, and expert legal consultations.',
  keywords: 'legal advice Pakistan, lawyer consultation, Pakistan law, legal database, AI legal assistant, case law, legal documents, law firm Pakistan, legal tech, Islamic law, Pakistani constitution',
  openGraph: {
    title: 'QanoonMate - AI-Powered Legal Platform for Pakistan',
    description: 'Get instant legal advice, connect with qualified lawyers, and access Pakistan\'s largest legal database with AI-driven solutions.',
    type: 'website',
    url: 'https://qanoonmate.com',
    images: [
      {
        url: '/Pictures/qanoonmate-hero-og.jpg',
        width: 1200,
        height: 630,
        alt: 'QanoonMate - Legal Tech Platform for Pakistan'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'QanoonMate - AI-Powered Legal Platform for Pakistan',
    description: 'Get instant legal advice, connect with qualified lawyers, and access Pakistan\'s largest legal database.',
    images: ['/Pictures/qanoonmate-hero-twitter.jpg']
  }
}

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
        <HomeAnswerDemo />
        <HomeLawLibrary />
        <HomeSummaries />
        <HomeLawyers />
        <HomePricing />
        <HomeBlog />
        <HomeFaq />
        {/* <ChatBotButton /> */}
      </main>
    </>
  )
}