import { SharedContent } from "@/types/content";

export const sharedContent: SharedContent = {
    companyName: "Insightogram",
    contact: {
        phone: "+91 8329048741",
        email: "info@insightogram.com",
    },
    social: {
        instagram: "https://www.instagram.com/insighto_gram/",
        linkedin: "https://www.linkedin.com/company/insightogram/",
    },
    navigation: [
        { label: "Data Analytics", href: "/data-analytics" },
        { label: "Web Development", href: "/web-development" },
        { label: "Mobile Apps", href: "/mobile-apps" },
        { label: "Performance Marketing", href: "/performance-marketing" },
        { label: "Automation & Consulting", href: "/automation-consulting" },
        { label: "On-Demand Talent", href: "/on-demand-talent" },
    ],
    footerLinks: [
        {
            title: "Services",
            links: [
                { label: "Data Analytics", href: "/data-analytics" },
                { label: "Web Development", href: "/web-development" },
                { label: "Mobile Apps", href: "/mobile-apps" },
                { label: "Performance Marketing", href: "/performance-marketing" },
                { label: "Automation & Consulting", href: "/automation-consulting" },
                { label: "On-Demand Talent", href: "/on-demand-talent" },
            ],
        },
        {
            title: "Company",
            links: [
                { label: "About", href: "/about" },
                { label: "Contact", href: "/contact" },
                { label: "Careers", href: "/careers" },
            ],
        },
    ],
};
