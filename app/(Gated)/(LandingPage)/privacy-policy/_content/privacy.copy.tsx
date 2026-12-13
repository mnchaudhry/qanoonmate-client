import type { SiteLegalPageProps } from "../../_components/site-kit/site-legal-page/site-legal-page.types";

export const PRIVACY_COPY: SiteLegalPageProps = {
  crumb: "Privacy policy",
  title: "Privacy policy",
  updated: "13 December 2026",
  intro: "This policy explains what personal data QanoonMate collects when you use the website and app, why we collect it, who we share it with and the choices you have.",
  sections: [
    {
      id: "what-we-collect",
      title: "What we collect",
      items: [
        "Account details: your name, email address, phone number if you give it, and your sign-in details.",
        "What you send us: questions you ask the legal AI chat, documents you upload for a summary, drafts you create and messages you send.",
        "Lawyer bookings: the details you share when you book or attend a consultation.",
        "Payments: the package you buy and the payment status. Card and wallet details are handled by our payment processor, not stored by QanoonMate.",
        "Usage data: pages you visit, features you use, your device and browser type, and your approximate location from your IP address.",
      ],
    },
    {
      id: "how-we-use",
      title: "How we use it",
      items: [
        "To run your account and give you the services you ask for.",
        "To answer your questions, summarise your documents and connect you with lawyers you choose.",
        "To process payments and keep a record of them.",
        "To fix problems, prevent misuse and improve QanoonMate.",
        "To send you emails you asked for, such as the newsletter. You can unsubscribe at any time.",
      ],
    },
    {
      id: "sharing",
      title: "Who we share it with",
      paragraphs: ["We do not sell your personal data. We share it only where needed to run QanoonMate:"],
      items: [
        "Lawyers you book, who receive the details of your booking.",
        "Our payment processor, to take payments.",
        "Service providers that host, store and analyse our data for us, such as cloud hosting, Google Analytics, Microsoft Clarity and PostHog.",
        "Authorities, when the law requires it.",
      ],
    },
    {
      id: "cookies",
      title: "Cookies and analytics",
      paragraphs: ["We use cookies and similar tools to keep you signed in and to understand how people use QanoonMate. You can block cookies in your browser, but some parts of QanoonMate may then stop working."],
    },
    { id: "security", title: "Keeping data safe", paragraphs: ["We use reasonable technical and organisational measures to protect your data. No system is completely secure, so keep your sign-in details private."] },
    { id: "retention", title: "How long we keep it", paragraphs: ["We keep your data while your account is open and for as long as we need it for the purposes above or to meet legal obligations. When you close your account, we delete or anonymise your data unless we must keep it."] },
    {
      id: "your-choices",
      title: "Your choices",
      items: ["Ask for a copy of the personal data we hold about you.", "Ask us to correct data that is wrong.", "Ask us to delete your account and data.", "Unsubscribe from emails using the link in each email."],
    },
    { id: "children", title: "Children", paragraphs: ["QanoonMate is for people aged 18 and over. We do not knowingly collect data from children."] },
    { id: "changes", title: "Changes to this policy", paragraphs: ["We may update this policy. We will change the date at the top when we do, and tell you about important changes."] },
  ],
  contactLine: "To use any of these choices or ask about your data, write to us.",
};
