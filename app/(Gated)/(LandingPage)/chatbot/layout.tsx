import type { ReactNode } from "react";
import { sitePageMetadata } from "@/lib/site-metadata";
import SiteBreadcrumbSchema from "../_components/site-kit/site-breadcrumb-schema";

const PATH = "/chatbot";

export const metadata = sitePageMetadata({
  title: "AI Legal Assistant - Get Instant Legal Advice",
  description: "Chat with the QanoonMate AI legal assistant for answers to your questions about Pakistani law, with preliminary guidance available 24/7.",
  path: PATH,
});

const ChatbotLayout = ({ children }: { children: ReactNode }) => (
  <>
    <SiteBreadcrumbSchema trail={[{ name: "AI legal assistant", path: PATH }]} />
    {children}
  </>
);

export default ChatbotLayout;
