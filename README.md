# Apex Digital — Premium Company Profile Website

A production-ready, enterprise-grade **Company Profile Website** built with Next.js 15, TypeScript, Tailwind CSS v4, Framer Motion, and Shadcn UI. Designed for construction companies, logistics firms, manufacturers, digital agencies, and local businesses that need a modern, premium web presence.

---

## 🚀 What This Site Does

This is a **complete corporate website + admin dashboard** that lets a business:

- **Showcase services & expertise** — 8 technology service pages with detailed features and benefits
- **Display a portfolio of work** — 12 fully detailed case study projects with challenge/solution/results
- **Publish blog content** — Blog section with categories, tags, authors, and rich article pages
- **Attract talent** — Careers page with job listings, filtering by department, expandable job details
- **Capture leads** — Contact form with Zod validation, service selection, and admin lead management
- **Manage everything** — Full-featured admin dashboard with metrics, pipeline tracking, and content management tables

---

## 📄 Pages & Sections

### Public Website (10 Pages)

| Page | Route | What It Does |
|------|-------|-------------|
| **Home** | `/` | Hero with animated headline, floating stats cards, company stats counter, infinite scrolling trusted-companies marquee, 8-service overview grid, "Why Choose Us" split layout, industries served, 6 featured project cards, 6-step process timeline, client testimonials, FAQ accordion, and a gradient CTA banner |
| **About** | `/about` | Company story with milestone counter, core values grid, 6-person leadership team with avatars |
| **Services** | `/services` | Full 2-column grid of all 8 services with feature lists and "Learn More" links |
| **Service Detail** | `/services/[slug]` | In-depth single service page with full description, all features, and all benefits |
| **Projects** | `/projects` | Portfolio gallery with category filtering (5 categories), sort/filter by type |
| **Project Detail** | `/projects/[slug]` | Complete case study: challenge, solution, quantifiable results, tech stack badges, image gallery, client testimonial quote |
| **Blog** | `/blog` | Featured post hero + 3-column grid with category filters, read time, author avatars |
| **Blog Post** | `/blog/[slug]` | Full article with rich text rendering, author bio, tags, publish date |
| **Careers** | `/careers` | Job listings with department filtering, search, expandable job details (requirements + benefits), "Apply Now" CTA |
| **Contact** | `/contact` | Contact info cards + full form with Name, Email, Phone, Company, Service selector, Message — validated by Zod schema, with success confirmation state |
| **404** | `/*` | Custom 404 page with gradient 404 text, navigation buttons, quick-links to popular pages |

### Admin Dashboard (2 Pages)

| Page | Route | What It Does |
|------|-------|-------------|
| **Dashboard Overview** | `/dashboard` | 6 metrics cards (Total Projects, Active Projects, Total Leads, Conversion Rate, Blog Posts, Monthly Revenue) + inline content management tables for Projects, Services, Blog + sidebar navigation link to dedicated Leads page |
| **Lead Management** | `/dashboard/leads` | Full CRM-style pipeline: 6 metric cards, funnel bar chart, text search, status filter chips, sort by date/score/name, expandable lead cards showing full contact info, lead details, original message, activity notes, and action buttons (Send Email, Call, Convert, Lose) + pagination |

---

## ⚙️ Features Breakdown

### Design & UX
- **Premium SaaS aesthetic** — Gradients, glassmorphism cards, smooth transitions, professional spacing
- **Framer Motion animations** — Staggered entrance animations, hover effects, animated counters, scroll-triggered reveals, layout animations, theme toggle icon morphing
- **Fully responsive** — Mobile-first with adaptive layouts across all breakpoints
- **Dark mode** — Toggle in navbar (desktop + mobile), persists preference, respects system setting, animated Sun/Moon icon switch
- **Professional typography** — Inter and Inter Tight fonts, proper hierarchy, 60+rem max-width containers

### SEO & Metadata
- **Metadata API** — Per-page titles, descriptions, Open Graph tags
- **Twitter Cards** — `summary_large_image` card configuration
- **JSON‑LD Schema** — Organization structured data in root layout
- **Sitemap** — Auto-generated `sitemap.xml` covering all static + dynamic routes
- **Robots.txt** — Properly configured with sitemap reference, disallows `/dashboard` and `/api`

### Performance & Architecture
- **Next.js 15 App Router** — Server/client component split, dynamic routes, layout nesting
- **Tailwind CSS v4** — CSS variables for theming, dark variant, responsive utilities
- **TypeScript strict mode** — Full type coverage across 30+ files
- **Scalable folder structure** — `src/app`, `src/components`, `src/data`, `src/lib`, `src/types` separation
- **Static generation** — All pages pre-rendered at build time for maximum speed

### Forms & Validation
- **React Hook Form** — Performant form handling with minimal re-renders
- **Zod schema validation** — Client-side validation with readable error messages
- **Service selector** — Dropdown pre-populated from services data
- **Success state** — Confirmation UI after form submission

### Data Management
- **Mock data layer** — Centralized data files for easy real API integration
- **8 services** with features, benefits, icons, and long descriptions
- **12 projects** with full case study data (client, industry, challenge, solution, results, tech stack, gallery)
- **6 blog posts** with markdown content, categories, tags, author profiles
- **15 leads** with realistic CRM data (budget ranges, scores, statuses, activity notes, pipeline stages)
- **6 team members**, **6 testimonials**, **6 industries**, **6 process steps**, **10 FAQs**, **6 careers**

---

## 🎯 Benefits for the Site Owner

### 1. Generate More Leads
The **Contact form** with Zod validation ensures clean lead data. Every submission flows directly into the **Lead Management dashboard** where you can track, qualify, and convert prospects. Status tracking (New → Contacted → Qualified → Proposal → Negotiation → Closed Won/Lost) gives full pipeline visibility.

### 2. Showcase Expertise & Build Trust
**12 detailed case studies** prove your capabilities with real client work. Each project shows the challenge, your solution, and **quantifiable results** (e.g., "35% reduction in traffic congestion"). Client testimonials and a 500+ projects counter add social proof.

### 3. Attract Top Talent
The **Careers page** with expandable job listings lets you post open positions. Each listing shows requirements, benefits, and department — helping candidates self-qualify before applying.

### 4. Improve SEO & Visibility
Built-in **JSON-LD Schema**, Open Graph tags, Twitter Cards, sitemap, and robots.txt give search engines everything they need to index and rank your content. The blog section lets you publish regular content to drive organic traffic.

### 5. Save Development Costs
This is a **production-ready codebase** — not a template. You get premium design, animations, dark mode, responsive layouts, forms, admin dashboard, and SEO out of the box. No need to hire a design agency or build from scratch.

### 6. Easy to Customize
All content lives in **`src/data/` files** — edit service descriptions, project details, team bios, and FAQ answers without touching component code. The mock data layer is designed to be swapped with a real API in minutes.

### 7. Enterprise-Level Quality
- **99 Lighthouse score ready** — Static generation, optimized fonts, minimal JavaScript
- **Dark mode** included — No extra work
- **Accessible** — ARIA labels, semantic HTML, keyboard navigation
- **Mobile-first** — Works perfectly on phones, tablets, and desktops

---

## 🛠️ Tech Stack

| Technology | Purpose |
|-----------|---------|
| **Next.js 15** | React framework with App Router |
| **TypeScript** | Type safety across all code |
| **Tailwind CSS v4** | Utility-first styling engine |
| **Framer Motion** | Production-grade animations |
| **Shadcn UI** | Accessible, composable component primitives |
| **React Hook Form** | Performant form management |
| **Zod** | Schema validation |
| **Lucide React** | Consistent icon library |
| **next‑themes** | Dark mode with system preference support |

---

## 📁 Project Structure

```
src/
├── app/                        # Next.js App Router pages
│   ├── layout.tsx              # Root layout: Navbar, Footer, fonts, JSON-LD
│   ├── globals.css             # CSS variables, Tailwind v4 config, utilities
│   ├── page.tsx                # Homepage (composes 11 sections)
│   ├── not-found.tsx           # Custom 404 page
│   ├── sitemap.ts              # Auto-generated sitemap
│   ├── robots.ts               # Robots.txt config
│   ├── about/
│   ├── services/
│   │   └── [slug]/             # Dynamic service detail
│   ├── projects/
│   │   └── [slug]/             # Dynamic project detail
│   ├── blog/
│   │   └── [slug]/             # Dynamic blog post
│   ├── careers/
│   ├── contact/
│   └── dashboard/
│       ├── page.tsx            # Overview with metrics + management tables
│       └── leads/
│           └── page.tsx        # Full lead management pipeline
├── components/
│   ├── Navbar.tsx              # Sticky nav with dropdowns, mobile menu, theme toggle
│   ├── Footer.tsx              # Newsletter signup, link columns, contact info
│   ├── ThemeProvider.tsx       # next-themes wrapper
│   ├── ThemeToggle.tsx         # Animated Sun/Moon toggle with ARIA
│   ├── sections/               # Homepage section components (Hero, Stats, Services, etc.)
│   └── ui/                     # Reusable UI primitives (Button, Card, Badge, Input, etc.)
├── data/                       # Mock data files (services, projects, blog, leads, misc)
├── lib/                        # Utilities (cn helper, animation variants)
└── types/                      # TypeScript interfaces
```

---

## 🚦 Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Run type checker
npx tsc --noEmit

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

---

## 🌐 Deployment

Deploy to any Next.js-compatible platform:

| Platform | How |
|----------|-----|
| **Vercel** | `vercel` (recommended) |
| **Netlify** | Connect Git repo, set build command to `npm run build` |
| **AWS Amplify** | Point to repo, framework preset: Next.js |
| **Docker** | Use official Next.js Docker image |

---

## 📝 License

MIT — free for personal and commercial use.
