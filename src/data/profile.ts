// ─────────────────────────────────────────────────────────────
//  All site content lives here. Edit this file — no component
//  changes needed. Items marked TODO are placeholders.
// ─────────────────────────────────────────────────────────────

export type Experience = {
  role: string;
  company: string;
  url?: string;
  period: string;
  summary: string;
  highlights: string[];
  stack: string[];
};

export type Project = {
  name: string;
  description: string;
  stack: string[];
  url?: string;
  repo?: string;
};

export const profile = {
  name: "EZEMA CHRISTIAN",
  title: "Software Engineer · Go, Python, React, Next.js & PostgreSQL",
  location: "Nigeria",
  email: "chrisebube18@gmail.com",
  resumeUrl: "", // TODO: drop resume.pdf into /public and set to "/resume.pdf"
  siteUrl: "https://work-portfolio-five-psi.vercel.app",
  available: true,
  availability: "Open to senior engineering & technical leadership roles",

  headline: "I build fast, reliable products — from the Go backend to the pixel.",
  intro:
    "CTO at Kralis.app, a school management platform used by 60+ schools. I design backend systems in Go, build product interfaces with React and Next.js, and model data in PostgreSQL. I also deliver private, confidential projects for companies and founders. I care about simple architecture, measurable performance, and shipping.",

  about: [
    "I've spent the last five years building for the web with React, Next.js and PostgreSQL, and the last three writing production Go. That mix means I'm comfortable owning a feature end to end: the schema, the API, and the interface people actually touch.",
    "As CTO at Kralis.app I lead the engineering behind a school platform that brings results, tests, learning, live classes, attendance, fees and parent communication into one workspace for 14,000+ students. Alongside that, I work as a frontend developer at Zempaa, an e-commerce platform, where I keep a sharp eye on UI detail and performance.",
    "Beyond my full-time roles, I've built and shipped a range of private projects for companies, startups and individual clients across different industries — from backend services and APIs to complete web products. Most are under confidentiality agreements, so they don't appear here, but I'm happy to talk through the work and the engineering behind it.",
    "I like small, well-understood systems, typed boundaries between services, and databases that are designed rather than accumulated.",
  ],

  socials: [
    { label: "GitHub", href: "https://github.com/megTech4525" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/bube-chris-b75872376/" },  ],

  stats: [
    { value: "5+", label: "years React & Next.js" },
    { value: "5+", label: "years PostgreSQL" },
    { value: "3+", label: "years Go in production" },
    { value: "CTO", label: "at Kralis.app" },
  ],

  experience: [
    {
      role: "Chief Technology Officer",
      company: "Kralis.app",
      url: "https://kralis.app",
      period: "2023 — Present",
      summary:
        "Lead technology for Kralis, a smart school-management platform by Netrobase used by schools to run results, tests, learning, attendance, fees and communication in one place.",
      highlights: [
        "Scaled the platform to 60+ active schools, 14,000+ students and 700+ teaching staff.",
        "Shipped the Android and iOS apps, AI-generated CBT tests and AI-assisted LMS course creation.",
        "Delivered live video classrooms with recordings, screen sharing and persistent collaborative whiteboards, plus geofenced attendance.",
        "Integrated online fee payments and the Klapp school-communication platform; own architecture, code review and release process.",
      ],
      stack: ["Go", "Python", "Next.js", "React", "PostgreSQL", "TypeScript"],
    },
    {
      role: "Frontend Developer",
      company: "Zempaa",
      period: "2024 — Present",
      summary:
        "Build and maintain the customer-facing shopping experience for Zempaa (\"Shop Now. Spend Less.\"), an e-commerce platform, with React and Next.js.",
      highlights: [
        "Shipped responsive, accessible UI features from design to production.",
        "Built reusable components to keep the product consistent and fast to extend.",
        "Worked closely with backend engineers on API contracts and data flow.",
      ],
      stack: ["React", "Next.js", "TypeScript", "CSS"],
    },
    {
      role: "Independent Software Engineer",
      company: "Private clients",
      period: "2022 — Present",
      summary:
        "Design and build software for companies, startups and individuals under confidentiality agreements. Client names and projects can't be listed publicly.",
      highlights: [
        "Deliver end-to-end products: requirements, architecture, backend, frontend, deployment and handover.",
        "Build Go and Node.js APIs and services backed by PostgreSQL, with React and Next.js frontends.",
        "Work directly with founders and stakeholders to scope work, set milestones and ship on time.",
        "Treat security, performance and maintainability as part of every delivery, not an afterthought.",
      ],
      stack: ["Go", "Python", "Next.js", "React", "PostgreSQL", "TypeScript"],
    },
  ] satisfies Experience[],

  skills: [
    {
      group: "Backend",
      items: ["Go", "Python", "REST & gRPC APIs", "Concurrency", "Microservices", "Auth & security"],
    },
    {
      group: "Frontend",
      items: ["React", "Next.js", "TypeScript", "Server Components", "Performance & a11y"],
    },
    {
      group: "Data",
      items: ["PostgreSQL", "Schema design", "Query optimisation", "Migrations", "Indexing"],
    },
    {
      group: "Leadership",
      items: ["Architecture", "Technical strategy", "Hiring & mentoring", "Code review", "Delivery"],
    },
  ],

  projects: [
    {
      name: "Kralis.app",
      description:
        "Smart school-management platform I lead as CTO: results and report cards, AI-powered CBT, an LMS, live video classrooms with whiteboards, geofenced attendance, fee payments and parent communication. Used by 60+ schools and 14,000+ students, on web, Android and iOS.",
      stack: ["Go", "Next.js", "PostgreSQL", "AI", "Mobile"],
      url: "https://kralis.app",
    },
    // ── Frontend / full-stack projects (live demos) ──
    {
      name: "Alan News",
      description:
        "AI voice-assistant news app. Ask for headlines by topic, source or keyword, and it reads articles aloud and answers follow-up voice commands.",
      stack: ["React", "Material UI", "Alan AI", "News API"],
      url: "https://alannnews.netlify.app/",
    },
    {
      name: "Disney+ Clone",
      description:
        "Streaming-platform clone with authentication and browsable collections for Disney, Pixar, Marvel, Star Wars and National Geographic, backed by Firebase.",
      stack: ["React", "Styled Components", "Firebase"],
      url: "https://disney-clone-plus-d1c72.web.app",
    },
    {
      name: "Hoo Bank",
      description:
        "Modern, fully responsive landing page for a banking and payments product, focused on clean layout and polished UI.",
      stack: ["React", "Tailwind CSS"],
      url: "https://hoo-bank-app-ui.netlify.app",
    },
    {
      name: "Fortune Webstore",
      description:
        "Full e-commerce store with a Sanity CMS product catalogue, Stripe checkout and shipping, personalised recommendations, dynamic pricing and automated inventory.",
      stack: ["Next.js", "Sanity", "Stripe", "CSS"],
    },
    {
      name: "Expense Mate",
      description:
        "Budget and expense tracker that lets you log transactions by voice and shows spending broken down in charts.",
      stack: ["React", "Material UI", "Speechly"],
    },
    {
      name: "CryptoKet",
      description:
        "NFT marketplace where artists mint and sell work and collectors buy it, with smart contracts in Solidity and a React frontend connected through Ethers.js.",
      stack: ["React", "Solidity", "Ethers.js"],
    },
    // ── Go projects from github.com/megTech4525 ──
    {
      name: "streamgate",
      description:
        "Auth and control layer for a self-hosted MediaMTX live-streaming server. Handles accounts, secret stream keys with separate public playback IDs, MediaMTX's publish-authorization callback, and keeps live/offline status in sync.",
      stack: ["Go", "Gin", "PostgreSQL", "JWT", "MediaMTX"],
      repo: "https://github.com/megTech4525/streamingserver",
    },
    {
      name: "ShopIn Server",
      description:
        "Backend for a marketplace with client, shop and rider roles. Role-based JWT auth, bcrypt passwords, E.164 phone normalisation, and a per-IP rate limiter on signup and login that is unit-tested.",
      stack: ["Go", "Gin", "PostgreSQL", "sqlx", "JWT"],
      repo: "https://github.com/megTech4525/ShopIn-Server",
    },
    {
      name: "Site Uptime Monitor",
      description:
        "Concurrent uptime checker: a worker pool of goroutines probes sites over channels with per-request and global context timeouts, reporting status codes and latency.",
      stack: ["Go", "Goroutines", "Channels", "Gin"],
      repo: "https://github.com/megTech4525/Site-uptime-monitor",
    },
    {
      name: "Web Scraper",
      description:
        "Polite scraper with a reusable fetcher that applies a separate token-bucket rate limit to each host, sets a custom User-Agent and parses pages with goquery.",
      stack: ["Go", "goquery", "x/time/rate"],
      repo: "https://github.com/megTech4525/webscrapper",
    },
    {
      name: "Blog API",
      description:
        "REST API for a blog with user registration, login and post updates and deletes behind JWT middleware, backed by versioned PostgreSQL migrations.",
      stack: ["Go", "Gin", "PostgreSQL", "JWT"],
      repo: "https://github.com/megTech4525/blog_Api",
    },
    {
      name: "JWT Secret Generator",
      description:
        "Tiny CLI that generates a cryptographically secure 256-bit, base64-encoded signing secret with crypto/rand.",
      stack: ["Go", "crypto/rand"],
      repo: "https://github.com/megTech4525/jwtsecret-generator",
    },
  ] satisfies Project[],
};
