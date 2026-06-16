export interface Service {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  description: string;
  longDescription: string;
  icon: string;
  features: string[];
  benefits: string[];
  image: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  client: string;
  industry: string;
  category: string;
  challenge: string;
  solution: string;
  results: string[];
  technologies: string[];
  gallery: string[];
  thumbnail: string;
  testimonial?: {
    quote: string;
    author: string;
    role: string;
  };
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  tags: string[];
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  image: string;
  publishedAt: string;
  readTime: number;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  socials: {
    linkedin?: string;
    twitter?: string;
    github?: string;
  };
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  avatar: string;
  rating: number;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface Stat {
  id: string;
  value: string;
  label: string;
  suffix?: string;
}

export interface Industry {
  id: string;
  title: string;
  description: string;
  icon: string;
  services: string[];
}

export interface ProcessStep {
  id: string;
  step: number;
  title: string;
  description: string;
  icon: string;
}

export interface Career {
  id: string;
  title: string;
  department: string;
  location: string;
  type: "Full-time" | "Part-time" | "Contract" | "Remote";
  description: string;
  requirements: string[];
  benefits: string[];
}

export interface ContactForm {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  service?: string;
  message: string;
}

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  position: string;
  service: string;
  budget: string;
  message: string;
  status: "New" | "Contacted" | "Qualified" | "Proposal" | "Negotiation" | "Closed Won" | "Closed Lost";
  source: string;
  score: number;
  date: string;
  lastContact: string;
  notes: string[];
}

export interface DashboardMetrics {
  totalProjects: number;
  activeProjects: number;
  totalLeads: number;
  newLeadsThisMonth: number;
  totalBlogPosts: number;
  totalServices: number;
  monthlyVisitors: number;
  conversionRate: number;
}
