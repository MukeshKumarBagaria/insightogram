"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Sparkles, Play, ChevronDown } from "lucide-react";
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
import { BrandMarquee } from "@/components/animations/brand-marquee";
import {
  FloatingOrb,
  GradientText,
  MagneticButton,
  AnimatedCounter,
  StaggerChildren,
  staggerItemVariants,
} from "@/components/animations/hero-animations";
import { useRef } from "react";

// Helper to get icon component by name
function getIcon(iconName?: string) {
  if (!iconName) return <LucideIcons.Sparkles className="w-6 h-6" />;
  const icons = LucideIcons as unknown as Record<string, React.ComponentType<{ className?: string }>>;
  const Icon = icons[iconName];
  return Icon ? <Icon className="w-6 h-6" /> : <LucideIcons.Sparkles className="w-6 h-6" />;
}

// Animated stats data
const stats = [
  { value: 50, suffix: "+", label: "Projects Delivered" },
  { value: 95, suffix: "%", label: "Client Satisfaction" },
  { value: 5, suffix: "M+", label: "Data Points Processed" },
  { value: 24, suffix: "/7", label: "Support Available" },
];

export default function HomePage() {
  const { hero, services, caseStudies, trustSection, contactCta } = homeContent;
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
        {/* Animated gradient background */}
        <motion.div
          className="absolute inset-0"
          animate={{
            background: [
              "linear-gradient(135deg, #f5f3ff 0%, #ffffff 50%, #eef2ff 100%)",
              "linear-gradient(135deg, #eef2ff 0%, #ffffff 50%, #f5f3ff 100%)",
              "linear-gradient(135deg, #f5f3ff 0%, #ffffff 50%, #eef2ff 100%)",
            ],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        />

        {/* Floating orbs */}
        <FloatingOrb
          className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-br from-violet-300/40 to-indigo-300/40 rounded-full blur-3xl"
          delay={0}
        />
        <FloatingOrb
          className="absolute top-1/3 -left-32 w-80 h-80 bg-gradient-to-br from-indigo-300/30 to-purple-300/30 rounded-full blur-3xl"
          delay={2}
        />
        <FloatingOrb
          className="absolute bottom-20 right-1/3 w-64 h-64 bg-gradient-to-br from-purple-300/30 to-violet-300/30 rounded-full blur-3xl"
          delay={4}
        />
        <FloatingOrb
          className="absolute top-1/2 right-20 w-48 h-48 bg-gradient-to-br from-pink-300/20 to-violet-300/20 rounded-full blur-2xl"
          delay={1}
        />

        {/* Grid pattern overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.4'%3E%3Cpath d='m36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />

        <motion.div
          style={{ opacity, scale }}
          className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 lg:py-32"
        >
          <div className="text-center max-w-5xl mx-auto">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 mb-8 text-sm font-medium text-violet-700 bg-violet-100/80 backdrop-blur-sm rounded-full border border-violet-200/50 shadow-sm">
                <Sparkles className="w-4 h-4" />
                Data Analytics · Development · Marketing
              </span>
            </motion.div>

            {/* Main headline with animated text */}
            <motion.h1
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight text-gray-900 mb-8"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <span className="block">Turning Data Into</span>
              <GradientText>Revenue</GradientText>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              className="text-lg md:text-xl lg:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              {hero.subheadline}
            </motion.p>

            {/* Question */}
            <motion.p
              className="text-xl md:text-2xl lg:text-3xl font-semibold text-gray-900 mb-10"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              {hero.question}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <MagneticButton>
                <Button
                  asChild
                  size="lg"
                  className="bg-gradient-to-r from-violet-600 via-indigo-600 to-purple-600 hover:from-violet-700 hover:via-indigo-700 hover:to-purple-700 text-white shadow-xl shadow-violet-500/30 hover:shadow-violet-500/50 transition-all duration-500 h-14 md:h-16 px-8 md:px-10 text-base md:text-lg font-semibold group rounded-full"
                >
                  <Link href="#services">
                    Explore Our Services
                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
                  </Link>
                </Button>
              </MagneticButton>
              <MagneticButton>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="h-14 md:h-16 px-8 md:px-10 text-base md:text-lg font-semibold border-2 border-gray-300 hover:border-violet-500 hover:bg-violet-50 hover:text-violet-700 transition-all duration-300 group rounded-full"
                >
                  <Link href="#contact" className="flex items-center gap-2">
                    <Play className="w-5 h-5 group-hover:scale-110 transition-transform" />
                    Watch Demo
                  </Link>
                </Button>
              </MagneticButton>
            </motion.div>

            {/* Brand logos section */}
            <motion.div
              className="pt-8 border-t border-gray-200/50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1 }}
            >
              <p className="text-sm text-gray-500 mb-6 font-medium uppercase tracking-wider">
                Trusted by innovative companies worldwide
              </p>
              <BrandMarquee />
            </motion.div>
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center gap-2 text-gray-400"
          >
            <span className="text-xs font-medium uppercase tracking-wider">Scroll</span>
            <ChevronDown className="w-5 h-5" />
          </motion.div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="relative py-16 md:py-24 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 overflow-hidden">
        {/* Animated gradient overlay */}
        <motion.div
          className="absolute inset-0 opacity-30"
          animate={{
            backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          style={{
            backgroundSize: "200% 200%",
            backgroundImage: "linear-gradient(90deg, transparent 0%, rgba(139, 92, 246, 0.3) 50%, transparent 100%)",
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <StaggerChildren className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                variants={staggerItemVariants}
                className="text-center group"
              >
                <motion.div
                  className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-2"
                  whileHover={{ scale: 1.05 }}
                >
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} duration={2} />
                </motion.div>
                <p className="text-gray-400 text-sm md:text-base font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </StaggerChildren>
        </div>
      </section>

      {/* Services Section */}
      <SectionWrapper id="services" variant="gradient">
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-20">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 mb-4 text-sm font-medium text-violet-700 bg-violet-100 rounded-full"
          >
            What We Do
          </motion.span>
          <AnimatedHeading className="text-gray-900 mb-6">
            Our Services
          </AnimatedHeading>
          <AnimatedText className="text-lg md:text-xl">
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
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-20">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 mb-4 text-sm font-medium text-indigo-700 bg-indigo-100 rounded-full"
          >
            Success Stories
          </motion.span>
          <AnimatedHeading className="text-gray-900 mb-6">
            {caseStudies.headline}
          </AnimatedHeading>
          <AnimatedText className="text-lg md:text-xl">{caseStudies.description}</AnimatedText>
        </div>

        <StaggerChildren className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {[
            { title: "E-commerce Analytics", metric: "340%", label: "ROI Increase" },
            { title: "SaaS Dashboard", metric: "2.5x", label: "User Engagement" },
            { title: "Mobile App Launch", metric: "50K+", label: "Downloads" },
          ].map((item, i) => (
            <motion.div
              key={i}
              variants={staggerItemVariants}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group p-6 md:p-8 bg-gradient-to-br from-violet-50 to-indigo-50 rounded-3xl border border-gray-100 hover:shadow-xl hover:shadow-violet-500/10 transition-all duration-500 cursor-pointer"
            >
              <div className="h-48 md:h-56 bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl mb-6 overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-br from-violet-500/20 to-indigo-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    className="text-6xl md:text-7xl font-bold bg-gradient-to-br from-violet-600 to-indigo-600 bg-clip-text text-transparent"
                    initial={{ scale: 0.8, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                  >
                    {item.metric}
                  </motion.div>
                </div>
              </div>
              <h3 className="font-bold text-xl text-gray-900 mb-2 group-hover:text-violet-700 transition-colors">
                {item.title}
              </h3>
              <p className="text-gray-500 text-sm">{item.label}</p>
            </motion.div>
          ))}
        </StaggerChildren>
      </SectionWrapper>

      {/* Trust Section */}
      <SectionWrapper variant="gray">
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 mb-4 text-sm font-medium text-emerald-700 bg-emerald-100 rounded-full"
          >
            Why Choose Us
          </motion.span>
          <AnimatedHeading className="text-gray-900 mb-6">
            {trustSection.headline}
          </AnimatedHeading>
          <AnimatedText className="text-lg md:text-xl">
            {trustSection.description}
          </AnimatedText>
        </div>

        <StaggerChildren className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 max-w-5xl mx-auto">
          {dataAnalyticsContent.trustPoints.slice(0, 6).map((point, index) => (
            <motion.div
              key={index}
              variants={staggerItemVariants}
              whileHover={{ scale: 1.02, x: 5 }}
              className="flex items-start space-x-4 p-4 md:p-6 bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 group"
            >
              <motion.div
                className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                <svg
                  className="w-5 h-5 text-white"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              </motion.div>
              <p className="text-gray-700 text-sm md:text-base leading-relaxed group-hover:text-gray-900 transition-colors">{point.text}</p>
            </motion.div>
          ))}
        </StaggerChildren>
      </SectionWrapper>

      {/* Contact CTA Section */}
      <section className="relative py-24 md:py-32 lg:py-40 overflow-hidden" id="contact">
        {/* Animated gradient background */}
        <motion.div
          className="absolute inset-0"
          animate={{
            background: [
              "linear-gradient(135deg, #7c3aed 0%, #4f46e5 50%, #6366f1 100%)",
              "linear-gradient(135deg, #6366f1 0%, #7c3aed 50%, #4f46e5 100%)",
              "linear-gradient(135deg, #4f46e5 0%, #6366f1 50%, #7c3aed 100%)",
              "linear-gradient(135deg, #7c3aed 0%, #4f46e5 50%, #6366f1 100%)",
            ],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        />

        {/* Animated orbs */}
        <FloatingOrb
          className="absolute top-0 left-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl"
          delay={0}
        />
        <FloatingOrb
          className="absolute bottom-0 right-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl"
          delay={2}
        />
        <FloatingOrb
          className="absolute top-1/2 left-3/4 w-64 h-64 bg-white/5 rounded-full blur-3xl"
          delay={4}
        />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h2
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {contactCta.headline}
          </motion.h2>
          <motion.p
            className="text-lg md:text-xl text-white/80 mb-10 max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {contactCta.subheadline}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <MagneticButton>
              <Button
                asChild
                size="lg"
                className="bg-white text-violet-600 hover:bg-gray-100 hover:text-violet-700 shadow-2xl h-16 px-10 text-lg font-semibold group rounded-full transition-all duration-300 hover:scale-105"
              >
                <Link href="mailto:info@insightogram.com">
                  {contactCta.cta}
                  <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
                </Link>
              </Button>
            </MagneticButton>
          </motion.div>
        </div>
      </section>
    </>
  );
}
