"use client";

import { LawyerGuard } from "@/components/auth-guard";
import PageSkeleton from "@/components/skeletons/page-skeleton";
import LawyerNavbar from "./_components/lawyer-navbar";

export default function LawyerLayout({ children }: { children: React.ReactNode }) {
  return (
    <LawyerGuard redirectTo="/" fallback={<PageSkeleton />}>
      <div className="w-full flex-1 min-h-screen transition-all mx-auto pb-4">
        <LawyerNavbar />
        <main className="px-6 w-full">{children}</main>
      </div>
    </LawyerGuard>
  );
}
