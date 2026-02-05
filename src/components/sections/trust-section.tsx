"use client";

import { SectionWrapper, AnimatedHeading } from "@/components/animations/section-wrapper";
import { TrustCard } from "@/components/cards/service-card";
import { TrustPoint } from "@/types/content";

interface TrustSectionProps {
    headline?: string;
    points: TrustPoint[];
}

export function TrustSection({ headline = "Why Companies Trust Us", points }: TrustSectionProps) {
    return (
        <SectionWrapper variant="gray">
            <div className="text-center max-w-3xl mx-auto mb-12">
                <AnimatedHeading className="text-gray-900">
                    {headline}
                </AnimatedHeading>
            </div>

            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                {points.map((point, index) => (
                    <TrustCard key={index} text={point.text} index={index} />
                ))}
            </div>
        </SectionWrapper>
    );
}
