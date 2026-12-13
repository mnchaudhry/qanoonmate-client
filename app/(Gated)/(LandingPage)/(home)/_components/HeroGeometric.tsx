"use client";

import { motion, Variants } from "framer-motion";
import { ArrowRight, Scale, FileText, Gavel, BookOpen, ShieldCheck, User, Briefcase, Globe, } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import ElegantShape from "@/components/ui/elegant-shape";
import { FloatingIcon } from "@/components/floating-icon";
import { useEffect, useMemo, useState } from "react";
import { useAnalytics } from "@/hooks/use-analytics";

function HeroGeometric() {

    const { trackHeroCTA } = useAnalytics();

    ///////////////////////////////////////////////////// VARIABLES /////////////////////////////////////////////////////////////
    const titles = useMemo(() => ["powerful", "reliable", "dynamic", "secure", "modern"], []);

    ///////////////////////////////////////////////////// STATES /////////////////////////////////////////////////////////////
    const [titleNumber, setTitleNumber] = useState(0);
    useEffect(() => {
        const timeoutId = setTimeout(() => {
            setTitleNumber((prev) => (prev === titles.length - 1 ? 0 : prev + 1));
        }, 2000);
        return () => clearTimeout(timeoutId);
    }, [titleNumber, titles]);

    const fadeUpVariants3: Variants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 1, delay: 0.9, ease: "easeOut", },
        },
    };

    const fadeUpVariants4: Variants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 1, delay: 1.1, ease: "easeOut", },
        },
    };

    return (
        <>
            <div className="relative md:min-h-screen min-h-[80vh] w-full flex items-center justify-center overflow-hidden bg-background">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.05] via-transparent to-primary-dark/[0.05] blur-3xl" />

                <FloatingIcon Icon={Scale} delay={0} x={10} y={10} />
                <FloatingIcon Icon={FileText} delay={2} x={90} y={15} />
                <FloatingIcon Icon={Gavel} delay={4} x={20} y={40} />
                <FloatingIcon Icon={BookOpen} delay={6} x={15} y={85} />
                <FloatingIcon Icon={ShieldCheck} delay={8} x={50} y={95} />
                <FloatingIcon Icon={User} delay={10} x={90} y={95} />
                <FloatingIcon Icon={Briefcase} delay={12} x={70} y={30} />
                <FloatingIcon Icon={Globe} delay={14} x={80} y={70} />

                <div className="absolute inset-0 overflow-hidden">
                    <ElegantShape
                        delay={0.3}
                        width={600}
                        height={140}
                        rotate={12}
                        gradient="from-primary/[0.15]"
                        className="left-[-10%] md:left-[-5%] top-[15%] md:top-[20%]"
                    />

                    <ElegantShape
                        delay={0.5}
                        width={500}
                        height={120}
                        rotate={-15}
                        gradient="from-primary-dark/[0.15]"
                        className="right-[-5%] md:right-[0%] top-[70%] md:top-[75%]"
                    />

                    <ElegantShape
                        delay={0.4}
                        width={300}
                        height={80}
                        rotate={-8}
                        gradient="from-secondary/[0.15]"
                        className="left-[5%] md:left-[10%] bottom-[5%] md:bottom-[10%]"
                    />

                    <ElegantShape
                        delay={0.6}
                        width={200}
                        height={60}
                        rotate={20}
                        gradient="from-accent/[0.15]"
                        className="right-[15%] md:right-[20%] top-[10%] md:top-[15%]"
                    />

                    <ElegantShape
                        delay={0.7}
                        width={150}
                        height={40}
                        rotate={-25}
                        gradient="from-muted/[0.15]"
                        className="left-[20%] md:left-[25%] top-[5%] md:top-[10%]"
                    />
                </div>

                <div className="relative z-10 container mx-auto px-6 md:px-10">
                    <div className="max-w-4xl mx-auto text-center">

                        <motion.h1
                            className="flex flex-col items-center text-center text-6xl md:text-8xl font-semibold tracking-tighter leading-tight md:leading-[1.1]"
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, delay: 0.1 }}
                        >
                            <div className="flex gap-5">
                                <span className="text-primary">Your</span>
                                <span className="relative h-[1.2em] w-[6.5ch]">
                                    {titles.map((title, index) => (
                                        <motion.span
                                            key={index}
                                            className="absolute inset-0 font-semibold bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary-dark text-left"
                                            initial={{ opacity: 0, y: "-100%" }}
                                            animate={
                                                titleNumber === index
                                                    ? { y: 0, opacity: 1 }
                                                    : { y: titleNumber > index ? "-150%" : "150%", opacity: 0 }
                                            }
                                            transition={{ type: "spring", stiffness: 60 }}
                                        >
                                            {title}
                                        </motion.span>
                                    ))}
                                </span>
                            </div>
                            <span>Legal Companion</span>
                        </motion.h1>

                        <motion.div
                            variants={fadeUpVariants3}
                            initial="hidden"
                            animate="visible"
                            className='mt-6'
                        >
                            <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed font-light tracking-wide max-w-xl mx-auto px-4">
                                Ask questions about Pakistani law, draft documents and summarize judgments, with every answer citing the Act or case it relies on.
                            </p>
                        </motion.div>

                        <motion.div
                            variants={fadeUpVariants4}
                            initial="hidden"
                            animate="visible"
                            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
                        >
                            <Button size="lg" asChild className="cursor-pointer">
                                <Link
                                    href="/auth/sign-up"
                                    onClick={() => trackHeroCTA({ buttonText: 'Get Started Free', destination: '/auth/sign-up', ctaType: 'primary' })}
                                >
                                    Get Started Free
                                    <ArrowRight className="ml-2 h-5 w-5" />
                                </Link>
                            </Button>

                            <Button variant="outline" size="lg" asChild className="cursor-pointer">
                                <Link
                                    href="/chat"
                                    onClick={() => trackHeroCTA({ buttonText: 'Try AI Chatbot', destination: '/chat', ctaType: 'secondary' })}
                                >
                                    Try AI Chatbot
                                </Link>
                            </Button>

                        </motion.div>

                    </div>
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/80 pointer-events-none" />
            </div>
        </>
    );
}

export { HeroGeometric }
