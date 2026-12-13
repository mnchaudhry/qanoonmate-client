"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import NewsLetter from "./_components/newsletter";
import SiteFooter from "./_components/site-footer";
import SiteNavbar from "./_components/site-navbar";

const LandingPageLayout = ({ children }: { children: ReactNode }) => {
  const pathname = usePathname();
  const exludedNewsletter = pathname.includes("/book");

  return (
    <div className="flex flex-col min-h-screen w-screen overflow-x-hidden ">
      <SiteNavbar />
      <div className="min-h-[50vh]">{children}</div>
      {!exludedNewsletter && <NewsLetter />}
      <SiteFooter />
    </div>
  );
};

export default LandingPageLayout;
