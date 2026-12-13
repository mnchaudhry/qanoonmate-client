"use client";

import React, { ReactNode } from 'react'
import SiteNavbar from './_components/site-navbar'
import SiteFooter from './_components/site-footer'
import NewsLetter from './_components/newsletter'
import { usePathname } from 'next/navigation'

const LandingPageLayout = ({ children }: { children: ReactNode }) => {

  const pathname = usePathname();
  const exludedNewsletter = pathname.includes('/book')

  return (
    <div className='flex flex-col min-h-screen w-screen overflow-x-hidden '>
      <SiteNavbar />
      <div className="min-h-[50vh]">
        {children}
      </div>
      {
        !exludedNewsletter &&
        <NewsLetter />
      }
      <SiteFooter />
    </div>
  )
}

export default LandingPageLayout