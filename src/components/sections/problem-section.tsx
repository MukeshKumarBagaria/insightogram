"use client";

import { motion } from "framer-motion";
import { AlertCircle } from "lucide-react";
import { ProblemSection as ProblemSectionType } from "@/types/content";
import { SectionWrapper, AnimatedHeading, AnimatedText } from "@/components/animations/section-wrapper";

interface ProblemSectionProps {
    content: ProblemSectionType;
}

export function ProblemSection({ content }: ProblemSectionProps) {
    return (
        <SectionWrapper variant="gray">
            <div className="text-center max-w-3xl mx-auto mb-12">
                <AnimatedHeading className="text-gray-900 mb-4">
                    {content.headline}
                </AnimatedHeading>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                {content.painPoints.map((point, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className="flex items-start space-x-4 p-5 bg-white rounded-xl border border-gray-100 shadow-sm"
                    >
                        <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center">
                            <AlertCircle className="w-5 h-5 text-red-500" />
                        </div>
                        <p className="text-gray-700 text-sm leading-relaxed">{point.text}</p>
                    </motion.div>
                ))}
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-center"
            >
                <div className="inline-block px-6 py-3 bg-gradient-to-r from-violet-600 to-indigo-600 rounded-xl">
                    <AnimatedText className="text-white font-medium text-lg">
                        {content.bridgeStatement}
                    </AnimatedText>
                </div>
            </motion.div>
        </SectionWrapper>
    );
}
