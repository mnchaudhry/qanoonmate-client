import { Suspense } from "react";
import LandingPageHeader from "../landing-page-header";
import SiteBreadcrumbSchema from "../site-kit/site-breadcrumb-schema";
import type { LandingPageShellProps } from "./landing-page-shell.types";

const LandingPageShell = ({ title, description, crumb, path, children }: LandingPageShellProps) => (
  <>
    <SiteBreadcrumbSchema trail={[{ name: crumb, path }]} />
    <LandingPageHeader title={title} description={description} />
    <Suspense>{children}</Suspense>
  </>
);

export default LandingPageShell;
