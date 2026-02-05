"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ServiceCardProps {
    title: string;
    description: string;
    icon: ReactNode;
    features?: string[];
    className?: string;
    index?: number;
}

export function ServiceCard({
    title,
    description,
    icon,
    features,
    className,
    index = 0,
}: ServiceCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{
                duration: 0.5,
                delay: index * 0.1,
                ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={{ y: -8, transition: { duration: 0.3 } }}
            className={cn(
                "group relative p-6 md:p-8 bg-white rounded-2xl border border-gray-100",
                "shadow-sm hover:shadow-xl hover:shadow-violet-500/10",
                "transition-all duration-300",
                className
            )}
        >
            {/* Gradient overlay on hover */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-violet-500/5 to-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            <div className="relative">
                {/* Icon */}
                <div className="w-12 h-12 mb-5 rounded-xl bg-gradient-to-br from-violet-100 to-indigo-100 flex items-center justify-center text-violet-600 group-hover:from-violet-500 group-hover:to-indigo-500 group-hover:text-white transition-all duration-300">
                    {icon}
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-violet-700 transition-colors duration-300">
                    {title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                    {description}
                </p>

                {/* Features */}
                {features && features.length > 0 && (
                    <ul className="space-y-2">
                        {features.map((feature, i) => (
                            <li
                                key={i}
                                className="flex items-start text-sm text-gray-500"
                            >
                                <svg
                                    className="w-4 h-4 mr-2 mt-0.5 text-violet-500 flex-shrink-0"
                                    fill="currentColor"
                                    viewBox="0 0 20 20"
                                >
                                    <path
                                        fillRule="evenodd"
                                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                        clipRule="evenodd"
                                    />
                                </svg>
                                {feature}
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </motion.div>
    );
}

interface GlassCardProps {
    children: ReactNode;
    className?: string;
}

export function GlassCard({ children, className }: GlassCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className={cn(
                "relative p-6 md:p-8 rounded-2xl",
                "bg-white/60 backdrop-blur-xl",
                "border border-white/20 shadow-xl",
                className
            )}
        >
            {children}
        </motion.div>
    );
}

interface TrustCardProps {
    text: string;
    index?: number;
}

export function TrustCard({ text, index = 0 }: TrustCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="flex items-start space-x-3"
        >
            <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center">
                <svg
                    className="w-4 h-4 text-white"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                >
                    <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                    />
                </svg>
            </div>
            <p className="text-gray-700">{text}</p>
        </motion.div>
    );
}
