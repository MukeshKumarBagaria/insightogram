import { Metadata } from "next";
import { onDemandTalentContent } from "@/lib/content/on-demand-talent";
import { HeroSection } from "@/components/sections/hero-section";
import { ProblemSection } from "@/components/sections/problem-section";
import { ServicesSection } from "@/components/sections/services-section";
import { TrustSection } from "@/components/sections/trust-section";
import { ProcessSection } from "@/components/sections/process-section";
import { CTASection, FinalCTA } from "@/components/sections/cta-section";
import { FAQSection } from "@/components/sections/faq-section";

export const metadata: Metadata = {
    title: onDemandTalentContent.meta.title,
    description: onDemandTalentContent.meta.description,
};

export default function OnDemandTalentPage() {
    const content = onDemandTalentContent;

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
