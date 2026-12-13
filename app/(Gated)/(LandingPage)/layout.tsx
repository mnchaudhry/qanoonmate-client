"use client";

import React, { ReactNode } from 'react'
import SiteNavbar from './_components/site-navbar'
import SiteFooter from './_components/site-footer'
import SiteClosing from './_components/site-closing'
import { CLOSING_HIDDEN_SEGMENT } from './_components/site-closing/site-closing.constants'
import { usePathname } from 'next/navigation'

const LandingPageLayout = ({ children }: { children: ReactNode }) => {

  const pathname = usePathname();
  const hideClosing = pathname.includes(CLOSING_HIDDEN_SEGMENT)

  return (
    <div className='site flex min-h-screen w-screen flex-col overflow-x-clip bg-background text-foreground'>
      <SiteNavbar />
      <div className="min-h-[50vh]">
        {children}
      </div>
      {
        !hideClosing &&
        <SiteClosing />
      }
      <SiteFooter />
    </div>
  )
}

export default LandingPageLayout