"use client";

import { useEffect, useState } from "react";
import { getAdminDashboardStats } from "@/store/api";
import type { DashboardStats } from "@/store/types/admin.types";
import { PageHeader } from "../../_components/page-header";
import AIInsights from "./_components/ai-insights";
import CalendarLogsPanel from "./_components/calendar-logs-panel";
import ModerationStatus from "./_components/moderation-status";
import PlatformStatistics from "./_components/platform-statistics";
import QuickActions from "./_components/quick-actions";
import RecentActivityFeed from "./_components/recent-activity-feed";
import UsageAnalytics from "./_components/usage-analytics";

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);

  useEffect(() => {
    getAdminDashboardStats()
      .then((res) => {
        setStats(res.data.data!);
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="space-y-6">
      {/* Overview Header */}
      <PageHeader title="Platform Overview" description="Monitor platform performance, user activity, and system metrics at a glance." />

      {/* Platform Statistics */}
      <PlatformStatistics stats={stats} />

      {/* Quick Actions */}
      <QuickActions stats={stats} />

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Activity Feed */}
        <div className="lg:col-span-1">
          <RecentActivityFeed />
        </div>

        {/* Right Column - Moderation & Analytics */}
        <div className="lg:col-span-2 space-y-6">
          <ModerationStatus stats={stats} />
          <UsageAnalytics />
        </div>
      </div>

      {/* Calendar & Logs Panel */}
      <CalendarLogsPanel />

      {/* AI Insights */}
      <AIInsights />
    </div>
  );
}
