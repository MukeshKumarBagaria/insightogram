"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LeadGenForm } from "@/components/forms/lead-gen-form";
import { HeroContent, LeadFormContent } from "@/types/content";

interface HeroSectionProps {
    content: HeroContent;
    formContent: LeadFormContent;
}

export function HeroSection({ content, formContent }: HeroSectionProps) {
    return (
        <section className="relative min-h-screen flex items-center overflow-hidden">
            {/* Background gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-violet-50 via-white to-indigo-50" />

            {/* Animated background shapes */}
            <div className="absolute inset-0 overflow-hidden">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.5 }}
                    transition={{ duration: 1 }}
                    className="absolute -top-40 -right-40 w-80 h-80 bg-violet-200 rounded-full blur-3xl"
                />
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.3 }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="absolute top-1/2 -left-20 w-60 h-60 bg-indigo-200 rounded-full blur-3xl"
                />
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.4 }}
                    transition={{ duration: 1, delay: 0.4 }}
                    className="absolute bottom-20 right-1/3 w-40 h-40 bg-purple-200 rounded-full blur-3xl"
                />
            </div>

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 lg:py-32">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                    {/* Left Content */}
                    <div className="text-center lg:text-left">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                        >
                            {content.trustSignal && (
                                <p className="inline-block px-4 py-1.5 mb-6 text-sm font-medium text-violet-700 bg-violet-100 rounded-full">
                                    {content.trustSignal}
                                </p>
                            )}
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                            className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900 mb-6"
                        >
                            {content.headline.split(" ").map((word, i, arr) => (
                                <span key={i}>
                                    {i >= arr.length - 2 ? (
                                        <span className="bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
                                            {word}{" "}
                                        </span>
                                    ) : (
                                        `${word} `
                                    )}
                                </span>
                            ))}
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                            className="text-lg md:text-xl text-gray-600 mb-8 max-w-xl mx-auto lg:mx-0"
                        >
                            {content.subheadline}
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                            className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
                        >
                            <Button
                                asChild
                                size="lg"
                                className="bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 transition-all duration-300 h-14 px-8 text-base group"
                            >
                                <Link href="#contact">
                                    {content.primaryCta}
                                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </Link>
                            </Button>
                        </motion.div>

                        {/* Trust Logos Placeholder */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.6, delay: 0.5 }}
                            className="mt-12 pt-8 border-t border-gray-200"
                        >
                            <p className="text-sm text-gray-500 mb-4">
                                Trusted by innovative companies
                            </p>
                            <div className="flex items-center justify-center lg:justify-start space-x-8 opacity-50">
                                {[1, 2, 3, 4].map((i) => (
                                    <div
                                        key={i}
                                        className="h-8 w-24 bg-gray-300 rounded animate-pulse"
                                    />
                                ))}
                            </div>
                        </motion.div>
                    </div>

                    {/* Right Form - Hidden on mobile, visible on desktop */}
                    <div className="hidden lg:block">
                        <LeadGenForm content={formContent} variant="sticky" />
                    </div>
                </div>

                {/* Mobile Form */}
                <div className="lg:hidden mt-12">
                    <LeadGenForm content={formContent} />
                </div>
            </div>
        </section>
    );
}
