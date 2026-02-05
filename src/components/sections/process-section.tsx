"use client";

import { motion } from "framer-motion";
import { ProcessStep } from "@/types/content";
import { SectionWrapper, AnimatedHeading } from "@/components/animations/section-wrapper";

interface ProcessSectionProps {
    headline: string;
    steps: ProcessStep[];
}

export function ProcessSection({ headline, steps }: ProcessSectionProps) {
    return (
        <SectionWrapper variant="gradient">
            <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
                <AnimatedHeading className="text-gray-900">
                    {headline}
                </AnimatedHeading>
            </div>

            <div className="relative">
                {/* Connection Line */}
                <div className="absolute left-8 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-0.5 bg-gradient-to-b from-violet-200 via-violet-400 to-indigo-400 hidden md:block" />

                <div className="space-y-8 md:space-y-12">
                    {steps.map((step, index) => (
                        <motion.div
                            key={step.number}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className={`relative flex flex-col md:flex-row items-start ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                                }`}
                        >
                            {/* Step Number Circle */}
                            <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 z-10">
                                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-violet-500/30">
                                    {step.number}
                                </div>
                            </div>

                            {/* Content */}
                            <div
                                className={`ml-24 md:ml-0 md:w-1/2 ${index % 2 === 0 ? "md:pr-16 md:text-right" : "md:pl-16"
                                    }`}
                            >
                                <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                                        {step.title}
                                    </h3>
                                    <p className="text-gray-600">{step.description}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </SectionWrapper>
    );
}
