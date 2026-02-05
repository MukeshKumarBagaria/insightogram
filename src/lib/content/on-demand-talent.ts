import { ServicePageContent } from "@/types/content";

export const onDemandTalentContent: ServicePageContent = {
    slug: "on-demand-talent",
    meta: {
        title: "On-Demand Talent Services | Insightogram",
        description:
            "Access vetted consultants, developers, managers, and automation experts on a flexible, project-ready basis.",
    },
    hero: {
        headline: "Scale Your Team Instantly with Verified On-Demand Talent",
        subheadline:
            "Access vetted consultants, developers, managers, and automation experts on a flexible, project-ready basis — scale quickly without long-term hiring commitments.",
        primaryCta: "Get a Free Talent Strategy Session",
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
                label: "Primary Talent Need",
                type: "select",
                options: [
                    "Developers",
                    "Consultants",
                    "Managers",
                    "Automation Experts",
                    "Project-Based Support",
                    "Team Scaling",
                ],
                required: true,
            },
            { name: "whatsapp", label: "WhatsApp Number (Optional)", type: "text", required: false },
        ],
        submitText: "Request Free Consultation",
        microcopy: "Your information is secure. No spam.",
    },
    problem: {
        headline: "Why Companies Struggle to Access the Right Talent Fast",
        painPoints: [
            { text: "Traditional hiring is slow, costly, and uncertain" },
            { text: "Teams lack specialized expertise for critical projects" },
            { text: "Scaling teams temporarily is difficult without over-hiring" },
            { text: "Long-term recruitment distracts from core business priorities" },
            { text: "Lack of vetted professionals leads to project delays and errors" },
            { text: "Over-reliance on contractors can risk quality and compliance" },
        ],
        bridgeStatement:
            "Insightogram gives you instant access to pre-vetted, project-ready talent — so you can scale fast and stay agile.",
    },
    services: {
        headline: "Flexible Talent Solutions for Any Project or Team",
        items: [
            {
                title: "Verified Developers",
                description: "Hire skilled developers for web, mobile, or custom software projects.",
                features: [
                    "Full-stack, front-end, back-end development",
                    "Native mobile (iOS, Android) and hybrid apps (React Native, Flutter)",
                    "Rapid project ramp-up with minimal onboarding",
                ],
                icon: "Code",
            },
            {
                title: "Expert Consultants",
                description: "Get business, data, and automation experts for strategy, process improvement, and analytics.",
                features: [
                    "Data strategy, analytics, and BI consulting",
                    "Marketing and growth strategy specialists",
                    "Operational efficiency and automation consultants",
                ],
                icon: "Lightbulb",
            },
            {
                title: "Project & Team Managers",
                description: "Ensure projects run smoothly, deadlines are met, and teams stay aligned.",
                features: [
                    "Agile/Scrum project management",
                    "Remote team coordination",
                    "Deliverable tracking, reporting, and risk mitigation",
                ],
                icon: "Users",
            },
            {
                title: "Automation Professionals",
                description: "Scale operations and reduce errors with automation experts.",
                features: [
                    "Workflow automation and RPA developers",
                    "ERP, CRM, and process integration specialists",
                    "Continuous optimization and monitoring",
                ],
                icon: "Cog",
            },
            {
                title: "Flexible Engagement Models",
                description: "Scale your team according to project needs without hiring full-time staff.",
                features: [
                    "Hourly, weekly, or project-based engagement",
                    "Dedicated talent or blended team support",
                    "Rapid onboarding and integration",
                ],
                icon: "Clock",
            },
            {
                title: "Talent Vetting & Quality Assurance",
                description: "Every professional is vetted for experience, skills, and US-standard project readiness.",
                features: [
                    "Verified resumes and portfolio review",
                    "Skills assessments and interviews",
                    "Continuous performance monitoring",
                ],
                icon: "CheckCircle",
            },
        ],
        cta: "Talk to an On-Demand Talent Expert",
    },
    capabilities: {
        headline: "How We Deliver Flexible, Project-Ready Talent",
        items: [
            { title: "Pre-Vetted Developers & Consultants", description: "Ready for immediate contribution" },
            { title: "Agile Project Management", description: "Efficient delivery and reporting" },
            { title: "Automation & Operations Experts", description: "Streamline processes and reduce errors" },
            { title: "Flexible Engagement Models", description: "Scale teams without hiring commitments" },
            { title: "Talent Quality Assurance", description: "Verified professionals for US clients" },
            { title: "Rapid Ramp-Up & Integration", description: "Start projects without delays" },
        ],
        cta: "Talk to an On-Demand Talent Expert",
    },
    trustPoints: [
        { text: "5+ Years Providing On-Demand Talent — across tech, marketing, and operations" },
        { text: "100+ Professionals Vetted and Ready — developers, managers, consultants, automation experts" },
        { text: "Flexible & Scalable Team Solutions — adapt quickly to changing business needs" },
        { text: "Business-First Approach — talent aligned to project outcomes, not just roles" },
        { text: "Full Lifecycle Support — onboarding, quality assurance, and ongoing oversight" },
        { text: "Fast Execution & US-Standard Communication — clear timelines and deliverables" },
    ],
    caseStudies: {
        headline: "Case Studies & Client Wins",
        description:
            "Rapid ramp-up of 5–10 developers for product launch, temporary marketing team driving 3x lead generation, automation expert reducing manual workflow time by 40%.",
    },
    process: {
        headline: "A Simple, Proven Process to Scale Teams Instantly",
        steps: [
            { number: 1, title: "Discovery & Talent Mapping", description: "Understand project requirements and skill gaps" },
            { number: 2, title: "Candidate Vetting & Selection", description: "Match verified professionals to your needs" },
            { number: 3, title: "Onboarding & Integration", description: "Quickly integrate talent into your team or project" },
            { number: 4, title: "Project Execution & Oversight", description: "Managed by Insightogram for quality and timeline adherence" },
            { number: 5, title: "Ongoing Support & Scaling", description: "Adjust team size as needed for project success" },
        ],
    },
    primaryCta: {
        headline: "Access Verified Talent When You Need It, Without Long-Term Hiring",
        valueBullets: [
            "Developers, consultants, managers, and automation experts ready to start immediately",
            "Flexible engagement: hourly, weekly, or project-based",
            "Pre-vetted US-standard professionals ensure quality and speed",
            "Free consultation with a roadmap for scaling your team",
        ],
        primaryCta: "Book a Free Talent Strategy Session",
        microcopy: "30-minute session · No prep required · 100% confidential",
    },
    faq: [
        { question: "Do you provide full-time hires?", answer: "No. Our focus is on flexible, project-ready talent for short- or medium-term engagements." },
        { question: "Can I scale my team up or down?", answer: "Yes. Engagements are flexible — scale according to project needs." },
        { question: "Which types of professionals are available?", answer: "Developers, consultants, project managers, and automation experts." },
        { question: "How do you vet your talent?", answer: "All professionals go through portfolio reviews, skills assessments, and interviews." },
        { question: "How quickly can talent start?", answer: "Most roles are ready to onboard within 1–2 weeks." },
        { question: "Is this suitable for enterprise projects?", answer: "Yes. Our talent pool and process scale from startups to enterprise-grade projects." },
    ],
    finalCta: {
        headline: "Ready to Scale Your Team with Verified, Project-Ready Talent?",
        cta: "Get Your Free Talent Strategy Session",
    },
};
