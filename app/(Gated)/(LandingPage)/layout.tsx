"use client";

import React, { ReactNode } from 'react'
import SiteNavbar from './_components/site-navbar'
import SiteFooter from './_components/site-footer'
import SiteNewsletter from './_components/site-newsletter'
import { NEWSLETTER_HIDDEN_SEGMENT } from './_components/site-newsletter/site-newsletter.constants'
import { usePathname } from 'next/navigation'

const LandingPageLayout = ({ children }: { children: ReactNode }) => {

  const pathname = usePathname();
  const exludedNewsletter = pathname.includes(NEWSLETTER_HIDDEN_SEGMENT)

  return (
    <div className='flex min-h-screen w-screen flex-col overflow-x-clip'>
      <SiteNavbar />
      <div className="min-h-[50vh]">
        {children}
      </div>
      {
        !exludedNewsletter &&
        <SiteNewsletter />
      }
      <SiteFooter />
    </div>
  )
}

export default LandingPageLayout