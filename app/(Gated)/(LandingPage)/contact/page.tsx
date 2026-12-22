import { sitePageMetadata } from "@/lib/site-metadata";
import SiteBreadcrumbSchema from "../_components/site-kit/site-breadcrumb-schema";
import ContactPage from "./_components/contact-page";

const PATH = "/contact";

export const metadata = sitePageMetadata({
  title: "Contact QanoonMate: email and support",
  description: "Contact QanoonMate about your account, credits or joining as a lawyer. Email contact@qanoonmate.com or message us on social media.",
  path: PATH,
});

export default function Page() {
  return (
    <>
      <SiteBreadcrumbSchema trail={[{ name: "Contact", path: PATH }]} />
      <ContactPage />
    </>
  );
}
