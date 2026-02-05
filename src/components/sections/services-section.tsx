"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import * as LucideIcons from "lucide-react";
import { Button } from "@/components/ui/button";
import { ServiceCard } from "@/components/cards/service-card";
import { ServiceItem } from "@/types/content";
import { SectionWrapper, AnimatedHeading, AnimatedDiv } from "@/components/animations/section-wrapper";

interface ServicesSectionProps {
    headline: string;
    services: ServiceItem[];
    cta: string;
}

// Helper to get icon component by name
function getIcon(iconName?: string) {
    if (!iconName) return <LucideIcons.Sparkles className="w-6 h-6" />;
    const icons = LucideIcons as unknown as Record<string, React.ComponentType<{ className?: string }>>;
    const Icon = icons[iconName];
    return Icon ? <Icon className="w-6 h-6" /> : <LucideIcons.Sparkles className="w-6 h-6" />;
}

export function ServicesSection({ headline, services, cta }: ServicesSectionProps) {
    return (
        <SectionWrapper>
            <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
                <AnimatedHeading className="text-gray-900">
                    {headline}
                </AnimatedHeading>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-12">
                {services.map((service, index) => (
                    <ServiceCard
                        key={index}
                        index={index}
                        title={service.title}
                        description={service.description}
                        icon={getIcon(service.icon)}
                        features={service.features}
                    />
                ))}
            </div>

            <AnimatedDiv className="text-center">
                <Button
                    asChild
                    size="lg"
                    className="bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 transition-all duration-300 group"
                >
                    <Link href="#contact">
                        {cta}
                        <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                </Button>
            </AnimatedDiv>
        </SectionWrapper>
    );
}
