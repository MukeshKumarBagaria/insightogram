import { ServicePageContent } from "@/types/content";

export const mobileAppsContent: ServicePageContent = {
    slug: "mobile-apps",
    meta: {
        title: "Mobile App Development Services | Insightogram",
        description:
            "From native apps to cross-platform solutions, we create mobile experiences that delight users, drive downloads, and maximize ROI.",
    },
    hero: {
        headline: "Build Mobile Apps That Engage, Retain, and Convert Users",
        subheadline:
            "From native apps to cross-platform solutions, we create mobile experiences that delight users, drive downloads, and maximize ROI.",
        primaryCta: "Get a Free Mobile App Strategy Session",
        trustSignal: "Trusted by US-based startups, scale-ups, and enterprise teams",
    },
    form: {
        fields: [
            { name: "name", label: "Name", type: "text", required: true },
            { name: "email", label: "Work Email", type: "email", required: true },
            { name: "company", label: "Company", type: "text", required: true },
            { name: "role", label: "Role", type: "text", required: true },
            {
                name: "challenge",
                label: "Primary Mobile Challenge",
                type: "select",
                options: ["Android App", "iOS App", "Cross-Platform", "App Redesign", "App Performance", "App Maintenance"],
                required: true,
            },
            { name: "whatsapp", label: "WhatsApp Number (Optional)", type: "text", required: false },
        ],
        submitText: "Request Free Consultation",
        microcopy: "Your data stays secure. No spam.",
    },
    problem: {
        headline: "Why Most Companies Struggle to Launch High-Performing Mobile Apps",
        painPoints: [
            { text: "Apps fail to deliver smooth, bug-free user experiences" },
            { text: "Fragmented development leads to inconsistent performance across devices" },
            { text: "Slow time-to-market reduces competitive advantage" },
            { text: "Poor integration with backend systems, analytics, or third-party tools" },
            { text: "Limited scalability and maintainability increase long-term costs" },
            { text: "Lack of insights and user analytics leads to missed engagement opportunities" },
        ],
        bridgeStatement: "Insightogram builds mobile apps that are fast, secure, and designed to retain users.",
    },
    services: {
        headline: "End-to-End Mobile App Development Solutions",
        items: [
            {
                title: "Android App Development",
                description: "Create fast, scalable, and feature-rich native Android apps for phones, tablets, and wearables.",
                features: [
                    "Languages & Frameworks: Kotlin, Java, Jetpack Compose",
                    "Seamless Google Play deployment",
                    "Backend integration and API support",
                    "Performance optimization and user-centric UX",
                ],
                icon: "Smartphone",
            },
            {
                title: "iOS App Development",
                description: "Deliver polished, high-performance apps for iPhone, iPad, and Apple Watch.",
                features: [
                    "Languages & Frameworks: Swift, Objective-C, SwiftUI",
                    "App Store submission and compliance",
                    "iOS-specific features: ARKit, FaceID, Push Notifications",
                    "Smooth, responsive, and intuitive interfaces",
                ],
                icon: "Tablet",
            },
            {
                title: "Hybrid / Cross-Platform App Development",
                description:
                    "Build apps for both iOS and Android with a single codebase, saving time and cost without compromising performance.",
                features: [
                    "Top Technologies: React Native, Flutter, Xamarin",
                    "Shared UI/UX components for consistency across devices",
                    "Integration with native device features",
                    "Faster time-to-market and easier maintenance",
                ],
                icon: "Layers",
            },
            {
                title: "App Performance Optimization & Maintenance",
                description: "Ensure apps run smoothly and securely over time, improving retention and engagement.",
                features: [
                    "Regular updates and bug fixes",
                    "Performance monitoring and optimization",
                    "Security, encryption, and compliance checks",
                    "Scalable architecture for future features",
                ],
                icon: "Gauge",
            },
            {
                title: "App Analytics & Insights",
                description: "Understand user behavior, improve engagement, and increase ROI.",
                features: [
                    "Integration with Firebase, Mixpanel, or Amplitude",
                    "Custom KPIs tracking and dashboards",
                    "A/B testing for app features and flows",
                    "User engagement and retention insights",
                ],
                icon: "BarChart2",
            },
            {
                title: "App Modernization & Redesign",
                description: "Revamp legacy apps or outdated designs to meet modern standards and improve performance.",
                features: [
                    "UX/UI redesign with conversion-focused design",
                    "Platform migration and modernization",
                    "Feature enhancements for engagement and retention",
                    "Integration with current analytics and backend systems",
                ],
                icon: "RefreshCw",
            },
        ],
        cta: "Talk to a Mobile App Expert",
    },
    capabilities: {
        headline: "How We Transform Ideas Into High-Impact Mobile Apps",
        items: [
            { title: "Native Android & iOS Development", description: "Fast, responsive, and feature-rich" },
            { title: "Hybrid / Cross-Platform Development", description: "Cost-efficient and consistent UX" },
            { title: "App Performance & Optimization", description: "Speed, reliability, and scalability" },
            { title: "Analytics & Insights Integration", description: "Data-driven decision-making" },
            { title: "Maintenance & Security", description: "Continuous support and risk mitigation" },
            { title: "App Modernization & Redesign", description: "Modern UX, updated features, and improved retention" },
        ],
        cta: "Talk to a Mobile App Expert",
    },
    trustPoints: [
        { text: "5+ Years of Mobile App Experience — delivering apps across industries" },
        { text: "20+ Apps Built & Deployed — measurable growth and user engagement" },
        { text: "Business-First Approach — ROI, performance, and user experience prioritized" },
        { text: "Custom Solutions, Not Templates — apps tailored for your brand, audience, and goals" },
        { text: "Full Lifecycle Expertise — design, development, analytics, and support under one roof" },
        { text: "Fast Execution & US-Standard Communication — timely delivery with clear updates" },
    ],
    caseStudies: {
        headline: "Case Studies & Client Success",
        description:
            "Showcasing real-world apps: downloads, engagement, revenue lift. Metrics like 50% faster load times, 30% higher retention, increased in-app purchases.",
    },
    process: {
        headline: "A Simple, Proven Process for High-Performing Apps",
        steps: [
            { number: 1, title: "Discovery & Strategy", description: "Align app goals with business outcomes" },
            { number: 2, title: "UX/UI Design & Prototyping", description: "Engaging, intuitive, mobile-first design" },
            { number: 3, title: "Native / Hybrid Development", description: "Build apps using top US-standard technologies" },
            { number: 4, title: "Testing & Quality Assurance", description: "Cross-device and platform testing for bug-free performance" },
            { number: 5, title: "Launch & App Store Deployment", description: "Seamless deployment to Google Play and Apple App Store" },
            { number: 6, title: "Maintenance, Analytics & Support", description: "Continuous improvement and user insights" },
        ],
    },
    primaryCta: {
        headline: "Launch a Mobile App That Delights Users & Drives Growth",
        valueBullets: [
            "Native, hybrid, and cross-platform apps built for US audiences",
            "Fast, reliable, and secure with modern UX",
            "Analytics-driven features to boost retention and engagement",
            "Free consultation with a roadmap for app success",
        ],
        primaryCta: "Book a Free Mobile App Strategy Session",
        microcopy: "30-minute session · No prep required · 100% confidential",
    },
    faq: [
        { question: "Do you build apps for small businesses or startups?", answer: "Yes. We work with startups, SMEs, and enterprises where app performance drives business." },
        { question: "Do you develop for Android, iOS, or both?", answer: "Both — we also offer hybrid solutions for cross-platform efficiency." },
        { question: "Which technologies do you use?", answer: "Android: Kotlin, Java | iOS: Swift, Objective-C | Hybrid: React Native, Flutter, Xamarin" },
        { question: "How long does app development take?", answer: "Most apps deliver MVP functionality in 6–12 weeks, depending on scope." },
        { question: "Do you provide ongoing support?", answer: "Yes. Maintenance, updates, and performance monitoring are included as needed." },
        { question: "Is my app secure?", answer: "Yes. Security, encryption, and compliance are built into every stage of development." },
    ],
    finalCta: {
        headline: "Ready to Launch a Mobile App That Converts and Engages Users?",
        cta: "Get Your Free Mobile App Strategy Session",
    },
};
