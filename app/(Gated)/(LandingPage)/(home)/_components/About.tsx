"use client";

import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { About as AboutImage } from '@/constants/images'
import { motion } from 'framer-motion'
import type { Variants } from 'framer-motion'
import { ArrowRight, CheckCircle } from 'lucide-react'
import SectionHeading from '../../_components/site-kit/section-heading'

const About: React.FC = () => {
  const fadeUpVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" }, },
  };

  return (
    <section className="bg-background py-16 md:py-24">
      <div className="container px-4 mx-auto max-w-7xl md:px-6">
        <SectionHeading eyebrow="About QanoonMate" title="Legal help for Pakistan in one place" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
          <motion.div
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h3 className="text-2xl md:text-3xl font-bold mb-6 leading-snug text-foreground">
              What QanoonMate does
            </h3>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              QanoonMate answers questions about Pakistani law, summarizes judgments and contracts, drafts legal documents, and connects you with a verified lawyer when you need one.
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-primary" />
                <span className="text-foreground">Answers that name the Act, section or judgment</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-primary" />
                <span className="text-foreground">Acts, case laws and guides, free to read</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-primary" />
                <span className="text-foreground">Consultations with verified lawyers</span>
              </div>
            </div>

            <Button
              onClick={() => {
                const el = document.getElementById("Contact")
                if (el) el.scrollIntoView({ behavior: "smooth" })
              }}
            >
              Contact us
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </motion.div>

          <motion.div
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src={AboutImage}
                alt="A legal notebook, gavel and pen on a desk"
                height={500}
                width={500}
                className="w-full h-auto object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent" />
            </div>

            <div className="absolute -bottom-6 -left-6 bg-primary text-neutral p-4 rounded-xl shadow-lg">
              <div className="text-2xl font-bold">Free</div>
              <div className="text-sm opacity-90">to read the law</div>
            </div>

            <div className="absolute -top-6 -right-6 bg-primary-dark text-neutral p-4 rounded-xl shadow-lg">
              <div className="text-2xl font-bold">24/7</div>
              <div className="text-sm opacity-90">Answers any time</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About
