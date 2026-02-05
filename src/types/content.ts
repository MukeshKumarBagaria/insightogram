// Content type definitions for Insightogram website

export interface HeroContent {
  headline: string;
  subheadline: string;
  primaryCta: string;
  trustSignal?: string;
}

export interface ServiceItem {
  title: string;
  description: string;
  features?: string[];
  icon?: string;
}

export interface PainPoint {
  text: string;
  icon?: string;
}

export interface ProblemSection {
  headline: string;
  painPoints: PainPoint[];
  bridgeStatement: string;
}

export interface ProcessStep {
  number: number;
  title: string;
  description: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface CaseStudy {
  title: string;
  description: string;
  metrics?: string[];
  image?: string;
}

export interface TrustPoint {
  text: string;
  icon?: string;
}

export interface CTASection {
  headline: string;
  valueBullets?: string[];
  primaryCta: string;
  microcopy?: string;
}

export interface CapabilityItem {
  title: string;
  description: string;
}

export interface TeamUseCase {
  teamName: string;
  items: {
    title: string;
    description: string;
  }[];
}

export interface FormField {
  name: string;
  label: string;
  type: 'text' | 'email' | 'select' | 'textarea';
  placeholder?: string;
  options?: string[];
  required?: boolean;
}

export interface LeadFormContent {
  fields: FormField[];
  submitText: string;
  microcopy: string;
}

export interface ServicePageContent {
  slug: string;
  meta: {
    title: string;
    description: string;
  };
  hero: HeroContent;
  form: LeadFormContent;
  problem: ProblemSection;
  services: {
    headline: string;
    items: ServiceItem[];
    cta: string;
  };
  capabilities?: {
    headline: string;
    items: CapabilityItem[];
    cta: string;
  };
  teamUseCases?: TeamUseCase[];
  trustPoints: TrustPoint[];
  caseStudies: {
    headline: string;
    description: string;
    items?: CaseStudy[];
  };
  process: {
    headline: string;
    steps: ProcessStep[];
  };
  primaryCta: CTASection;
  faq: FAQItem[];
  finalCta: {
    headline: string;
    cta: string;
  };
}

export interface HomePageContent {
  meta: {
    title: string;
    description: string;
  };
  hero: {
    headline: string;
    subheadline: string;
    question: string;
  };
  services: ServiceItem[];
  caseStudies: {
    headline: string;
    description: string;
  };
  trustSection: {
    headline: string;
    description: string;
  };
  contactCta: {
    headline: string;
    subheadline: string;
    cta: string;
  };
}

export interface SharedContent {
  companyName: string;
  contact: {
    phone: string;
    email: string;
  };
  social: {
    instagram: string;
    linkedin: string;
  };
  navigation: {
    label: string;
    href: string;
  }[];
  footerLinks: {
    title: string;
    links: {
      label: string;
      href: string;
    }[];
  }[];
}
