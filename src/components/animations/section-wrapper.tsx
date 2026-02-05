"use client";

import { ReactNode, useRef } from "react";
import { motion, useInView, Variants } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionWrapperProps {
    children: ReactNode;
    className?: string;
    id?: string;
    variant?: "default" | "gray" | "dark" | "gradient";
    delay?: number;
}

const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.1,
        },
    },
};

export const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.6,
            ease: [0.22, 1, 0.36, 1],
        },
    },
};

export function SectionWrapper({
    children,
    className,
    id,
    variant = "default",
    delay = 0,
}: SectionWrapperProps) {
    const ref = useRef<HTMLElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    const bgClasses = {
        default: "bg-white",
        gray: "bg-gray-50",
        dark: "bg-gray-950 text-white",
        gradient: "bg-gradient-to-br from-violet-50 via-white to-indigo-50",
    };

    return (
        <motion.section
            ref={ref}
            id={id}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={containerVariants}
            className={cn(
                "py-16 md:py-24 lg:py-32 overflow-hidden",
                bgClasses[variant],
                className
            )}
            style={{ transitionDelay: `${delay}ms` }}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">{children}</div>
        </motion.section>
    );
}

// Animated text components
export function AnimatedHeading({
    children,
    className,
    as: Tag = "h2",
}: {
    children: ReactNode;
    className?: string;
    as?: "h1" | "h2" | "h3" | "h4";
}) {
    return (
        <motion.div variants={itemVariants}>
            <Tag
                className={cn(
                    Tag === "h1" && "text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight",
                    Tag === "h2" && "text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight",
                    Tag === "h3" && "text-2xl md:text-3xl font-bold",
                    Tag === "h4" && "text-xl md:text-2xl font-semibold",
                    className
                )}
            >
                {children}
            </Tag>
        </motion.div>
    );
}

export function AnimatedText({
    children,
    className,
}: {
    children: ReactNode;
    className?: string;
}) {
    return (
        <motion.p variants={itemVariants} className={cn("text-gray-600", className)}>
            {children}
        </motion.p>
    );
}

export function AnimatedDiv({
    children,
    className,
}: {
    children: ReactNode;
    className?: string;
}) {
    return (
        <motion.div variants={itemVariants} className={className}>
            {children}
        </motion.div>
    );
}

// Stagger container for grid items
export function StaggerContainer({
    children,
    className,
}: {
    children: ReactNode;
    className?: string;
}) {
    return (
        <motion.div
            variants={{
                hidden: { opacity: 0 },
                visible: {
                    opacity: 1,
                    transition: {
                        staggerChildren: 0.1,
                    },
                },
            }}
            className={className}
        >
            {children}
        </motion.div>
    );
}
