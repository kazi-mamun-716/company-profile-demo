import { Project } from "@/src/types";

export const projects: Project[] = [
  {
    id: "1",
    slug: "smart-city-infrastructure",
    title: "Smart City Infrastructure Platform",
    client: "Metropolis City Council",
    industry: "Government",
    category: "Digital Transformation",
    challenge: "Metropolis City Council needed to modernize their aging infrastructure management system. With over 500,000 residents and growing, they faced challenges with traffic management, waste collection, energy consumption, and public safety. Their legacy systems were siloed, making data-driven decision-making nearly impossible.",
    solution: "We designed and implemented a comprehensive smart city platform integrating IoT sensors, AI-powered analytics, and a centralized dashboard. The solution included smart traffic lights, intelligent waste management, energy grid optimization, and a public safety monitoring system - all connected through a secure cloud infrastructure.",
    results: [
      "35% reduction in traffic congestion",
      "40% improvement in waste collection efficiency",
      "25% reduction in energy consumption",
      "50% faster emergency response times"
    ],
    technologies: [
      "React",
      "Node.js",
      "Python",
      "AWS IoT",
      "TensorFlow",
      "PostgreSQL",
      "Redis",
      "Docker",
      "Kubernetes"
    ],
    gallery: [
      "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=800&q=80",
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80",
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80"
    ],
    thumbnail: "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=600&q=80",
    testimonial: {
      quote: "This platform has transformed how we manage our city. The data-driven insights have helped us make better decisions that directly impact the lives of our residents.",
      author: "Sarah Chen",
      role: "Chief Technology Officer, Metropolis City Council"
    }
  },
  {
    id: "2",
    slug: "global-logistics-platform",
    title: "Global Logistics Management Platform",
    client: "TransGlobal Logistics",
    industry: "Logistics",
    category: "Software Development",
    challenge: "TransGlobal Logistics was struggling with fragmented systems across their global operations. They needed a unified platform to manage shipments, track inventory across 50+ warehouses, optimize routes, and provide real-time visibility to clients across 30 countries.",
    solution: "We built a cloud-native logistics management platform featuring real-time tracking, AI-powered route optimization, automated warehouse management, and a client portal with live updates. The platform integrated with existing ERP systems and provided APIs for third-party integrations.",
    results: [
      "60% improvement in route efficiency",
      "45% reduction in operational costs",
      "99.9% real-time tracking accuracy",
      "3x increase in client satisfaction scores"
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "Go",
      "Google Cloud",
      "Apache Kafka",
      "MongoDB",
      "GraphQL",
      "Terraform"
    ],
    gallery: [
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80",
      "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=800&q=80",
      "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?w=800&q=80"
    ],
    thumbnail: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&q=80",
    testimonial: {
      quote: "The platform has completely revolutionized our logistics operations. We now have full visibility and control over our global supply chain.",
      author: "James Rodriguez",
      role: "VP of Operations, TransGlobal Logistics"
    }
  },
  {
    id: "3",
    slug: "healthcare-analytics-hub",
    title: "Healthcare Analytics Hub",
    client: "MedCore Health Systems",
    industry: "Healthcare",
    category: "Data & Analytics",
    challenge: "MedCore Health Systems needed to consolidate data from 15 hospitals and 200+ clinics to improve patient outcomes and operational efficiency. Their existing systems couldn't handle the volume of data or provide the real-time insights clinicians needed.",
    solution: "We developed a centralized healthcare analytics platform using a data lake architecture. The solution aggregates patient data, treatment outcomes, operational metrics, and financial data into unified dashboards with AI-powered predictive analytics for early disease detection and resource optimization.",
    results: [
      "28% improvement in patient outcomes",
      "35% reduction in readmission rates",
      "20% decrease in operational costs",
      "Real-time insights for 2000+ healthcare providers"
    ],
    technologies: [
      "React",
      "Python",
      "Apache Spark",
      "AWS Redshift",
      "Tableau",
      "TensorFlow",
      "HIPAA-compliant infrastructure"
    ],
    gallery: [
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80",
      "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=800&q=80"
    ],
    thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80"
  },
  {
    id: "4",
    slug: "fintech-mobile-banking",
    title: "Next-Gen Mobile Banking App",
    client: "Nova Financial",
    industry: "Fintech",
    category: "Software Development",
    challenge: "Nova Financial, a challenger bank, needed a mobile banking application that would differentiate them in a crowded market. They required a seamless, secure, and feature-rich platform that could handle millions of transactions while providing an exceptional user experience.",
    solution: "We designed and built a full-featured mobile banking app with biometric authentication, real-time transaction monitoring, AI-powered spending insights, P2P payments, budgeting tools, and investment management. The platform was built with security-first architecture and achieved PCI DSS compliance.",
    results: [
      "500,000+ active users in first year",
      "4.8/5 app store rating",
      "40% reduction in customer support tickets",
      "2.5x increase in customer acquisition"
    ],
    technologies: [
      "React Native",
      "TypeScript",
      "Node.js",
      "AWS",
      "PostgreSQL",
      "Redis",
      "Docker",
      "Kubernetes"
    ],
    gallery: [
      "https://images.unsplash.com/photo-1563986768609-322da13575f2?w=800&q=80",
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80",
      "https://images.unsplash.com/photo-1579621970563-449ec31e7a4d?w=800&q=80"
    ],
    thumbnail: "https://images.unsplash.com/photo-1563986768609-322da13575f2?w=600&q=80"
  },
  {
    id: "5",
    slug: "ecommerce-marketplace",
    title: "Enterprise E-Commerce Marketplace",
    client: "GlobalMart",
    industry: "Retail",
    category: "Digital Transformation",
    challenge: "GlobalMart needed to build a B2B e-commerce marketplace connecting 10,000+ suppliers with 1M+ buyers. The platform needed to handle complex pricing, inventory synchronization, multi-currency transactions, and enterprise-grade security.",
    solution: "We developed a scalable marketplace platform with advanced search, real-time inventory management, dynamic pricing engines, automated order processing, and a comprehensive analytics dashboard. The solution integrated with major ERP and CRM systems.",
    results: [
      "$2.5B in annual transaction volume",
      "15,000+ active suppliers onboarded",
      "75% reduction in order processing time",
      "98% platform uptime"
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "Java",
      "AWS",
      "Elasticsearch",
      "MySQL",
      "Redis",
      "Docker"
    ],
    gallery: [
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80",
      "https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=800&q=80",
      "https://images.unsplash.com/photo-1553729459-afe8f2e2b910?w=800&q=80"
    ],
    thumbnail: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80"
  },
  {
    id: "6",
    slug: "manufacturing-iot-platform",
    title: "Smart Manufacturing IoT Platform",
    client: "Precision Industries",
    industry: "Manufacturing",
    category: "Cloud Solutions",
    challenge: "Precision Industries wanted to transform their traditional manufacturing facilities into Industry 4.0 smart factories. They needed real-time monitoring, predictive maintenance, and automated quality control across 12 production facilities.",
    solution: "We deployed an IoT platform connecting 10,000+ sensors across production lines. The solution featured real-time dashboards, AI-powered predictive maintenance, automated quality inspection using computer vision, and digital twin technology for simulation and optimization.",
    results: [
      "50% reduction in unplanned downtime",
      "30% improvement in production efficiency",
      "95% defect detection rate",
      "$12M annual cost savings"
    ],
    technologies: [
      "Python",
      "AWS IoT",
      "Apache Kafka",
      "TensorFlow",
      "InfluxDB",
      "Grafana",
      "Docker",
      "Kubernetes"
    ],
    gallery: [
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&q=80",
      "https://images.unsplash.com/photo-1563770660941-20978e870e26?w=800&q=80",
      "https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?w=800&q=80"
    ],
    thumbnail: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&q=80"
  },
  {
    id: "7",
    slug: "cybersecurity-framework",
    title: "Enterprise Cybersecurity Framework",
    client: "SafeGuard Corp",
    industry: "Financial Services",
    category: "Cybersecurity",
    challenge: "SafeGuard Corp, a financial services company handling sensitive client data, needed to overhaul their cybersecurity infrastructure. They required comprehensive protection against advanced threats while maintaining regulatory compliance across multiple jurisdictions.",
    solution: "We implemented a defense-in-depth cybersecurity framework including next-gen firewalls, SIEM system, endpoint detection and response (EDR), zero-trust architecture, and automated incident response. The solution achieved SOC 2 Type II, ISO 27001, and GDPR compliance.",
    results: [
      "99.7% threat detection rate",
      "80% reduction in incident response time",
      "Full regulatory compliance achieved",
      "Zero security breaches since implementation"
    ],
    technologies: [
      "Splunk",
      "Palo Alto Networks",
      "CrowdStrike",
      "Terraform",
      "Python",
      "AWS Security Hub"
    ],
    gallery: [
      "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&q=80",
      "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=800&q=80",
      "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&q=80"
    ],
    thumbnail: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&q=80"
  },
  {
    id: "8",
    slug: "education-lms-platform",
    title: "AI-Powered Learning Platform",
    client: "EduGlobal Inc",
    industry: "Education",
    category: "Software Development",
    challenge: "EduGlobal needed a next-generation learning management system that could serve 500,000+ students across 50 countries. The platform needed personalized learning paths, real-time collaboration, and comprehensive analytics.",
    solution: "We built an AI-powered LMS with adaptive learning algorithms, virtual classrooms, gamification, automated grading, and comprehensive analytics. The platform supported multiple languages, offline access, and integration with existing educational tools.",
    results: [
      "1M+ students successfully onboarded",
      "45% improvement in learning outcomes",
      "60% reduction in administrative workload",
      "95% user satisfaction rate"
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "Python",
      "AWS",
      "PostgreSQL",
      "Redis",
      "WebRTC",
      "Docker"
    ],
    gallery: [
      "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&q=80",
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&q=80",
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80"
    ],
    thumbnail: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600&q=80"
  },
  {
    id: "9",
    slug: "energy-grid-optimization",
    title: "Smart Energy Grid Management",
    client: "GreenPower Utilities",
    industry: "Energy",
    category: "Cloud Solutions",
    challenge: "GreenPower Utilities needed to modernize their energy grid to handle increasing renewable energy sources, optimize power distribution, and reduce carbon emissions. Their legacy systems couldn't handle the complexity of a modern smart grid.",
    solution: "We developed an intelligent grid management platform using IoT sensors, predictive analytics, and automated load balancing. The solution integrated solar, wind, and traditional power sources while optimizing distribution and reducing waste.",
    results: [
      "30% reduction in carbon emissions",
      "25% improvement in grid efficiency",
      "40% increase in renewable energy integration",
      "$50M annual cost savings"
    ],
    technologies: [
      "Python",
      "AWS IoT",
      "Apache Spark",
      "InfluxDB",
      "React",
      "TensorFlow",
      "Docker"
    ],
    gallery: [
      "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800&q=80",
      "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=800&q=80",
      "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=800&q=80"
    ],
    thumbnail: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=600&q=80"
  },
  {
    id: "10",
    slug: "real-estate-platform",
    title: "Property Management Platform",
    client: "PrimeReality Group",
    industry: "Real Estate",
    category: "Software Development",
    challenge: "PrimeReality Group, managing 50,000+ properties, needed a unified platform for property management, tenant communication, maintenance tracking, and financial reporting across their entire portfolio.",
    solution: "We built a comprehensive property management platform with automated rent collection, maintenance request tracking, tenant portals, lease management, financial reporting, and AI-powered property valuation and market analysis.",
    results: [
      "55% reduction in manual processes",
      "40% improvement in tenant satisfaction",
      "30% faster property leasing cycles",
      "Real-time portfolio insights"
    ],
    technologies: [
      "React",
      "Node.js",
      "PostgreSQL",
      "AWS",
      "Redis",
      "Docker",
      "GraphQL"
    ],
    gallery: [
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
      "https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=800&q=80",
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80"
    ],
    thumbnail: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&q=80"
  },
  {
    id: "11",
    slug: "supply-chain-blockchain",
    title: "Blockchain Supply Chain Solution",
    client: "GlobalSource Trading",
    industry: "Supply Chain",
    category: "Digital Transformation",
    challenge: "GlobalSource Trading needed end-to-end visibility and trust in their complex global supply chain. Counterfeit products, documentation fraud, and lack of transparency were costing millions annually.",
    solution: "We implemented a blockchain-based supply chain tracking system providing immutable records of product origin, certifications, shipping, and handling. The solution included QR code verification, smart contracts for automated payments, and real-time tracking.",
    results: [
      "100% product authenticity guarantee",
      "70% reduction in documentation fraud",
      "45% faster customs clearance",
      "$20M reduction in counterfeit losses"
    ],
    technologies: [
      "Ethereum",
      "Solidity",
      "Node.js",
      "React",
      "IPFS",
      "PostgreSQL",
      "Docker"
    ],
    gallery: [
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80",
      "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=800&q=80",
      "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?w=800&q=80"
    ],
    thumbnail: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&q=80"
  },
  {
    id: "12",
    slug: "ai-customer-service",
    title: "AI Customer Service Platform",
    client: "ServiceFirst Corp",
    industry: "Customer Service",
    category: "Data & Analytics",
    challenge: "ServiceFirst Corp, handling 5M+ customer interactions monthly, needed to reduce response times and improve satisfaction while managing growing volume. Their traditional call center model was unsustainable.",
    solution: "We developed an AI-powered customer service platform featuring intelligent chatbots, sentiment analysis, automated ticket routing, predictive customer analytics, and a unified omnichannel dashboard. The solution learned from every interaction to continuously improve.",
    results: [
      "80% of queries resolved by AI",
      "60% reduction in average response time",
      "45% increase in customer satisfaction",
      "50% reduction in support costs"
    ],
    technologies: [
      "Python",
      "TensorFlow",
      "React",
      "Node.js",
      "AWS",
      "PostgreSQL",
      "Redis",
      "Docker"
    ],
    gallery: [
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80",
      "https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&q=80",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80"
    ],
    thumbnail: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80"
  }
];

export const projectCategories = [
  "All",
  "Digital Transformation",
  "Software Development",
  "Cloud Solutions",
  "Cybersecurity",
  "Data & Analytics"
];
