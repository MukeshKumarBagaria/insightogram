import { ServicePageContent } from "@/types/content";

export const performanceMarketingContent: ServicePageContent = {
    slug: "performance-marketing",
    meta: {
        title: "Performance Marketing Services | Insightogram",
        description:
            "Data-backed performance marketing strategies that maximize ROI and scale growth for US businesses.",
    },
    hero: {
        headline: "Drive Qualified Leads and Revenue with Data-Backed Performance Marketing",
        subheadline:
            "From Meta Ads to Google and LinkedIn campaigns, we create performance-driven marketing strategies that maximize ROI and scale growth for US businesses.",
        primaryCta: "Get a Free Marketing Strategy Session",
        trustSignal: "Trusted by US startups, scale-ups, and enterprise teams",
    },
    form: {
        fields: [
            { name: "name", label: "Name", type: "text", required: true },
            { name: "email", label: "Work Email", type: "email", required: true },
            { name: "company", label: "Company", type: "text", required: true },
            { name: "role", label: "Role", type: "text", required: true },
            {
                name: "challenge",
                label: "Primary Marketing Challenge",
                type: "select",
                options: ["Meta Ads", "Google Ads", "LinkedIn Ads", "Lead Generation", "ROI Optimization", "Scaling Campaigns"],
                required: true,
            },
            { name: "whatsapp", label: "WhatsApp Number (Optional)", type: "text", required: false },
        ],
        submitText: "Request Free Consultation",
        microcopy: "We respect your privacy. No spam.",
    },
    problem: {
        headline: "Why Most Companies Struggle to Generate Predictable Growth Online",
        painPoints: [
            { text: "Campaigns spend budget but deliver low-quality leads or sales" },
            { text: "Poor targeting and ad fatigue reduce conversions" },
            { text: "Multi-platform campaigns are hard to manage and optimize" },
            { text: "Lack of real-time tracking and actionable insights" },
            { text: "Manual reporting and attribution make ROI unclear" },
            { text: "Scaling campaigns without losing efficiency is challenging" },
        ],
        bridgeStatement: "Insightogram builds data-driven campaigns that deliver measurable results and predictable growth.",
    },
    services: {
        headline: "End-to-End Performance Marketing Solutions",
        items: [
            {
                title: "Meta Ads (Facebook & Instagram)",
                description: "Run high-converting campaigns that reach the right audience and maximize engagement.",
                features: [
                    "Ad platforms: Facebook, Instagram, Messenger",
                    "Targeting: Custom audiences, lookalikes, retargeting",
                    "Formats: Carousel, video, dynamic product ads",
                    "Conversion optimization and A/B testing",
                ],
                icon: "Facebook",
            },
            {
                title: "Google Ads",
                description: "Capture high-intent users and drive leads with search, display, and YouTube campaigns.",
                features: [
                    "Campaign types: Search, Display, Shopping, YouTube",
                    "Keyword research & bidding strategies",
                    "Conversion tracking & analytics setup",
                    "ROI-focused campaign optimization",
                ],
                icon: "Search",
            },
            {
                title: "LinkedIn Ads",
                description: "Reach decision-makers and B2B buyers with precision targeting on LinkedIn.",
                features: [
                    "Sponsored content, InMail, and text ads",
                    "Account-based marketing (ABM) strategies",
                    "Lead generation forms integrated with CRM",
                    "Audience segmentation by industry, company size, and role",
                ],
                icon: "Linkedin",
            },
            {
                title: "Strategy, Tracking & Optimization",
                description: "Ensure every dollar spent drives measurable ROI and scale.",
                features: [
                    "Full-funnel performance audits",
                    "Conversion tracking & multi-touch attribution",
                    "A/B testing and iterative optimization",
                    "Scalable campaigns with data-driven insights",
                ],
                icon: "Target",
            },
        ],
        cta: "Talk to a Performance Marketing Expert",
    },
    capabilities: {
        headline: "How We Deliver Measurable Growth",
        items: [
            { title: "Cross-Platform Campaign Management", description: "Meta, Google, LinkedIn" },
            { title: "Targeted Audience & Funnel Strategies", description: "Drive qualified leads at scale" },
            { title: "Conversion Rate Optimization (CRO)", description: "Landing page & creative optimization" },
            { title: "Analytics & Reporting", description: "Real-time dashboards and ROI tracking" },
            { title: "Budget & Bid Management", description: "Maximize efficiency and minimize wasted spend" },
            { title: "Scaling & Continuous Optimization", description: "Test, refine, and expand campaigns for growth" },
        ],
        cta: "Talk to a Performance Marketing Expert",
    },
    trustPoints: [
        { text: "5+ Years of Paid Media Expertise — running campaigns for US startups to enterprises" },
        { text: "50+ Campaigns Successfully Scaled — measurable growth in leads, revenue, and conversions" },
        { text: "Data-Driven, ROI-Focused Approach — every campaign tied to business outcomes" },
        { text: "Custom Strategies, Not Cookie-Cutter Ads — tailored for your industry, audience, and goals" },
        { text: "Full-Funnel Expertise — creative, targeting, landing pages, tracking & reporting" },
        { text: "Fast Execution & US-Standard Communication — campaigns launched quickly with clear updates" },
    ],
    caseStudies: {
        headline: "Case Studies & Client Wins",
        description:
            "Examples with metrics: CPC reduction, CTR improvements, cost per lead, ROAS. Results like 3x ROI on ad spend, 50% decrease in CPL, doubled lead volume.",
    },
    process: {
        headline: "A Simple, Proven Process to Scale Paid Media",
        steps: [
            { number: 1, title: "Discovery & Goal Setting", description: "Align campaigns with business objectives" },
            { number: 2, title: "Audience Research & Creative Strategy", description: "Define targeting, messaging, and ad formats" },
            { number: 3, title: "Campaign Build & Launch", description: "Deploy ads across Meta, Google, and LinkedIn" },
            { number: 4, title: "Analytics & Tracking Setup", description: "Real-time dashboards for performance visibility" },
            { number: 5, title: "Ongoing Optimization", description: "A/B testing, bid adjustments, creative refreshes" },
            { number: 6, title: "Scaling & Reporting", description: "Grow campaigns while maintaining efficiency" },
        ],
    },
    primaryCta: {
        headline: "Scale Your Business with Paid Media That Works",
        valueBullets: [
            "Meta, Google, and LinkedIn campaigns built for US audiences",
            "Data-driven targeting and optimization for maximum ROI",
            "Full-funnel strategy from creative to tracking",
            "Free consultation with a custom paid media roadmap",
        ],
        primaryCta: "Book a Free Marketing Strategy Session",
        microcopy: "30-minute session · No prep required · 100% confidential",
    },
    faq: [
        { question: "Do you manage campaigns for small businesses?", answer: "Yes. We work with startups, SMEs, and enterprises looking for predictable growth." },
        { question: "Which platforms do you specialize in?", answer: "Meta Ads (Facebook & Instagram), Google Ads (Search, Display, YouTube), LinkedIn Ads (B2B)." },
        { question: "Can you improve underperforming campaigns?", answer: "Yes. We audit, optimize, and scale campaigns to achieve measurable ROI." },
        { question: "How do you track results?", answer: "Full tracking setup including conversion pixels, UTM tagging, and dashboards for ROI visibility." },
        { question: "Do you offer ongoing campaign management?", answer: "Yes. Continuous optimization, scaling, and reporting included." },
        { question: "Is my ad spend safe?", answer: "Yes. We manage budgets carefully to maximize efficiency and minimize wasted spend." },
    ],
    finalCta: {
        headline: "Ready to Scale Your Business with Data-Driven Paid Media?",
        cta: "Get Your Free Marketing Strategy Session",
    },
};
