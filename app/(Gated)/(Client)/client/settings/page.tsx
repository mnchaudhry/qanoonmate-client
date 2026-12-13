"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getClientSettings } from "@/store/reducers/client-settings-slice";
import type { AppDispatch, RootState } from "@/store/store";
import { MobileSettingsSidebar } from "./_components/mobile-settings-sidebar";
import { SettingsContent } from "./_components/settings-content";
import { SettingsSidebar } from "./_components/settings-sidebar";

const SettingsPage = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const dispatch = useDispatch<AppDispatch>();
  const { loading } = useSelector((state: RootState) => state.clientSettings);

  const [activeSection, setActiveSection] = useState("profile");

  useEffect(() => {
    dispatch(getClientSettings());
  }, [dispatch]);

  useEffect(() => {
    const section = searchParams.get("section");
    if (section) {
      setActiveSection(section);
    }
  }, [searchParams]);

  const handleSectionChange = (section: string) => {
    setActiveSection(section);
    router.push(`/client/settings?section=${section}`, { scroll: false });
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Mobile Sidebar */}
          <MobileSettingsSidebar activeSection={activeSection} onSectionChange={handleSectionChange} />

          {/* Desktop Sidebar */}
          <div className="hidden lg:block">
            <SettingsSidebar activeSection={activeSection} onSectionChange={handleSectionChange} />
          </div>

          {/* Content */}
          <div className="flex-1">
            {loading ? (
              <div className="flex items-center justify-center h-64">
                <div className="flex items-center gap-3 text-muted-foreground">
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary"></div>
                  <span>Loading settings...</span>
                </div>
              </div>
            ) : (
              <SettingsContent activeSection={activeSection} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
