import { ServicePageContent } from "@/types/content";

export const dataAnalyticsContent: ServicePageContent = {
    slug: "data-analytics",
    meta: {
        title: "Data Analytics Services | Insightogram",
        description:
            "Advanced data analytics that help you predict outcomes, optimize performance, and make faster, smarter decisions.",
    },
    hero: {
        headline: "Turn Raw Data into Revenue-Driving Insights",
        subheadline:
            "Advanced data analytics that help you predict outcomes, optimize performance, and make faster, smarter decisions.",
        primaryCta: "Get a Free Data Strategy Session",
        trustSignal: "Trusted by fast-growing startups and enterprise teams",
    },
    form: {
        fields: [
            { name: "name", label: "Name", type: "text", required: true },
            { name: "email", label: "Work Email", type: "email", required: true },
            { name: "company", label: "Company", type: "text", required: true },
            { name: "role", label: "Role", type: "text", required: true },
            {
                name: "challenge",
                label: "Primary Data Challenge",
                type: "select",
                options: [
                    "Data Integration & Architecture",
                    "Business Intelligence & Dashboards",
                    "Predictive Analytics",
                    "Reporting Automation",
                    "Data Strategy Consulting",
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
        headline: "Why Most Companies Struggle to Get Value from Their Data",
        painPoints: [
            { text: "Data is fragmented across multiple tools and platforms, preventing a single source of truth" },
            { text: "Reports show historical numbers but fail to deliver predictive or actionable insights" },
            { text: "Decision-making is slow because insights are unclear, delayed, or incomplete" },
            { text: "Teams rely on assumptions and gut instinct instead of data-backed evidence" },
            { text: "Analytics teams are overloaded with manual data preparation and reporting" },
            { text: "Lack of data visibility leads to missed growth and optimization opportunities" },
        ],
        bridgeStatement: "Insightogram helps you move from data chaos to clarity—fast.",
    },
    services: {
        headline: "Our Data Analytics Services",
        items: [
            {
                title: "Data Architecture & Integration",
                description:
                    "Design and implement scalable data architectures that unify data from multiple sources into a single, reliable foundation for analytics.",
                features: [
                    "Data warehouse & data lake setup",
                    "Tool, platform, and API integrations",
                    "Scalable, future-ready data pipelines",
                ],
                icon: "Database",
            },
            {
                title: "Business Intelligence Dashboards",
                description:
                    "Build interactive, role-based dashboards that deliver real-time visibility into KPIs and performance.",
                features: [
                    "Executive, leadership & team dashboards",
                    "Real-time and near–real-time performance tracking",
                    "Clear, decision-ready visualizations",
                ],
                icon: "LayoutDashboard",
            },
            {
                title: "Advanced Data Analysis & Insight Discovery",
                description:
                    "Go beyond standard reporting to uncover trends, patterns, and hidden opportunities in your data.",
                features: [
                    "Deep-dive exploratory data analysis",
                    "Custom business metrics and KPIs",
                    "Root-cause analysis and performance diagnostics",
                ],
                icon: "Search",
            },
            {
                title: "Predictive & Prescriptive Analytics",
                description:
                    "Move from understanding what happened to predicting what will happen — and what to do next.",
                features: [
                    "Demand, revenue & churn prediction models",
                    "Scenario modeling and what-if analysis",
                    "Prescriptive insights for decision optimization",
                ],
                icon: "TrendingUp",
            },
            {
                title: "Reporting Automation & Migration",
                description:
                    "Eliminate manual reporting and modernize legacy analytics into scalable, automated systems.",
                features: [
                    "Automated reporting workflows",
                    "Migration from spreadsheets or legacy BI tools",
                    "Faster, error-free reporting cycles",
                ],
                icon: "FileSpreadsheet",
            },
            {
                title: "Self-Service Reporting Platform Creation",
                description:
                    "Empower business teams with self-service analytics while maintaining data governance and security.",
                features: [
                    "User-friendly self-service reporting layers",
                    "Role-based access control and data security",
                    "Faster insights without technical bottlenecks",
                ],
                icon: "Users",
            },
        ],
        cta: "Talk to a Data Expert",
    },
    capabilities: {
        headline: "We Transform Raw Data Into Actionable Insights",
        items: [
            {
                title: "Data Engineering, Cleaning & Integration",
                description: "Consolidate, clean, and structure data from all sources into a reliable single source of truth.",
            },
            {
                title: "Advanced Analytics & Predictive Modeling",
                description:
                    "Apply predictive, prescriptive, and behavioral analytics to forecast outcomes and optimize decisions.",
            },
            {
                title: "Business Intelligence & Insight Generation",
                description:
                    "Transform raw data into clear, goal-aligned insights that explain what's happening, why it's happening, and what to do next.",
            },
            {
                title: "Real-Time Interactive Dashboards & Visualization",
                description:
                    "Deliver role-based, real-time dashboards that simplify complex data and support faster decision-making.",
            },
            {
                title: "Custom Data Analysis & Reporting",
                description: "Uncover hidden trends, patterns, and growth opportunities through tailored analysis and reporting.",
            },
            {
                title: "Insight Activation & Performance Optimization",
                description:
                    "Turn insights into measurable actions across marketing, product, and operations to drive sustained growth.",
            },
        ],
        cta: "Talk to a Data Expert",
    },
    teamUseCases: [
        {
            teamName: "Marketing Teams",
            items: [
                { title: "Attribution Modeling", description: "Understand which channels and campaigns truly drive conversions and revenue" },
                { title: "Funnel Optimization", description: "Identify drop-offs and optimize every stage of the customer journey" },
                { title: "ROI & LTV Tracking", description: "Measure marketing performance with clear visibility into return on investment and customer lifetime value" },
            ],
        },
        {
            teamName: "Product Teams",
            items: [
                { title: "User Behavior Analysis", description: "Track how users interact with your product across key touchpoints" },
                { title: "Feature Adoption Insights", description: "Understand which features drive engagement and long-term value" },
                { title: "Churn Prediction", description: "Identify at-risk users early and take proactive retention actions" },
            ],
        },
        {
            teamName: "Sales & Revenue Teams",
            items: [
                { title: "Pipeline Forecasting", description: "Predict deal closures and revenue outcomes with greater accuracy" },
                { title: "Customer Segmentation", description: "Group customers by behavior, value, and intent to improve targeting" },
                { title: "Revenue Leakage Analysis", description: "Identify lost revenue opportunities across pricing, renewals, and conversions" },
            ],
        },
        {
            teamName: "Finance Teams",
            items: [
                { title: "Revenue & Cost Analytics", description: "Track revenue streams and cost structures with complete transparency" },
                { title: "Budget Forecasting & Variance Analysis", description: "Plan budgets accurately and monitor deviations in real time" },
                { title: "Profitability & Unit Economics Tracking", description: "Understand margins, CAC, and profitability at a granular level" },
            ],
        },
        {
            teamName: "Leadership Teams",
            items: [
                { title: "Executive Dashboards", description: "Unified, real-time visibility into business-critical KPIs" },
                { title: "Growth Forecasting", description: "Model future revenue, demand, and expansion scenarios" },
                { title: "KPI Alignment", description: "Ensure every team tracks metrics aligned to strategic business goals" },
            ],
        },
    ],
    trustPoints: [
        { text: "5+ Years of Hands-On Experience — We've worked across industries, data stacks, and business models" },
        { text: "50+ Projects Successfully Delivered — Proven execution with measurable business impact" },
        { text: "Business-First, Outcome-Driven Analytics — We focus on decisions, performance, and ROI" },
        { text: "Customized Solutions, Not Templates — Every model, pipeline, and dashboard is tailored to your goals" },
        { text: "Integrated Data, Engineering & Marketing Expertise — Insights translate directly into action" },
        { text: "Fast Execution with Clear Communication — Jargon-free insights your teams can immediately act on" },
    ],
    caseStudies: {
        headline: "Proven Success Across Industries",
        description:
            "Real-world case studies showcasing how Insightogram helps organizations turn strategy into execution and execution into measurable business results.",
    },
    process: {
        headline: "Our Simple, Proven Data Analysis Process",
        steps: [
            { number: 1, title: "Understand Your Business Goals", description: "We align analytics with the decisions, KPIs, and outcomes that matter most to your business." },
            { number: 2, title: "Data Audit & Preparation", description: "We collect, clean, and structure data from all sources to ensure accuracy and consistency." },
            { number: 3, title: "Data Integration & Modeling", description: "Disparate data is unified into a reliable, scalable analytical foundation." },
            { number: 4, title: "Advanced Analysis & Insight Generation", description: "We uncover trends, risks, and growth opportunities using advanced analytical techniques." },
            { number: 5, title: "Visualization & Actionable Recommendations", description: "Interactive dashboards and clear insights empower faster, smarter decision-making." },
            { number: 6, title: "Ongoing Optimization & Support", description: "Continuous refinement as your data, tools, and business evolve." },
        ],
    },
    primaryCta: {
        headline: "Unlock Hidden Revenue with a Free Data Analytics Assessment",
        valueBullets: [
            "Identify revenue and performance blind spots in your current analytics stack",
            "Uncover actionable growth opportunities across marketing, product, and sales",
            "Get a custom, ROI-driven analytics roadmap — no obligation",
        ],
        primaryCta: "Book a Free Consultation Call",
        microcopy: "30-minute session · No prep required · 100% confidential",
    },
    faq: [
        { question: "Do you work with small or large businesses?", answer: "We work with startups, SMEs, and enterprises — as long as data-driven decisions matter." },
        { question: "Do you work with our existing data tools?", answer: "Yes. We integrate seamlessly with your current tools and data sources. If needed, we also recommend and implement the best stack for your goals." },
        { question: "Do you use specific tools?", answer: "We're tool-agnostic. We adapt to your existing setup or suggest the most effective technologies based on your business needs." },
        { question: "How long does implementation take?", answer: "Timelines vary by scope, but most projects start delivering actionable insights within a few weeks." },
        { question: "Is this suitable for startups or enterprises?", answer: "Absolutely. Our analytics solutions scale with your business — from early-stage startups to complex enterprise environments." },
        { question: "Do you offer ongoing analytics support?", answer: "Yes. We provide continuous optimization, monitoring, and support to ensure your analytics evolve with your business." },
        { question: "Is my data secure?", answer: "Yes. Data privacy, security, and confidentiality are a top priority in every engagement." },
    ],
    finalCta: {
        headline: "Ready to Turn Data Into a Competitive Advantage?",
        cta: "Get Your Free Data Strategy Session",
    },
};
