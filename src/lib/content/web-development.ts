import { ServicePageContent } from "@/types/content";

export const webDevelopmentContent: ServicePageContent = {
    slug: "web-development",
    meta: {
        title: "Web Development Services | Insightogram",
        description:
            "From responsive design to custom web applications, we create web experiences that engage, retain, and drive measurable growth.",
    },
    hero: {
        headline: "Build High-Performance Websites That Convert Visitors into Customers",
        subheadline:
            "From responsive design to custom web applications, we create web experiences that engage, retain, and drive measurable growth.",
        primaryCta: "Get a Free Web Strategy Consultation",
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
                label: "Primary Web Challenge",
                type: "select",
                options: [
                    "Website Redesign",
                    "Custom Web App",
                    "E-commerce",
                    "Mobile Optimization",
                    "Performance & SEO",
                    "Other",
                ],
                required: true,
            },
            { name: "whatsapp", label: "WhatsApp Number (Optional)", type: "text", required: false },
        ],
        submitText: "Request Free Consultation",
        microcopy: "Your information is safe with us. No spam, guaranteed.",
    },
    problem: {
        headline: "Why Most Companies Struggle to Get a Website That Performs",
        painPoints: [
            { text: "Websites look good but fail to convert visitors into customers" },
            { text: "Slow page load times and poor mobile performance frustrate users" },
            { text: "Outdated or rigid platforms make updates slow and costly" },
            { text: "Lack of analytics-driven optimization means missed growth opportunities" },
            { text: "Security and compliance risks can harm business reputation" },
            { text: "Fragmented user experience across devices and platforms" },
        ],
        bridgeStatement: "Insightogram builds websites that are fast, secure, and designed to convert.",
    },
    services: {
        headline: "End-to-End Web Development Solutions",
        items: [
            {
                title: "Custom Website Design & Development",
                description: "Create responsive, user-centered websites that reflect your brand and drive engagement.",
                features: ["Mobile-first, fully responsive design", "Conversion-focused UX/UI", "SEO-ready architecture"],
                icon: "Palette",
            },
            {
                title: "E-commerce & Online Stores",
                description: "Build scalable, secure online stores optimized for sales and customer retention.",
                features: [
                    "Shopify, WooCommerce, and custom platforms",
                    "Payment gateway and checkout optimization",
                    "Inventory and order management integration",
                ],
                icon: "ShoppingCart",
            },
            {
                title: "Web Application Development",
                description: "Develop interactive web apps that streamline workflows and improve customer experiences.",
                features: [
                    "SaaS and enterprise web apps",
                    "REST APIs and integrations with third-party tools",
                    "Scalable, secure, and maintainable code",
                ],
                icon: "Code2",
            },
            {
                title: "Performance Optimization & SEO",
                description:
                    "Increase site speed, search visibility, and conversion rates with technical and on-page improvements.",
                features: [
                    "Page speed, mobile, and Core Web Vitals optimization",
                    "SEO-friendly development and structured data",
                    "Analytics setup and conversion tracking",
                ],
                icon: "Zap",
            },
            {
                title: "Content Management & Self-Service Platforms",
                description: "Empower your team to manage website content efficiently without coding.",
                features: [
                    "CMS setup (WordPress, Webflow, custom CMS)",
                    "Role-based access control and workflow",
                    "Easy-to-use dashboards for updates",
                ],
                icon: "FileText",
            },
            {
                title: "Security, Maintenance & Support",
                description: "Ensure your website stays secure, fast, and up-to-date for long-term success.",
                features: [
                    "Ongoing maintenance and monitoring",
                    "SSL, backups, and vulnerability protection",
                    "Performance and uptime monitoring",
                ],
                icon: "Shield",
            },
        ],
        cta: "Talk to a Web Expert",
    },
    capabilities: {
        headline: "How We Transform Ideas Into High-Performing Websites",
        items: [
            { title: "Custom Development & Design", description: "Responsive, branded, and conversion-optimized" },
            { title: "Web Apps & Integrations", description: "Seamless API & third-party tool connections" },
            { title: "E-commerce Solutions", description: "Scalable, secure, and sales-focused" },
            { title: "Performance & SEO Optimization", description: "Faster, visible, and trackable websites" },
            { title: "Content & CMS Solutions", description: "Easy to update, role-based access" },
            { title: "Security & Maintenance", description: "Continuous monitoring and updates" },
        ],
        cta: "Talk to a Web Expert",
    },
    trustPoints: [
        { text: "5+ Years of Hands-On Experience — delivering web solutions across industries" },
        { text: "50+ Websites & Web Apps Built — measurable impact on leads, engagement, and revenue" },
        { text: "Business-First Approach — focus on ROI, performance, and usability, not just aesthetics" },
        { text: "Custom Solutions, Not Templates — tailored for your brand, audience, and workflow" },
        { text: "End-to-End Expertise — design, development, marketing, and analytics in one team" },
        { text: "Fast Execution & Clear Communication — on-time delivery with US-standard professionalism" },
    ],
    caseStudies: {
        headline: "Case Studies & Client Success",
        description:
            "Real-world examples with metrics like increased conversion rates, faster page load times, improved SEO traffic, and higher sales.",
    },
    process: {
        headline: "A Simple, Proven Process for High-Performing Websites",
        steps: [
            { number: 1, title: "Discovery & Strategy", description: "Align web goals with business objectives" },
            { number: 2, title: "UX/UI Design & Prototyping", description: "Design engaging, mobile-first experiences" },
            { number: 3, title: "Development & Integration", description: "Build websites and web apps using modern frameworks" },
            { number: 4, title: "Performance Optimization", description: "Fast loading, SEO-ready, and secure" },
            { number: 5, title: "Testing & Launch", description: "QA across devices and browsers" },
            { number: 6, title: "Ongoing Maintenance & Support", description: "Continuous improvements" },
        ],
    },
    primaryCta: {
        headline: "Launch a Website That Drives Growth – Fast",
        valueBullets: [
            "Modern, responsive, and conversion-optimized websites",
            "Scalable web apps that improve workflows and customer experience",
            "Security, performance, and SEO handled by experts",
            "Free consultation with a custom web roadmap",
        ],
        primaryCta: "Book a Free Web Strategy Session",
        microcopy: "30-minute session · No prep required · 100% confidential",
    },
    faq: [
        { question: "Do you build websites for small businesses?", answer: "Yes. We work with startups, SMEs, and enterprises — anywhere business growth matters." },
        { question: "Do you work with my existing CMS or platform?", answer: "Absolutely. We integrate or migrate as needed for your goals." },
        { question: "Do you optimize for mobile?", answer: "Yes. All our websites are fully responsive and mobile-first." },
        { question: "How long does development take?", answer: "Timelines vary by scope, but most sites and apps deliver value within weeks." },
        { question: "Do you offer ongoing support?", answer: "Yes. We provide maintenance, updates, and optimization services." },
        { question: "Is my website secure?", answer: "Yes. Security, compliance, and performance are top priorities for US clients." },
    ],
    finalCta: {
        headline: "Ready to Launch a Website That Actually Grows Your Business?",
        cta: "Get Your Free Web Strategy Consultation",
    },
};
