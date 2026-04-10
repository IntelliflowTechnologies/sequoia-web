export interface Service {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  shortDescription: string;
  features: string[];
  icon: string;
  heroColor: string;
  accentColor: string;
  processSteps: { title: string; description: string }[];
}

export interface PortfolioProject {
  id: string;
  slug: string;
  title: string;
  category: string;
  year: string;
  location: string;
  description: string;
  challenge: string;
  approach: string;
  tags: string[];
  heroColor: string;
  accentColor: string;
  area?: string;
  services: string[];
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface Stat {
  label: string;
  value: number;
  suffix: string;
  description?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  project: string;
  location: string;
  content: string;
  excerpt: string;
}

export interface Value {
  number: string;
  title: string;
  description: string;
}

export interface NavLink {
  href: string;
  label: string;
}

export interface SiteConfig {
  name: string;
  tagline: string;
  phone: string;
  phoneFormatted: string;
  email: string;
  address: string;
  mapUrl: string;
  social: {
    instagram: string;
    facebook: string;
    linkedin: string;
  };
}
