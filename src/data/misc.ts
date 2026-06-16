import { Testimonial, TeamMember, Stat, Industry, ProcessStep, FAQ, Career } from "@/src/types";

export const stats: Stat[] = [
  { id: "1", value: "500", label: "Projects Delivered", suffix: "+" },
  { id: "2", value: "99", label: "Client Satisfaction", suffix: "%" },
  { id: "3", value: "15", label: "Years Experience" },
  { id: "4", value: "200", label: "Team Members", suffix: "+" },
  { id: "5", value: "50", label: "Countries Served", suffix: "+" },
  { id: "6", value: "98", label: "Project Success Rate", suffix: "%" }
];

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Sarah Chen",
    role: "Chief Technology Officer",
    company: "Metropolis City Council",
    content: "Their team transformed our approach to city management. The smart city platform they built has revolutionized how we serve our residents and optimize our operations.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
    rating: 5
  },
  {
    id: "2",
    name: "James Rodriguez",
    role: "VP of Operations",
    company: "TransGlobal Logistics",
    content: "The logistics platform they delivered exceeded our expectations. Real-time tracking, route optimization, and automated workflows have transformed our global operations.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
    rating: 5
  },
  {
    id: "3",
    name: "Emily Thompson",
    role: "CEO",
    company: "Nova Financial",
    content: "They didn't just build us an app; they built us a competitive advantage. The mobile banking platform has been instrumental in our growth and customer acquisition.",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80",
    rating: 5
  },
  {
    id: "4",
    name: "Michael Chang",
    role: "Director of Innovation",
    company: "Precision Industries",
    content: "Our smart factory transformation, powered by their IoT platform, has dramatically improved our production efficiency and quality control.",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80",
    rating: 5
  },
  {
    id: "5",
    name: "Lisa Wang",
    role: "Chief Digital Officer",
    company: "GlobalMart",
    content: "The marketplace platform handles millions of transactions flawlessly. Their expertise in building scalable systems is unmatched.",
    avatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100&q=80",
    rating: 5
  },
  {
    id: "6",
    name: "Robert Martinez",
    role: "CTO",
    company: "SafeGuard Corp",
    content: "Their cybersecurity expertise is world-class. The framework they implemented has given us complete confidence in our security posture.",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&q=80",
    rating: 5
  }
];

export const teamMembers: TeamMember[] = [
  {
    id: "1",
    name: "Alexandra Mitchell",
    role: "Chief Technology Officer",
    bio: "With over 20 years of experience in technology leadership, Alexandra drives our technical vision and innovation strategy. She previously led engineering teams at Fortune 500 companies.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&q=80",
    socials: { linkedin: "#", twitter: "#" }
  },
  {
    id: "2",
    name: "Marcus Johnson",
    role: "Cloud Solutions Architect",
    bio: "Marcus specializes in designing and implementing cloud-native architectures. He holds multiple AWS and Azure certifications and has led 50+ cloud migration projects.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80",
    socials: { linkedin: "#", twitter: "#", github: "#" }
  },
  {
    id: "3",
    name: "Emily Park",
    role: "Security Operations Lead",
    bio: "Emily is a certified information security professional with expertise in threat detection, incident response, and security architecture.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&q=80",
    socials: { linkedin: "#", github: "#" }
  },
  {
    id: "4",
    name: "David Kim",
    role: "Data Science Lead",
    bio: "David leads our data analytics practice, bringing expertise in machine learning, statistical modeling, and big data technologies from his PhD in Computer Science.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&q=80",
    socials: { linkedin: "#", twitter: "#" }
  },
  {
    id: "5",
    name: "Sophia Anderson",
    role: "Head of Design",
    bio: "Sophia brings 15 years of design leadership experience, creating beautiful and intuitive digital products that delight users and drive business results.",
    image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=300&q=80",
    socials: { linkedin: "#", twitter: "#" }
  },
  {
    id: "6",
    name: "James Wilson",
    role: "VP of Engineering",
    bio: "James oversees our engineering organization, ensuring we deliver high-quality software at scale. He's passionate about building great teams and great products.",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&q=80",
    socials: { linkedin: "#", github: "#" }
  }
];

export const industries: Industry[] = [
  {
    id: "1",
    title: "Financial Services",
    description: "Secure, compliant digital solutions for banking, insurance, and fintech companies.",
    icon: "Building2",
    services: ["Digital Transformation", "Cybersecurity", "Data & Analytics"]
  },
  {
    id: "2",
    title: "Healthcare",
    description: "HIPAA-compliant platforms that improve patient care and operational efficiency.",
    icon: "HeartPulse",
    services: ["Software Development", "Cloud Solutions", "Data & Analytics"]
  },
  {
    id: "3",
    title: "Manufacturing",
    description: "Industry 4.0 solutions for smart factories, predictive maintenance, and supply chain optimization.",
    icon: "Factory",
    services: ["Digital Transformation", "Cloud Solutions", "IT Consulting"]
  },
  {
    id: "4",
    title: "Logistics & Supply Chain",
    description: "End-to-end visibility and optimization solutions for global supply chains.",
    icon: "Truck",
    services: ["Software Development", "Data & Analytics", "Managed IT Services"]
  },
  {
    id: "5",
    title: "Retail & E-Commerce",
    description: "Scalable platforms and personalized experiences that drive online and offline sales.",
    icon: "ShoppingBag",
    services: ["Software Development", "UI/UX Design", "Cloud Solutions"]
  },
  {
    id: "6",
    title: "Energy & Utilities",
    description: "Smart grid solutions and renewable energy management platforms.",
    icon: "Zap",
    services: ["Digital Transformation", "Cloud Solutions", "IT Consulting"]
  }
];

export const processSteps: ProcessStep[] = [
  {
    id: "1",
    step: 1,
    title: "Discovery & Strategy",
    description: "We deep-dive into your business, goals, and challenges to create a tailored strategy.",
    icon: "Search"
  },
  {
    id: "2",
    step: 2,
    title: "Design & Architecture",
    description: "Our experts design the solution architecture and user experience for optimal results.",
    icon: "PenTool"
  },
  {
    id: "3",
    step: 3,
    title: "Development & Iteration",
    description: "We build your solution using agile methodologies with continuous feedback loops.",
    icon: "Code2"
  },
  {
    id: "4",
    step: 4,
    title: "Testing & Quality Assurance",
    description: "Rigorous testing ensures your solution is reliable, secure, and performs flawlessly.",
    icon: "CheckCircle2"
  },
  {
    id: "5",
    step: 5,
    title: "Deployment & Launch",
    description: "We handle the rollout, ensuring a smooth transition and minimal disruption to your operations.",
    icon: "Rocket"
  },
  {
    id: "6",
    step: 6,
    title: "Support & Optimization",
    description: "Ongoing monitoring, support, and optimization to ensure continued success and growth.",
    icon: "HeartHandshake"
  }
];

export const faqs: FAQ[] = [
  {
    id: "1",
    question: "What services does your company offer?",
    answer: "We offer a comprehensive range of technology services including digital transformation, software development, cloud solutions, cybersecurity, data analytics, UI/UX design, IT consulting, and managed IT services. Each service is tailored to meet your specific business needs and objectives.",
    category: "General"
  },
  {
    id: "2",
    question: "How do you approach a new project?",
    answer: "We follow a proven six-phase process: Discovery & Strategy, Design & Architecture, Development & Iteration, Testing & QA, Deployment & Launch, and Support & Optimization. This ensures we deliver high-quality solutions that meet your business goals on time and within budget.",
    category: "Process"
  },
  {
    id: "3",
    question: "What industries do you serve?",
    answer: "We serve a wide range of industries including financial services, healthcare, manufacturing, logistics & supply chain, retail & e-commerce, energy & utilities, government, education, and more. Our team has deep domain expertise across multiple sectors.",
    category: "General"
  },
  {
    id: "4",
    question: "How long does a typical project take?",
    answer: "Project timelines vary based on complexity and scope. A typical digital transformation project can take 3-12 months, while individual software applications might be delivered in 2-6 months. We'll provide a detailed timeline during our initial consultation.",
    category: "Process"
  },
  {
    id: "5",
    question: "What technology stack do you use?",
    answer: "We're technology-agnostic and choose the best tools for each project. Our expertise spans React, Next.js, Node.js, Python, Go, AWS, Google Cloud, Azure, PostgreSQL, MongoDB, TensorFlow, and many more modern technologies.",
    category: "General"
  },
  {
    id: "6",
    question: "Do you provide ongoing support after launch?",
    answer: "Yes, we offer comprehensive managed IT services and ongoing support packages. Our team provides 24/7 monitoring, regular updates, security patches, performance optimization, and dedicated support to ensure your solution continues to perform at its best.",
    category: "Support"
  },
  {
    id: "7",
    question: "How do you ensure project security?",
    answer: "Security is built into every phase of our development process. We follow industry best practices including secure coding standards, regular security audits, penetration testing, data encryption, and compliance with relevant regulations (GDPR, HIPAA, SOC 2, etc.).",
    category: "Security"
  },
  {
    id: "8",
    question: "What is your pricing model?",
    answer: "We offer flexible pricing models including fixed-price for well-defined projects, time & materials for ongoing work, and retainer-based arrangements for continuous support. We'll work with you to find the model that best fits your needs and budget.",
    category: "General"
  },
  {
    id: "9",
    question: "Can you work with our existing systems?",
    answer: "Absolutely. We specialize in integrating with existing systems and legacy infrastructure. Our team will assess your current technology stack and develop a migration or integration strategy that minimizes disruption to your operations.",
    category: "Process"
  },
  {
    id: "10",
    question: "How do you measure project success?",
    answer: "We define clear KPIs and success metrics at the start of each project. These typically include performance indicators, user adoption rates, ROI metrics, and business outcome measurements. We provide regular reporting and dashboards to track progress against these goals.",
    category: "Process"
  }
];

export const careers: Career[] = [
  {
    id: "1",
    title: "Senior Software Engineer",
    department: "Engineering",
    location: "Dhaka, Bangladesh",
    type: "Full-time",
    description: "We're looking for a senior software engineer to join our growing team. You'll work on challenging projects using modern technologies and help architect scalable solutions for our clients.",
    requirements: [
      "5+ years of software development experience",
      "Expertise in React, TypeScript, and Node.js",
      "Experience with cloud platforms (AWS/GCP/Azure)",
      "Strong understanding of software architecture patterns",
      "Excellent problem-solving and communication skills"
    ],
    benefits: [
      "Competitive salary and equity package",
      "Health, dental, and vision insurance",
      "Flexible remote work policy",
      "Annual learning & development budget",
      "401(k) matching program"
    ]
  },
  {
    id: "2",
    title: "UX/UI Designer",
    department: "Design",
    location: "Narayanganj, Bangladesh",
    type: "Full-time",
    description: "Join our design team to create beautiful, intuitive digital experiences. You'll work closely with clients and developers to bring innovative products to life.",
    requirements: [
      "3+ years of UX/UI design experience",
      "Proficiency in Figma and design systems",
      "Strong portfolio demonstrating user-centered design",
      "Experience with design thinking methodologies",
      "Understanding of accessibility standards"
    ],
    benefits: [
      "Competitive salary",
      "Health and wellness benefits",
      "Creative work environment",
      "Latest design tools and equipment",
      "Professional development opportunities"
    ]
  },
  {
    id: "3",
    title: "Cloud Infrastructure Engineer",
    department: "Engineering",
    location: "Remote",
    type: "Remote",
    description: "We need a cloud infrastructure expert to help design, implement, and manage our clients' cloud environments. You'll work with cutting-edge cloud technologies.",
    requirements: [
      "4+ years of cloud engineering experience",
      "AWS/Azure/GCP certification preferred",
      "Experience with Terraform and Kubernetes",
      "Strong scripting skills (Python, Bash)",
      "Knowledge of networking and security best practices"
    ],
    benefits: [
      "Fully remote position",
      "Competitive compensation",
      "Home office stipend",
      "Flexible working hours",
      "Annual team retreats"
    ]
  },
  {
    id: "4",
    title: "Data Scientist",
    department: "Data & Analytics",
    location: "Dhaka, Bangladesh",
    type: "Full-time",
    description: "Join our data team to build machine learning models and analytics solutions that drive business value for our clients across various industries.",
    requirements: [
      "MS/PhD in Computer Science, Statistics, or related field",
      "Experience with Python, TensorFlow, and PyTorch",
      "Strong background in statistical analysis",
      "Experience with big data technologies",
      "Published research or patents is a plus"
    ],
    benefits: [
      "Competitive salary and equity",
      "Research publication support",
      "Conference attendance budget",
      "Flexible work arrangements",
      "Comprehensive benefits package"
    ]
  },
  {
    id: "5",
    title: "Cybersecurity Analyst",
    department: "Security",
    location: "Ashuganj, Bangladesh",
    type: "Full-time",
    description: "Protect our clients' digital assets as a cybersecurity analyst. You'll perform security assessments, implement security measures, and respond to incidents.",
    requirements: [
      "3+ years in cybersecurity",
      "CISSP, CEH, or equivalent certification",
      "Experience with SIEM tools and threat detection",
      "Knowledge of compliance frameworks (SOC 2, HIPAA, GDPR)",
      "Incident response experience"
    ],
    benefits: [
      "Competitive salary",
      "Certification support",
      "On-call compensation",
      "Health and dental insurance",
      "Career growth opportunities"
    ]
  },
  {
    id: "6",
    title: "Project Manager",
    department: "Operations",
    location: "Dhaka, Bangladesh",
    type: "Full-time",
    description: "Lead complex technology projects from inception to delivery. You'll coordinate cross-functional teams and ensure projects are delivered on time and within budget.",
    requirements: [
      "5+ years of project management experience",
      "PMP or Agile certification preferred",
      "Experience managing software development projects",
      "Excellent stakeholder management skills",
      "Proficiency in project management tools"
    ],
    benefits: [
      "Competitive salary",
      "Performance bonuses",
      "Flexible work policy",
      "Professional development budget",
      "Comprehensive benefits"
    ]
  }
];
