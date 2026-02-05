"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CTASection as CTASectionType } from "@/types/content";
import { SectionWrapper, AnimatedHeading, AnimatedDiv } from "@/components/animations/section-wrapper";

interface CTASectionProps {
    content: CTASectionType;
}

export function CTASection({ content }: CTASectionProps) {
    return (
        <SectionWrapper variant="gradient" id="contact">
            <div className="max-w-3xl mx-auto text-center">
                <AnimatedHeading className="text-gray-900 mb-6">
                    {content.headline}
                </AnimatedHeading>

                {content.valueBullets && content.valueBullets.length > 0 && (
                    <AnimatedDiv className="mb-8">
                        <div className="flex flex-col items-center space-y-3">
                            {content.valueBullets.map((bullet, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.4, delay: index * 0.1 }}
                                    className="flex items-center space-x-3"
                                >
                                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                                    <span className="text-gray-700">{bullet}</span>
                                </motion.div>
                            ))}
                        </div>
                    </AnimatedDiv>
                )}

                <AnimatedDiv>
                    <Button
                        asChild
                        size="lg"
                        className="bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white shadow-xl shadow-violet-500/30 hover:shadow-violet-500/50 transition-all duration-300 h-14 px-8 text-base group"
                    >
                        <Link href="#contact">
                            {content.primaryCta}
                            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </Button>
                </AnimatedDiv>

                {content.microcopy && (
                    <AnimatedDiv className="mt-4">
                        <p className="text-sm text-gray-500">{content.microcopy}</p>
                    </AnimatedDiv>
                )}
            </div>
        </SectionWrapper>
    );
}

// Final CTA variant for page bottom
interface FinalCTAProps {
    headline: string;
    cta: string;
}

export function FinalCTA({ headline, cta }: FinalCTAProps) {
    return (
        <section className="relative py-20 md:py-28 overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-indigo-600" />
            <div className="absolute inset-0">
                <div className="absolute top-0 left-1/4 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
                <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
            </div>

            <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-8"
                >
                    {headline}
                </motion.h2>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    <Button
                        asChild
                        size="lg"
                        className="bg-white text-violet-600 hover:bg-gray-100 shadow-xl h-14 px-8 text-base font-semibold group"
                    >
                        <Link href="#contact">
                            {cta}
                            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </Button>
                </motion.div>
            </div>
        </section>
    );
}
