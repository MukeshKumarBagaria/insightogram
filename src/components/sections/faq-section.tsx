"use client";

import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import { FAQItem } from "@/types/content";
import { SectionWrapper, AnimatedHeading, AnimatedDiv } from "@/components/animations/section-wrapper";

interface FAQSectionProps {
    items: FAQItem[];
    headline?: string;
}

export function FAQSection({ items, headline = "Frequently Asked Questions" }: FAQSectionProps) {
    return (
        <SectionWrapper>
            <div className="text-center max-w-3xl mx-auto mb-12">
                <AnimatedHeading className="text-gray-900">
                    {headline}
                </AnimatedHeading>
            </div>

            <AnimatedDiv className="max-w-3xl mx-auto">
                <Accordion type="single" collapsible className="space-y-4">
                    {items.map((item, index) => (
                        <AccordionItem
                            key={index}
                            value={`item-${index}`}
                            className="bg-white rounded-xl border border-gray-100 shadow-sm px-6 data-[state=open]:shadow-md transition-shadow"
                        >
                            <AccordionTrigger className="text-left py-5 hover:no-underline [&[data-state=open]>svg]:rotate-180">
                                <span className="text-base font-medium text-gray-900 pr-4">
                                    {item.question}
                                </span>
                            </AccordionTrigger>
                            <AccordionContent className="pb-5 text-gray-600">
                                {item.answer}
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </AnimatedDiv>
        </SectionWrapper>
    );
}
