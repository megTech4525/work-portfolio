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
  siteUrl: "https://yourdomain.com", // TODO: used for SEO / Open Graph
  available: true,
  availability: "Open to senior engineering & technical leadership roles",

  headline: "I build fast, reliable products — from the Go backend to the pixel.",
  intro:
    "CTO at Kralis.app. I design backend systems in Go, build product interfaces with React and Next.js, and model data in PostgreSQL. I care about simple architecture, measurable performance, and shipping.",

  about: [
    "I've spent the last five years building for the web with React, Next.js and PostgreSQL, and the last three writing production Go. That mix means I'm comfortable owning a feature end to end: the schema, the API, and the interface people actually touch.",
    "As CTO at Kralis.app I set technical direction, make architecture calls, and help the team ship quickly without piling up debt. Alongside that, I work as a frontend developer at Zempaa, where I keep a sharp eye on UI detail and performance.",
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
        "Own the technical vision, architecture and engineering execution for the Kralis platform.",
      highlights: [
        // TODO: replace with concrete outcomes (numbers help a lot)
        "Designed the platform architecture: Go services backed by PostgreSQL, with a Next.js frontend.",
        "Lead engineering priorities, code review standards and release process.",
        "Partner with product and leadership to turn roadmap goals into shippable technical plans.",
      ],
      stack: ["Go", "Python", "Next.js", "React", "PostgreSQL", "TypeScript"],
    },
    {
      role: "Frontend Developer",
      company: "Zempaa",
      period: "2024 — Present",
      summary:
        "Built and maintained customer-facing interfaces with React and Next.js.",
      highlights: [
        // TODO: replace with concrete outcomes
        "Shipped responsive, accessible UI features from design to production.",
        "Built reusable components to keep the product consistent and fast to extend.",
        "Worked closely with backend engineers on API contracts and data flow.",
      ],
      stack: ["React", "Next.js", "TypeScript", "CSS"],
    },
    // TODO: add earlier roles here (the "etc.")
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
        "The platform I lead as CTO. TODO: one or two sentences on what it does and who it serves.",
      stack: ["Go", "Next.js", "PostgreSQL"],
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
