import { Metadata } from "next";
import { performanceMarketingContent } from "@/lib/content/performance-marketing";
import { HeroSection } from "@/components/sections/hero-section";
import { ProblemSection } from "@/components/sections/problem-section";
import { ServicesSection } from "@/components/sections/services-section";
import { TrustSection } from "@/components/sections/trust-section";
import { ProcessSection } from "@/components/sections/process-section";
import { CTASection, FinalCTA } from "@/components/sections/cta-section";
import { FAQSection } from "@/components/sections/faq-section";

export const metadata: Metadata = {
    title: performanceMarketingContent.meta.title,
    description: performanceMarketingContent.meta.description,
};

export default function PerformanceMarketingPage() {
    const content = performanceMarketingContent;

    return (
        <>
            <HeroSection content={content.hero} formContent={content.form} />
            <ProblemSection content={content.problem} />
            <ServicesSection
                headline={content.services.headline}
                services={content.services.items}
                cta={content.services.cta}
            />
            <TrustSection headline="Why US Companies Trust Insightogram" points={content.trustPoints} />
            <ProcessSection headline={content.process.headline} steps={content.process.steps} />
            <CTASection content={content.primaryCta} />
            <FAQSection items={content.faq} />
            <FinalCTA headline={content.finalCta.headline} cta={content.finalCta.cta} />
        </>
    );
}
