"use client";

import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import EarningsStatsStrip from './_components/earnings-stats-strip';
import EarningsChart from './_components/earnings-chart';
import EarningsBreakdownTable from './_components/earnings-breakdown-table';
import WithdrawalRequestsTable from './_components/withdrawal-requests-table';
import DashboardPageHeader from '@/components/dashboard-page-header';
import ComingSoon from '@/components/coming-soon';

export default function Earnings() {

  const isComingSoon = true;

  if (isComingSoon) return <ComingSoon
    title='Earnings Overview'
    description='This page is currently under construction. Stay tuned for updates!'
  />;

  return (
    <div className="space-y-6 pb-8">

      <DashboardPageHeader
        title="Earnings Overview"
        description="Track your earnings, withdrawals, and financial activity at a glance."
      />

      <EarningsStatsStrip />

      <Card className="border-border">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-foreground">Payment History</CardTitle>
          <CardDescription className="text-muted-foreground">Visualize your earnings trends and history. Switch chart type as needed.</CardDescription>
        </CardHeader>
        <CardContent>
          <EarningsChart />
        </CardContent>
      </Card>

      <Card className="border-border">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-foreground">Earnings Breakdown</CardTitle>
          <CardDescription className="text-muted-foreground">Detailed view of your recent earnings and sessions.</CardDescription>
        </CardHeader>
        <CardContent>
          <EarningsBreakdownTable />
        </CardContent>
      </Card>

      <Card className="border-border">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-foreground">Withdrawal Requests</CardTitle>
          <CardDescription className="text-muted-foreground">Manage your withdrawal requests and track their status.</CardDescription>
        </CardHeader>
        <CardContent>
          <WithdrawalRequestsTable />
        </CardContent>
      </Card>
    </div>
  );
}