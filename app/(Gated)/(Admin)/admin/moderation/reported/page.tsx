import { PageHeader } from '@/app/(Gated)/(Admin)/_components/page-header';
import React from 'react';

const ReportedContentModerationPage = () => {
  return (
    <div className='space-y-6'>
      <PageHeader
        title="Reported Content Moderation"
        description="View and manage reported content."
      />
    </div>
  )
}

export default ReportedContentModerationPage; 