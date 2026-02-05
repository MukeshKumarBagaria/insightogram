import { ServicePageContent } from "@/types/content";

export const automationConsultingContent: ServicePageContent = {
    slug: "automation-consulting",
    meta: {
        title: "Automation & Consulting Services | Insightogram",
        description:
            "Streamline workflows, reduce errors, and free your teams to focus on high-value tasks — saving time, resources, and operational costs.",
    },
    hero: {
        headline: "Simplify Operations and Boost Efficiency with Intelligent Automation",
        subheadline:
            "We streamline workflows, reduce errors, and free your teams to focus on high-value tasks — saving time, resources, and operational costs.",
        primaryCta: "Get a Free Automation Consultation",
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
                label: "Primary Automation Challenge",
                type: "select",
                options: [
                    "Workflow Optimization",
                    "Process Automation",
                    "Integration",
                    "Operational Efficiency",
                    "ERP/CRM Automation",
                    "Custom Consulting",
                ],
                required: true,
            },
            { name: "whatsapp", label: "WhatsApp Number (Optional)", type: "text", required: false },
        ],
        submitText: "Request Free Consultation",
        microcopy: "Your data is secure. No spam.",
    },
    problem: {
        headline: "Why Teams Struggle to Operate Efficiently",
        painPoints: [
            { text: "Repetitive manual tasks slow productivity and increase errors" },
            { text: "Disconnected tools and platforms create workflow bottlenecks" },
            { text: "Teams spend time on operational tasks instead of strategic priorities" },
            { text: "Lack of real-time visibility into processes and KPIs" },
            { text: "Scaling operations without automation leads to inefficiency" },
            { text: "Ineffective reporting reduces decision-making speed and accuracy" },
        ],
        bridgeStatement:
            "Insightogram implements automation and consulting solutions that simplify operations and drive measurable efficiency gains.",
    },
    services: {
        headline: "End-to-End Intelligent Automation & Consulting Solutions",
        items: [
            {
                title: "Workflow Automation & Optimization",
                description: "Streamline repetitive tasks, reduce errors, and accelerate business processes.",
                features: [
                    "Automate recurring tasks using industry-standard tools",
                    "Optimize workflows across teams and departments",
                    "Improve collaboration and handoff efficiency",
                ],
                icon: "Workflow",
            },
            {
                title: "Business Process Consulting",
                description: "Analyze, redesign, and implement processes to maximize efficiency.",
                features: [
                    "Process mapping and gap analysis",
                    "Operational performance assessment",
                    "Recommendations for automation and workflow improvements",
                ],
                icon: "ClipboardList",
            },
            {
                title: "ERP & CRM Automation",
                description: "Integrate and automate critical business systems for seamless operations.",
                features: [
                    "Automate lead-to-cash, order-to-fulfillment, and customer workflows",
                    "CRM automation (Salesforce, HubSpot, Zoho, etc.)",
                    "ERP automation for finance, inventory, and HR processes",
                ],
                icon: "Database",
            },
            {
                title: "Custom Automation Solutions",
                description: "Tailor-made automation tools and scripts to solve unique business challenges.",
                features: [
                    "Robotic Process Automation (RPA) for repetitive tasks",
                    "API-based integrations between multiple platforms",
                    "Intelligent bots for data entry, reporting, and alerts",
                ],
                icon: "Bot",
            },
            {
                title: "Reporting & Analytics Automation",
                description: "Transform manual reporting into real-time insights with minimal effort.",
                features: [
                    "Automated dashboards and reporting pipelines",
                    "KPI tracking across multiple platforms",
                    "Integration with BI tools and visualization platforms",
                ],
                icon: "BarChart3",
            },
            {
                title: "Training & Change Management",
                description: "Ensure teams adopt automation effectively and sustain improvements.",
                features: [
                    "Hands-on training for internal teams",
                    "Documentation and SOP creation",
                    "Change management and adoption strategies",
                ],
                icon: "GraduationCap",
            },
        ],
        cta: "Talk to an Automation Expert",
    },
    capabilities: {
        headline: "How We Transform Operations",
        items: [
            { title: "Workflow Automation", description: "Streamline repetitive tasks and reduce human error" },
            { title: "Business Process Optimization", description: "Identify bottlenecks and implement best practices" },
            { title: "System Integration & ERP/CRM Automation", description: "Connect tools and automate workflows" },
            { title: "Custom Automation Solutions", description: "Tailored scripts, bots, and intelligent automation" },
            { title: "Reporting & Analytics Automation", description: "Real-time insights with minimal effort" },
            { title: "Training & Change Management", description: "Ensure adoption and sustained results" },
        ],
        cta: "Talk to an Automation Expert",
    },
    trustPoints: [
        { text: "5+ Years of Operational Automation Experience — across multiple US industries" },
        { text: "50+ Automation Projects Successfully Delivered — measurable efficiency gains" },
        { text: "Business-First, Outcome-Focused Approach — ROI and time savings prioritized" },
        { text: "Custom Solutions, Not One-Size-Fits-All — tailored for your workflows and systems" },
        { text: "End-to-End Expertise — automation, integration, and consulting under one roof" },
        { text: "Fast Execution & Clear Communication — US-standard professionalism" },
    ],
    caseStudies: {
        headline: "Case Studies & Client Wins",
        description:
            "Real-world examples: time saved per week, error reduction metrics, operational cost savings, efficiency improvements across teams.",
    },
    process: {
        headline: "A Simple, Proven Process to Streamline Operations",
        steps: [
            { number: 1, title: "Discovery & Process Mapping", description: "Understand your workflows and operational challenges" },
            { number: 2, title: "Consulting & Gap Analysis", description: "Identify bottlenecks and opportunities for automation" },
            { number: 3, title: "Automation Design & Implementation", description: "Build and deploy tailored automation solutions" },
            { number: 4, title: "Integration & System Optimization", description: "Connect tools and platforms for seamless workflows" },
            { number: 5, title: "Reporting & Insights", description: "Automate KPI tracking and dashboards" },
            { number: 6, title: "Training & Continuous Improvement", description: "Enable teams and optimize operations over time" },
        ],
    },
    primaryCta: {
        headline: "Simplify Operations, Save Time, and Scale Efficiently",
        valueBullets: [
            "Reduce manual work and operational errors",
            "Optimize workflows across teams and systems",
            "Automate reporting, KPIs, and dashboards",
            "Free consultation with a custom automation roadmap",
        ],
        primaryCta: "Book a Free Automation Strategy Session",
        microcopy: "30-minute session · No prep required · 100% confidential",
    },
    faq: [
        { question: "Do you work with small businesses?", answer: "Yes. We work with startups, SMEs, and enterprises aiming to improve operational efficiency." },
        { question: "Which systems and platforms do you automate?", answer: "We automate CRM, ERP, marketing, finance, HR, and custom systems via APIs and RPA." },
        { question: "Do you provide custom automation solutions?", answer: "Yes. We tailor scripts, bots, and integrations to solve unique operational challenges." },
        { question: "How long does implementation take?", answer: "Most automation projects start delivering value within 4–8 weeks, depending on scope." },
        { question: "Do you offer training for our teams?", answer: "Yes. We provide hands-on training and documentation to ensure adoption." },
        { question: "Is my data secure?", answer: "Absolutely. Security, encryption, and compliance are built into every project." },
    ],
    finalCta: {
        headline: "Ready to Simplify Your Operations and Boost Team Productivity?",
        cta: "Get Your Free Automation & Consulting Session",
    },
};
