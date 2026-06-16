import { Lead } from "@/src/types";

export const leads: Lead[] = [
  {
    id: "1",
    name: "John Smith",
    email: "john.smith@techcorp.com",
    phone: "+1 (555) 123-4567",
    company: "TechCorp Industries",
    position: "CTO",
    service: "Digital Transformation",
    budget: "$250K - $500K",
    message: "Looking to modernize our legacy systems and implement a comprehensive digital transformation strategy across our manufacturing division.",
    status: "New",
    source: "Website",
    score: 92,
    date: "2025-06-15",
    lastContact: "2025-06-15",
    notes: [
      "Initial inquiry received via contact form",
      "High budget range indicates enterprise-level engagement",
      "Follow-up scheduled for tomorrow"
    ]
  },
  {
    id: "2",
    name: "Sarah Johnson",
    email: "sarah@innovatelab.com",
    phone: "+1 (555) 234-5678",
    company: "InnovateLab",
    position: "VP of Engineering",
    service: "Cloud Solutions",
    budget: "$100K - $250K",
    message: "Need assistance migrating our infrastructure to AWS and implementing a multi-region deployment strategy for our SaaS platform.",
    status: "Contacted",
    source: "LinkedIn",
    score: 88,
    date: "2025-06-14",
    lastContact: "2025-06-16",
    notes: [
      "Had initial discovery call - very positive",
      "Sent proposal for cloud assessment phase",
      "Interested in our managed services as well"
    ]
  },
  {
    id: "3",
    name: "Michael Brown",
    email: "michael.brown@dataflow.io",
    phone: "+1 (555) 345-6789",
    company: "DataFlow Inc",
    position: "Director of Data Science",
    service: "Data & Analytics",
    budget: "$500K+",
    message: "We need a comprehensive data analytics platform that can handle real-time processing of 10M+ events per day with machine learning capabilities.",
    status: "Qualified",
    source: "Referral",
    score: 95,
    date: "2025-06-13",
    lastContact: "2025-06-17",
    notes: [
      "Referred by existing client - warm lead",
      "Technical requirements already gathered",
      "Scheduling demo for next week",
      "Budget approved - board signed off"
    ]
  },
  {
    id: "4",
    name: "Emily Davis",
    email: "emily.davis@cloudnine.com",
    phone: "+1 (555) 456-7890",
    company: "CloudNine Security",
    position: "CISO",
    service: "Cybersecurity",
    budget: "$250K - $500K",
    message: "Urgent: Need a comprehensive security audit and implementation of zero-trust architecture. Recent security incident has accelerated our timeline.",
    status: "Proposal",
    source: "Conference",
    score: 85,
    date: "2025-06-12",
    lastContact: "2025-06-18",
    notes: [
      "Met at RSA Conference - urgent need",
      "Proposal sent for full security overhaul",
      "Scheduling follow-up presentation",
      "Decision expected within 2 weeks"
    ]
  },
  {
    id: "5",
    name: "David Wilson",
    email: "david@smartsys.com",
    phone: "+1 (555) 567-8901",
    company: "SmartSys Solutions",
    position: "CEO",
    service: "Software Development",
    budget: "$100K - $250K",
    message: "Want to build a custom CRM platform tailored to our real estate business. Need mobile app, web portal, and integration with existing tools.",
    status: "New",
    source: "Google Ads",
    score: 72,
    date: "2025-06-11",
    lastContact: "2025-06-11",
    notes: [
      "Found us through Google search",
      "Initial requirements discussion completed",
      "Need to confirm budget availability"
    ]
  },
  {
    id: "6",
    name: "Lisa Anderson",
    email: "lisa.anderson@globalretail.com",
    phone: "+1 (555) 678-9012",
    company: "Global Retail Group",
    position: "Chief Digital Officer",
    service: "Digital Transformation",
    budget: "$1M+",
    message: "Seeking a long-term technology partner for our digital transformation journey. We have 50+ stores across 12 countries and need unified digital infrastructure.",
    status: "Negotiation",
    source: "Referral",
    score: 98,
    date: "2025-06-10",
    lastContact: "2025-06-19",
    notes: [
      "Multi-year engagement opportunity",
      "Contract terms being finalized",
      "Board approval received",
      "Start date tentatively set for Q3"
    ]
  },
  {
    id: "7",
    name: "Robert Martinez",
    email: "robert@medcore.health",
    phone: "+1 (555) 789-0123",
    company: "MedCore Health",
    position: "CIO",
    service: "Cloud Solutions",
    budget: "$500K+",
    message: "Need HIPAA-compliant cloud infrastructure for our healthcare platform handling patient data across 200+ clinics nationwide.",
    status: "Qualified",
    source: "Industry Event",
    score: 90,
    date: "2025-06-09",
    lastContact: "2025-06-16",
    notes: [
      "Compliance requirements reviewed - HIPAA, SOC 2",
      "Technical architecture discussed",
      "Scheduling proof of concept",
      "Decision expected within 30 days"
    ]
  },
  {
    id: "8",
    name: "Jennifer Lee",
    email: "jennifer@fintechsolutions.com",
    phone: "+1 (555) 890-1234",
    company: "FinTech Solutions",
    position: "Head of Product",
    service: "UI/UX Design",
    budget: "$50K - $100K",
    message: "We're redesigning our mobile banking app and need expert UI/UX design services. Current app has 4.2 rating but we want to reach 4.8+.",
    status: "Contacted",
    source: "Dribbble",
    score: 68,
    date: "2025-06-08",
    lastContact: "2025-06-12",
    notes: [
      "Found our portfolio on Dribbble",
      "Initial call completed - scope defined",
      "Sending proposal next week"
    ]
  },
  {
    id: "9",
    name: "Thomas Wright",
    email: "thomas@greenenergy.com",
    phone: "+1 (555) 901-2345",
    company: "GreenEnergy Corp",
    position: "VP of Technology",
    service: "IT Consulting",
    budget: "$100K - $250K",
    message: "Need IT strategy consulting for our expansion into European markets. Need assessment of current infrastructure and roadmap for scaling.",
    status: "Closed Won",
    source: "LinkedIn",
    score: 82,
    date: "2025-06-07",
    lastContact: "2025-06-20",
    notes: [
      "Contract signed",
      "Project kickoff scheduled",
      "Team allocation confirmed"
    ]
  },
  {
    id: "10",
    name: "Amanda Taylor",
    email: "amanda@precise-mfg.com",
    phone: "+1 (555) 012-3456",
    company: "Precise Manufacturing",
    position: "Plant Director",
    service: "Digital Transformation",
    budget: "$250K - $500K",
    message: "We want to implement Industry 4.0 technologies across our 3 manufacturing plants. Interested in IoT sensors, predictive maintenance, and digital twins.",
    status: "Proposal",
    source: "Trade Show",
    score: 78,
    date: "2025-06-06",
    lastContact: "2025-06-15",
    notes: [
      "Met at Manufacturing Expo",
      "Site visit completed for all 3 plants",
      "Custom proposal being prepared",
      "Budget allocated for Q3"
    ]
  },
  {
    id: "11",
    name: "Kevin Park",
    email: "kevin@eduglobal.org",
    phone: "+1 (555) 111-2222",
    company: "EduGlobal Foundation",
    position: "Director of Technology",
    service: "Software Development",
    budget: "$500K+",
    message: "Seeking to build a learning management platform for 500K+ students across 50 countries. Open source preferred but open to commercial solutions.",
    status: "New",
    source: "Website",
    score: 75,
    date: "2025-06-05",
    lastContact: "2025-06-05",
    notes: [
      "Large-scale project with educational impact",
      "Non-profit pricing required",
      "Multiple stakeholders involved"
    ]
  },
  {
    id: "12",
    name: "Rachel Green",
    email: "rachel@primeproperties.com",
    phone: "+1 (555) 222-3333",
    company: "Prime Properties Group",
    position: "COO",
    service: "Managed IT Services",
    budget: "$50K - $100K",
    message: "Looking for a managed IT services provider for our 200-person real estate firm. Need 24/7 support, infrastructure management, and cybersecurity.",
    status: "Closed Lost",
    source: "Google Ads",
    score: 55,
    date: "2025-06-04",
    lastContact: "2025-06-10",
    notes: [
      "Chose competitor with lower pricing",
      "May revisit in next fiscal year",
      "Keep in touch for future opportunities"
    ]
  },
  {
    id: "13",
    name: "Mark Johnson",
    email: "mark@logistixpro.com",
    phone: "+1 (555) 333-4444",
    company: "LogistiX Pro",
    position: "CEO",
    service: "Data & Analytics",
    budget: "$100K - $250K",
    message: "Need real-time supply chain analytics and predictive logistics platform. Currently managing 500+ shipments daily with manual processes.",
    status: "Qualified",
    source: "Referral",
    score: 85,
    date: "2025-06-03",
    lastContact: "2025-06-14",
    notes: [
      "Strong referral from existing client",
      "Demo completed - very interested",
      "Technical requirements gathering in progress"
    ]
  },
  {
    id: "14",
    name: "Sophia Williams",
    email: "sophia@aethertech.io",
    phone: "+1 (555) 444-5555",
    company: "Aether Technologies",
    position: "Head of Engineering",
    service: "Cloud Solutions",
    budget: "$250K - $500K",
    message: "Migrating from on-premise to cloud-native architecture. Need expertise in Kubernetes, microservices, and CI/CD pipeline setup.",
    status: "Proposal",
    source: "Website",
    score: 80,
    date: "2025-06-02",
    lastContact: "2025-06-13",
    notes: [
      "Technical deep dive completed",
      "Architecture proposal in review",
      "Competitive evaluation happening"
    ]
  },
  {
    id: "15",
    name: "Daniel Kim",
    email: "daniel@cyberguard.com",
    phone: "+1 (555) 555-6666",
    company: "CyberGuard Security",
    position: "VP of Security",
    service: "Cybersecurity",
    budget: "$500K+",
    message: "Need enterprise-grade security operations center (SOC) setup with SIEM, SOAR, and 24/7 threat monitoring capabilities.",
    status: "Negotiation",
    source: "Conference",
    score: 91,
    date: "2025-06-01",
    lastContact: "2025-06-19",
    notes: [
      "Met at Black Hat conference",
      "SOC design finalized",
      "Pricing negotiation in progress",
      "Expected close this month"
    ]
  }
];

export const leadStatuses = ["New", "Contacted", "Qualified", "Proposal", "Negotiation", "Closed Won", "Closed Lost"] as const;

export const leadSources = ["Website", "LinkedIn", "Referral", "Conference", "Google Ads", "Trade Show", "Dribbble", "Industry Event"] as const;

export const leadStats = {
  totalLeads: leads.length,
  newLeads: leads.filter(l => l.status === "New").length,
  qualifiedLeads: leads.filter(l => l.status === "Qualified" || l.status === "Proposal" || l.status === "Negotiation").length,
  conversionRate: "18.5%",
  averageScore: Math.round(leads.reduce((sum, l) => sum + l.score, 0) / leads.length),
  totalValue: "$5.2M",
  wonDeals: leads.filter(l => l.status === "Closed Won").length,
  lostDeals: leads.filter(l => l.status === "Closed Lost").length,
};
