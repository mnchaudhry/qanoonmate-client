import type { SiteLegalPageProps } from "../../_components/site-kit/site-legal-page/site-legal-page.types";

export const TERMS_COPY: SiteLegalPageProps = {
  crumb: "Terms of service",
  title: "Terms of service",
  updated: "13 December 2026",
  intro: "These terms govern your use of QanoonMate, a legal technology platform in Pakistan. By using QanoonMate you agree to them. If you do not agree, do not use the platform.",
  sections: [
    { id: "services", title: "Our services", paragraphs: ["QanoonMate gives access to legal resources, blogs, AI tools, lawyer consultations and paid credit packages. Some services are free and some are paid, on the packages available at the time you buy."] },
    { id: "eligibility", title: "Who can use QanoonMate", paragraphs: ["You must be at least 18 years old, or the age of majority where you live. By using QanoonMate you confirm that you are."] },
    {
      id: "accounts",
      title: "Your account",
      items: ["You need an account for some services.", "Give accurate and complete information when you sign up.", "Keep your sign-in details private.", "Tell us at once if someone uses your account without permission."],
    },
    {
      id: "content",
      title: "Content you post",
      paragraphs: ["You can post blogs, comments and other content."],
      items: [
        "You keep ownership of your content, and give QanoonMate a worldwide, royalty-free, non-exclusive licence to use, copy, share and display it as part of the services.",
        "Do not post content that is unlawful, defamatory, obscene, threatening or that infringes someone else's rights.",
        "We may remove or limit any content at our discretion.",
      ],
    },
    {
      id: "payments",
      title: "Payments and credits",
      items: ["Some features are paid for with credits bought in packages.", "Fees are paid in advance and are non-refundable unless the law requires a refund.", "We may suspend your access if you break these terms.", "We may change or end packages after giving notice."],
    },
    { id: "privacy", title: "Your data", paragraphs: ["We collect and use personal data as set out in our Privacy Policy. Keep your personal information accurate."] },
    {
      id: "ip",
      title: "Intellectual property",
      paragraphs: [
        "The software, design, trademarks and content on QanoonMate, other than content you post, belong to QanoonMate or its licensors.",
        "You may not copy, distribute or create works based on them without our written permission.",
      ],
    },
    {
      id: "conduct",
      title: "What you must not do",
      items: [
        "Use the services for anything unlawful.",
        "Pretend to be another person or organisation.",
        "Interfere with how the platform works.",
        "Get around access controls or security measures.",
        "Collect content automatically, including scraping or crawling, without our written permission.",
      ],
    },
    {
      id: "not-legal-advice",
      title: "Not legal advice",
      items: [
        "QanoonMate gives general legal information, tools and resources.",
        "QanoonMate is not a law firm and does not give legal advice.",
        "Using QanoonMate does not create a lawyer and client relationship with QanoonMate.",
        "For your own legal matter, consult a qualified lawyer.",
      ],
    },
    {
      id: "liability",
      title: "Limits on our liability",
      paragraphs: [
        "As far as the law allows, QanoonMate is not liable for indirect, incidental or consequential loss from using the services.",
        "Our total liability is limited to the amount you paid us in the twelve months before the claim.",
      ],
    },
    { id: "third-parties", title: "Third-party services", paragraphs: ["QanoonMate works with third-party services such as payment processors and storage providers. We are not responsible for those services."] },
    { id: "termination", title: "Ending your use", items: ["We may suspend or end your access without notice if you break these terms.", "You can stop using QanoonMate at any time by closing your account."] },
    { id: "law", title: "Governing law", paragraphs: ["These terms are governed by the laws of Pakistan, and the courts of Pakistan have exclusive jurisdiction over any dispute."] },
    { id: "changes", title: "Changes to these terms", paragraphs: ["We may update these terms. If you keep using QanoonMate after a change takes effect, you accept the updated terms."] },
  ],
  contactLine: "Questions about these terms?",
};
