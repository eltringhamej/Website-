// UI Component Types for Landing Page Builder

export interface HeroSection {
  type: 'hero';
  headline: string;
  subheadline: string;
  ctaText: string;
  ctaLink: string;
  backgroundImage?: string;
  backgroundColor?: string;
}

export interface Feature {
  icon: string;
  title: string;
  description: string;
}

export interface FeaturesSection {
  type: 'features';
  sectionTitle: string;
  sectionDescription?: string;
  features: Feature[];
  layout: 'grid' | 'list' | 'cards';
}

export interface PricingTier {
  name: string;
  price: string;
  period: string;
  features: string[];
  ctaText: string;
  highlighted?: boolean;
}

export interface PricingSection {
  type: 'pricing';
  sectionTitle: string;
  sectionDescription?: string;
  tiers: PricingTier[];
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company?: string;
  avatar?: string;
}

export interface TestimonialsSection {
  type: 'testimonials';
  sectionTitle: string;
  testimonials: Testimonial[];
}

export interface CTASection {
  type: 'cta';
  headline: string;
  description: string;
  primaryButtonText: string;
  primaryButtonLink: string;
  secondaryButtonText?: string;
  secondaryButtonLink?: string;
  backgroundColor?: string;
}

export interface FooterLink {
  text: string;
  url: string;
}

export interface FooterSection {
  type: 'footer';
  companyName: string;
  tagline?: string;
  links: FooterLink[];
  socialLinks?: {
    twitter?: string;
    linkedin?: string;
    github?: string;
    facebook?: string;
  };
  copyright?: string;
}

export type LandingPageSection =
  | HeroSection
  | FeaturesSection
  | PricingSection
  | TestimonialsSection
  | CTASection
  | FooterSection;

export interface LandingPage {
  title: string;
  description: string;
  sections: LandingPageSection[];
  metadata?: {
    author?: string;
    keywords?: string[];
    og_image?: string;
  };
}

// Tool Call Response Types
export interface ToolResponse {
  success: boolean;
  component?: LandingPageSection;
  message?: string;
  error?: string;
}
