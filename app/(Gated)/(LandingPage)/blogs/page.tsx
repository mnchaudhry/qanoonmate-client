'use client'

import React from 'react'
import LandingPageHeader from '../_components/landing-page-header'
import Blogs from './_components/blogs'
import News from './_components/news'

const BlogsAndNews = () => {

    return (
        <section className="relative bg-background antialiased min-h-screen !pt-0">

            <LandingPageHeader
                title="Blogs"
                description="Explore our collection of insightful blogs covering various topics, including legal updates, case studies, and expert opinions."
            />

            <div className="container mx-auto mt-10 grid grid-cols-1 lg:grid-cols-3 gap-8 px-4">
                <Blogs />
                <div className="order-first lg:order-none">
                  <News />
                </div>
            </div>

        </section>
    )
}

export default BlogsAndNews
