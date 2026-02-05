import Link from "next/link";
import { ArrowRight } from "lucide-react";
import * as LucideIcons from "lucide-react";
import { Button } from "@/components/ui/button";
import { homeContent } from "@/lib/content/home";
import { dataAnalyticsContent } from "@/lib/content/data-analytics";
import {
  SectionWrapper,
  AnimatedHeading,
  AnimatedText,
  AnimatedDiv,
} from "@/components/animations/section-wrapper";
import { ServiceCard } from "@/components/cards/service-card";

// Helper to get icon component by name
function getIcon(iconName?: string) {
  if (!iconName) return <LucideIcons.Sparkles className="w-6 h-6" />;
  const icons = LucideIcons as unknown as Record<string, React.ComponentType<{ className?: string }>>;
  const Icon = icons[iconName];
  return Icon ? <Icon className="w-6 h-6" /> : <LucideIcons.Sparkles className="w-6 h-6" />;
}

export default function HomePage() {
  const { hero, services, caseStudies, trustSection, contactCta } = homeContent;

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-violet-50 via-white to-indigo-50" />

        {/* Animated background shapes */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-violet-200 rounded-full blur-3xl opacity-50" />
          <div className="absolute top-1/2 -left-20 w-60 h-60 bg-indigo-200 rounded-full blur-3xl opacity-30" />
          <div className="absolute bottom-20 right-1/3 w-40 h-40 bg-purple-200 rounded-full blur-3xl opacity-40" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 lg:py-32">
          <div className="text-center max-w-4xl mx-auto">
            <p className="inline-block px-4 py-1.5 mb-6 text-sm font-medium text-violet-700 bg-violet-100 rounded-full">
              Data Analytics · Development · Marketing
            </p>

            <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold tracking-tight text-gray-900 mb-6">
              {hero.headline.split(" ").map((word, i) => (
                <span key={i}>
                  {word === "Revenue" ? (
                    <span className="bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
                      {word}
                    </span>
                  ) : (
                    word
                  )}{" "}
                </span>
              ))}
            </h1>

            <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              {hero.subheadline}
            </p>

            <p className="text-xl md:text-2xl font-semibold text-gray-900 mb-8">
              {hero.question}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                size="lg"
                className="bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 transition-all duration-300 h-14 px-8 text-base group"
              >
                <Link href="#services">
                  Explore Our Services
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-14 px-8 text-base border-2"
              >
                <Link href="#contact">Schedule a Call</Link>
              </Button>
            </div>

            {/* Trust Logos Placeholder */}
            <div className="mt-16 pt-8 border-t border-gray-200">
              <p className="text-sm text-gray-500 mb-6">
                Trusted by innovative companies worldwide
              </p>
              <div className="flex items-center justify-center flex-wrap gap-8 opacity-50">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div
                    key={i}
                    className="h-10 w-28 bg-gray-300 rounded animate-pulse"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <SectionWrapper id="services" variant="gray">
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <AnimatedHeading className="text-gray-900 mb-4">
            Our Services
          </AnimatedHeading>
          <AnimatedText className="text-lg">
            Whether you need better insights, scalable platforms, or stronger
            marketing, we help you solve complex challenges and drive growth.
          </AnimatedText>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <Link
              key={index}
              href={`/${service.title.toLowerCase().replace(/\s+/g, "-").replace("&", "and")}`}
            >
              <ServiceCard
                index={index}
                title={service.title}
                description={service.description}
                icon={getIcon(service.icon)}
              />
            </Link>
          ))}
        </div>
      </SectionWrapper>

      {/* Case Studies Section */}
      <SectionWrapper>
        <div className="text-center max-w-3xl mx-auto mb-12">
          <AnimatedHeading className="text-gray-900 mb-4">
            {caseStudies.headline}
          </AnimatedHeading>
          <AnimatedText className="text-lg">{caseStudies.description}</AnimatedText>
        </div>

        <AnimatedDiv className="grid md:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="p-6 bg-gradient-to-br from-violet-50 to-indigo-50 rounded-2xl border border-gray-100"
            >
              <div className="h-40 bg-gray-200 rounded-xl mb-4 animate-pulse" />
              <h3 className="font-semibold text-gray-900 mb-2">
                Case Study {i}
              </h3>
              <p className="text-sm text-gray-600">
                Coming soon: Real-world success stories and measurable results.
              </p>
            </div>
          ))}
        </AnimatedDiv>
      </SectionWrapper>

      {/* Trust Section */}
      <SectionWrapper variant="gray">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <AnimatedHeading className="text-gray-900 mb-4">
            {trustSection.headline}
          </AnimatedHeading>
          <AnimatedText className="text-lg">
            {trustSection.description}
          </AnimatedText>
        </div>

        <AnimatedDiv className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {dataAnalyticsContent.trustPoints.slice(0, 6).map((point, index) => (
            <div
              key={index}
              className="flex items-start space-x-3 p-4 bg-white rounded-xl shadow-sm"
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
              <p className="text-gray-700 text-sm">{point.text}</p>
            </div>
          ))}
        </AnimatedDiv>
      </SectionWrapper>

      {/* Contact CTA Section */}
      <section className="relative py-20 md:py-28 overflow-hidden" id="contact">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-indigo-600" />
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            {contactCta.headline}
          </h2>
          <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
            {contactCta.subheadline}
          </p>
          <Button
            asChild
            size="lg"
            className="bg-white text-violet-600 hover:bg-gray-100 shadow-xl h-14 px-8 text-base font-semibold group"
          >
            <Link href="mailto:info@insightogram.com">
              {contactCta.cta}
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
