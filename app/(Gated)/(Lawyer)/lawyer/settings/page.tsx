"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import type { ProfileCompletionData } from "@/lib/types/profile.types";
import { calculateProfileCompletion } from "@/lib/utils/profile-completion";
import type { RootState } from "@/store/store";
import type { ILawyer } from "@/store/types/lawyer.types";
import { MobileSettingsSidebar } from "./_components/mobile-settings-sidebar";
import { SettingsContent } from "./_components/settings-content";
import { SettingsSidebar } from "./_components/settings-sidebar";

export default function LawyerSettings() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user } = useSelector((state: RootState) => state.auth);
  const lawyer = user as ILawyer;

  const [activeSection, setActiveSection] = useState("profile");
  const [completion, setCompletion] = useState<ProfileCompletionData | null>(null);

  useEffect(() => {
    const section = searchParams.get("section");
    if (section) {
      setActiveSection(section);
    }
  }, [searchParams]);

  useEffect(() => {
    if (lawyer) {
      const completionData = calculateProfileCompletion(lawyer);
      setCompletion(completionData);
    }
  }, [lawyer]);

  const handleSectionChange = (section: string) => {
    setActiveSection(section);
    router.push(`/lawyer/settings?section=${section}`, { scroll: false });
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 pb-8 pt-2">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Mobile Sidebar */}
          <MobileSettingsSidebar activeSection={activeSection} onSectionChange={handleSectionChange} completion={completion} />

          {/* Desktop Sidebar */}
          <div className="hidden lg:block">
            <SettingsSidebar activeSection={activeSection} onSectionChange={handleSectionChange} completion={completion} />
          </div>

          {/* Content */}
          <div className="flex-1">
            <SettingsContent activeSection={activeSection} />
          </div>
        </div>
      </div>
    </div>
  );
}
