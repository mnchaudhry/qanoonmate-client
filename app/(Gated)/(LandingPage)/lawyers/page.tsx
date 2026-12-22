import { sitePageMetadata } from "@/lib/site-metadata";
import LandingPageShell from "../_components/landing-page-shell";
import LawyersDirectory from "./_components/lawyers-directory";

const PATH = "/lawyers";

export const metadata = sitePageMetadata({
  title: "Find Qualified Lawyers in Pakistan",
  description: "Find lawyers across Pakistan on QanoonMate. Browse profiles, compare practice areas and fees, and book a consultation with a lawyer who fits your case.",
  path: PATH,
});

const LawyersPage = () => (
  <LandingPageShell title="Find Expert Lawyers" description="Connect with verified legal professionals specializing in your area of need." crumb="Lawyers" path={PATH}>
    <LawyersDirectory />
  </LandingPageShell>
);

export default LawyersPage;
