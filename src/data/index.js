// Single source of truth. Every claim here comes from Shashi's CV or from projects he has built.
// Nothing is estimated: no invented scores, ratings, testimonials or follow-up numbers.

export const SITE = {
  name: "Shashi Shekhar Dixit",
  email: "Shashishekhard085@gmail.com",
  phone: "+91-6307475762",
  location: "Lucknow, Uttar Pradesh, India",
  cv: "/Shashi_Shekhar_Dixit_CV.pdf",
  links: {
    github: "https://github.com/ShashiShekharDixit",
    linkedin: "https://www.linkedin.com/in/shashi-shekhar-dixit-266aa825a/",
    leetcode: "https://leetcode.com/u/ShashiSDixit20/",
    gfg: "https://www.geeksforgeeks.org/user/shashisdixit80/",
  },
};

export const NAV_LINKS = ["about", "projects", "now", "skills", "experience", "contact"];

export const HERO_STATS = [
  { num: "5", label: "Flagship Projects" },
  { num: "2", label: "Work Roles" },
  { num: "3", label: "Backend Stacks" },
  { num: "2025", label: "B.Tech IT" },
];

export const MARQUEE_ITEMS = [
  "React", "TypeScript", "FastAPI", "Node.js", "Spring Boot", "Vue 3",
  "PostgreSQL", "Docker", "Three.js", "Redis", "MongoDB", "Next.js",
  "AI Agents", "RAG", "REST APIs", "Python",
];

export const HIGHLIGHTS = [
  { icon: "🎓", label: "Degree", val: "B.Tech IT · 2025" },
  { icon: "📍", label: "Location", val: "Lucknow, UP" },
  { icon: "🧱", label: "Builds", val: "Full-stack + AI agents" },
  { icon: "🟢", label: "Status", val: "Open to roles" },
];

export const TERMINAL_LINES = [
  { prompt: "~/ssd $", cmd: "whoami" },
  { out: "Shashi Shekhar Dixit — full-stack developer" },
  { prompt: "~/ssd $", cmd: "ls projects/" },
  { out: "forge/  cold-storage-erp/  financeflow/  buildmart-ai/  portfolio/" },
  { prompt: "~/ssd $", cmd: "cat stack.txt" },
  { out: "react · vue · typescript · fastapi · node · spring-boot · postgres · docker" },
  { prompt: "~/ssd $", cmd: "cat now.txt" },
  { out: "shipping a cold-storage ERP for Indian potato cold stores" },
  { prompt: "~/ssd $", cmd: "_", blink: true },
];

export const NOW = {
  updated: "Dec 2026",
  building: [
    { title: "Cold Storage ERP", text: "Operations software for potato cold stores: booking, tokens, bardana inventory, farmer loans, aamad, khata, nikasi and gate pass, daybook." },
    { title: "Forge, hardening", text: "Resilience and deploy-readiness for the agent platform: streaming, concurrency limits, health checks, Docker + HTTPS." },
  ],
  exploring: ["Desktop apps with Tauri / Electron", "Job queues with BullMQ + Redis", "Thermal-printer (ESC/POS) and weighbridge integrations", "Observability: logs, metrics, request tracing"],
};

export const EXPERIENCES = [
  {
    year: "Jun 2025 – Present",
    role: "Freelancer",
    company: "Self-employed — Lucknow, UP",
    points: [
      "Design and build full-stack web products end to end: React/Vue frontends, FastAPI, Node.js and Spring Boot backends, PostgreSQL and MongoDB.",
      "Recent work includes Forge (AI agent platform) and a Cold Storage ERP for Indian potato cold stores.",
      "Own the full lifecycle: authentication, databases, Docker deployment and documentation.",
    ],
    tags: ["React", "FastAPI", "Node.js", "PostgreSQL", "Docker"],
    color: "lime",
  },
  {
    year: "Dec 2023 – Apr 2024",
    role: "Web Developer",
    company: "My CTO Innovations — Ghaziabad, UP",
    points: [
      "Developed responsive web pages and interactive user interfaces using React.js and Node.js.",
      "Applied Tailwind CSS and Bootstrap for consistent, mobile-first designs across projects.",
      "Learned new frameworks to maintain and upgrade live production websites.",
    ],
    tags: ["React.js", "Node.js", "Tailwind CSS", "Bootstrap"],
    color: "orange",
  },
];

// links: only rendered when a real URL exists. Add `demo` / `repo` per project when you publish them.
export const PROJECTS = [
  {
    id: "forge",
    shots: [], // add images: { src: "/shots/forge-1.png", alt: "…", note: "optional caption" }
    study: { problem: "Coding agents need more than a chat box: streaming, isolation and limits that hold under load.", built: "Streaming agent loop with a Stop button, Solo/Team modes, RAG over uploaded documents, a code sandbox, server-side sessions, MFA and Postgres row-level security.", hard: "A concurrent load test exposed database-pool exhaustion under parallel streaming chats. I fixed it and re-ran the test before shipping.", result: "38 automated tests, 8 agent tools, 25 concurrent chats load-tested, Docker + HTTPS deploy path." },
    num: "01",
    featured: true,
    status: "Built · Dockerised",
    title: "Forge — AI Agent Platform",
    desc: "A multi-user coding-agent platform. Streams answers token by token with a Stop button, runs Solo or Team (multi-agent) modes, answers from your own documents with RAG, and executes code in a sandbox. Built security-first: server-side sessions, MFA, CSRF, Postgres row-level security, per-user isolation.",
    tags: ["FastAPI", "React", "TypeScript", "PostgreSQL", "Docker", "SSE", "RAG"],
    metrics: [
      { val: "38", label: "Automated tests" },
      { val: "8", label: "Agent tools" },
      { val: "25", label: "Concurrent chats load-tested" },
    ],
  },
  {
    id: "erp",
    shots: [], // add images: { src: "/shots/erp-1.png", alt: "…", note: "optional caption" }
    study: { problem: "Cold stores in India still run on registers and Excel, with huge seasonal volume.", built: "Booking, tokens, bardana inventory, farmer loans, aamad, khata, nikasi with gate pass, daybook and reports as 8 modules, designed for desktop use and thermal printing.", hard: "Modelling the real workflow (lots, khata balances, gate passes) so the numbers reconcile at the daybook.", result: "In development; target is one crore bags and hundreds of farmers at once." },
    num: "02",
    status: "In development",
    title: "Cold Storage ERP",
    desc: "Operations software for agricultural cold stores in India — pre-season booking, tokens and defaulters, bardana inventory, farmer loans, aamad (intake), kisan and vyapari khata, nikasi with gate pass, daybook and reports. Designed for lakhs of bags and hundreds of farmers at once.",
    tags: ["React", "TypeScript", "PostgreSQL", "Desktop", "ESC/POS"],
    metrics: [
      { val: "8", label: "Modules" },
      { val: "1 cr", label: "Bag target" },
    ],
  },
  {
    id: "financeflow",
    shots: [], // add images: { src: "/shots/financeflow-1.png", alt: "…", note: "optional caption" }
    study: { problem: "Small Indian businesses need correct GST invoices without a heavyweight accounting suite.", built: "A hand-written GST engine (CGST+SGST and IGST, all four slabs), printable invoices, a GSTR-1 style register and a BOQ estimator that becomes an invoice in one click.", hard: "Getting intra-state vs inter-state tax splits and rounding right without a library.", result: "12 full-stack views and 8 API route groups on Vue 3, Express and MongoDB." },
    num: "03",
    status: "Built",
    title: "FinanceFlow",
    desc: "Multi-user finance platform with a hand-written Indian GST engine (CGST+SGST and IGST, all four slabs), printable GST invoices, a GSTR-1 style register, and a Construction BOQ estimator that converts to an invoice in one click.",
    tags: ["Vue 3", "TypeScript", "Pinia", "Node.js", "Express", "MongoDB", "JWT"],
    metrics: [
      { val: "4", label: "GST slabs" },
      { val: "12", label: "Full-stack views" },
      { val: "8", label: "API route groups" },
    ],
  },
  {
    id: "buildmart",
    shots: [], // add images: { src: "/shots/buildmart-1.png", alt: "…", note: "optional caption" }
    study: { problem: "Construction-materials buying is fragmented and price-opaque.", built: "Spring Boot API with Redis-cached catalogue, GPT-4 powered search, recommendations and price estimates, and a React + MUI frontend.", hard: "Refactoring a large Java codebase: 56 files cleaned up and 81+ compile errors resolved.", result: "A working B2B marketplace stack, Dockerised." },
    num: "04",
    status: "Built",
    title: "BuildMart AI",
    desc: "B2B construction-materials marketplace for the Indian market with a Spring Boot backend, GPT-4 powered search, recommendations and price estimates, Redis-cached catalogue, and a dark glassmorphism React frontend.",
    tags: ["Spring Boot", "React", "Redux Toolkit", "MUI", "MySQL", "Redis", "Docker"],
    metrics: [
      { val: "56", label: "Java files refactored" },
      { val: "81+", label: "Compile errors resolved" },
    ],
  },
  {
    id: "portfolio3d",
    shots: [], // add images: { src: "/shots/portfolio3d-1.png", alt: "…", note: "optional caption" }
    study: { problem: "A portfolio should load fast and still feel alive.", built: "Lazy-loaded Three.js hero, five themes with a circular reveal, command palette, local Q&A assistant, self-hosted fonts.", hard: "Keeping 3D and motion polished while honouring reduced-motion and working without WebGL.", result: "Zero third-party UI libraries; no layout overflow from 390px to 1440px." },
    num: "05",
    status: "Live",
    title: "3D Portfolio (this site)",
    desc: "Brutalist-terminal portfolio with a lazy-loaded Three.js hero, command palette, keyboard navigation and a local Q&A assistant. Respects reduced-motion and works without WebGL.",
    tags: ["React", "Vite", "Three.js", "WebGL"],
    metrics: [
      { val: "0", label: "Third-party UI libs" },
      { val: "Ctrl+K", label: "Command palette" },
    ],
  },
];

export const EARLIER = [
  { title: "Sorting Visualizer", text: "Step-by-step algorithm animation with speed and array-size controls.", tags: ["Next.js", "TypeScript", "Algorithms"] },
  { title: "Vue 3 Cinematic Portfolio", text: "Raw-WebGL GLSL fluid-shader hero, custom cursor trail, scroll reveals and text-scramble, with no animation library.", tags: ["Vue 3", "TypeScript", "GLSL"] },
];

export const SKILL_GROUPS = [
  { id: "lang", label: "Languages", items: ["TypeScript", "JavaScript", "Python", "Java", "C / C++", "SQL", "HTML / CSS"] },
  { id: "front", label: "Frontend", items: ["React", "Next.js", "Vue 3", "Pinia", "Redux Toolkit", "Tailwind CSS", "Three.js / WebGL", "Framer Motion", "MUI"] },
  { id: "back", label: "Backend", items: ["FastAPI", "Node.js / Express", "Spring Boot", "REST design", "JWT & sessions", "SSE streaming", "SQLAlchemy / Alembic"] },
  { id: "data", label: "Data", items: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Pandas", "NumPy", "Data visualization"] },
  { id: "ops", label: "DevOps & Security", items: ["Docker / Compose", "nginx · Caddy", "GitHub Actions", "pytest", "Argon2 · MFA · CSRF", "Row-level security", "Git / GitHub"] },
  { id: "ai", label: "AI Systems", items: ["Agent loops & tool use", "RAG", "Multi-agent orchestration", "Prompt engineering", "LLM API integration"] },
];

export const PROFILES = [
  { emoji: "⚡", platform: "LeetCode", sub: "Problem solving", href: SITE.links.leetcode },
  { emoji: "🏆", platform: "GeeksforGeeks", sub: "Practice & articles", href: SITE.links.gfg },
  { emoji: "⌥", platform: "GitHub", sub: "Source & projects", href: SITE.links.github },
  { emoji: "in", platform: "LinkedIn", sub: "Professional profile", href: SITE.links.linkedin },
];

export const PRACTICES = [
  { index: "01", icon: "🛡️", title: "Security is a feature", desc: "Server-side sessions, CSRF, MFA, rate limits and row-level security were designed into Forge from the start, not bolted on." },
  { index: "02", icon: "🧪", title: "Tested, then trusted", desc: "Automated tests and a concurrent load test sit behind the agent platform. A bug found by the load test was fixed before shipping." },
  { index: "03", icon: "📦", title: "Ships like a product", desc: "Dockerised, health-checked, with HTTPS and backups configured. The goal is software someone else can run." },
  { index: "04", icon: "🇮🇳", title: "Built for Indian workflows", desc: "GST invoicing, construction BOQ, cold-storage khata and gate passes: tools shaped by how Indian businesses actually work." },
];

export const CHAT_SUGGESTIONS = ["What is Forge?", "Tech stack?", "Experience?", "How to contact?"];

// Local knowledge base for the on-page assistant (no API, no key, nothing leaves the browser).
export const KB = [
  { keys: ["forge", "agent", "platform", "ai agent"], a: "Forge is Shashi's multi-user AI agent platform (FastAPI + React/TypeScript). It streams answers, has Solo and Team modes, RAG over your documents, a code sandbox, MFA and Postgres row-level security. It has 38 automated tests." },
  { keys: ["cold", "erp", "potato", "storage", "bardana", "aamad"], a: "The Cold Storage ERP is in development: booking, tokens and defaulters, bardana inventory, farmer loans, aamad, khata, nikasi and gate pass, daybook and reports, for Indian potato cold stores." },
  { keys: ["finance", "gst", "invoice", "boq"], a: "FinanceFlow is a Vue 3 + Node/Express/MongoDB finance app with a hand-written GST engine (CGST+SGST / IGST, all four slabs), printable invoices, a GSTR-1 style register and a construction BOQ estimator." },
  { keys: ["buildmart", "marketplace", "spring", "gpt", "construction"], a: "BuildMart AI is a construction-materials marketplace: Spring Boot backend, React + MUI frontend, GPT-4 for search and recommendations, Redis caching and Docker." },
  { keys: ["stack", "skill", "tech", "technology", "language", "tools"], a: "Frontend: React, Next.js, Vue 3, TypeScript, Three.js. Backend: FastAPI, Node/Express, Spring Boot. Data: PostgreSQL, MySQL, MongoDB, Redis. DevOps: Docker, nginx/Caddy, GitHub Actions, pytest." },
  { keys: ["experience", "freelance", "cto", "work", "job"], a: "Freelance full-stack developer since June 2025, and earlier Web Developer at My CTO Innovations, Ghaziabad (Dec 2023 – Apr 2024)." },
  { keys: ["education", "degree", "college", "btech", "b.tech", "study"], a: "B.Tech in Information Technology, SRMCEM Lucknow, Dec 2021 – June 2025." },
  { keys: ["contact", "email", "hire", "reach", "phone", "linkedin"], a: `Email ${SITE.email} · ${SITE.phone}. LinkedIn and GitHub links are in the Contact section.` },
  { keys: ["cv", "resume", "download"], a: "Use the Download CV button in the Contact section, or press Ctrl+K and choose Download CV." },
  { keys: ["location", "where", "based", "lucknow"], a: "Based in Lucknow, Uttar Pradesh, India." },
  { keys: ["now", "currently", "building", "learning"], a: "Right now: building the Cold Storage ERP and hardening Forge. Exploring Tauri/Electron, BullMQ, ESC/POS printing and observability." },
  { keys: ["hello", "hi", "hey"], a: "Hi! Ask about a project, the tech stack, experience or how to get in touch." },
];

export const COMMANDS = [
  { id: "go-about", label: "Go to About", hint: "navigate", target: "about" },
  { id: "go-projects", label: "Go to Projects", hint: "navigate", target: "projects" },
  { id: "go-now", label: "Go to Now", hint: "navigate", target: "now" },
  { id: "go-skills", label: "Go to Skills", hint: "navigate", target: "skills" },
  { id: "go-exp", label: "Go to Experience", hint: "navigate", target: "experience" },
  { id: "go-contact", label: "Go to Contact", hint: "navigate", target: "contact" },
  { id: "cv", label: "Download CV", hint: "PDF", href: SITE.cv, download: true },
  { id: "mail", label: "Send an email", hint: SITE.email, href: `mailto:${SITE.email}` },
  { id: "copy", label: "Copy email address", hint: "clipboard", copy: SITE.email },
  { id: "th-terminal", label: "Theme: Cobalt", hint: "cobalt + rose", theme: "terminal" },
  { id: "th-aurora", label: "Theme: Aurora", hint: "violet + pink", theme: "aurora" },
  { id: "th-sunset", label: "Theme: Sunset", hint: "rose + orange", theme: "sunset" },
  { id: "th-mint", label: "Theme: Mint", hint: "teal glow", theme: "mint" },
  { id: "th-paper", label: "Theme: Paper", hint: "light mode", theme: "paper" },
  { id: "gh", label: "Open GitHub", hint: "external", href: SITE.links.github },
  { id: "li", label: "Open LinkedIn", hint: "external", href: SITE.links.linkedin },
  { id: "lc", label: "Open LeetCode", hint: "external", href: SITE.links.leetcode },
];
