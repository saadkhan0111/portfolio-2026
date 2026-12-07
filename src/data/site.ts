// All site content lives here — edit this file to update text, links and numbers.

export const profile = {
  name: "Saad Aslam",
  role: "Senior Full-Stack & AI Engineer",
  location: "Lahore, Pakistan",
  email: "Saadaslam6866@gmail.com",
  phone: "+92 316 4897605",
  whatsapp: "https://wa.me/923164897605",
  calendly: "https://calendly.com/saadaslam6866/30min",
  resume: "/resume/Saad_Aslam_Resume.pdf",
  // Paste your Formspree form ID (e.g. "xyzabcd") to send the contact form without opening an email app.
  formspreeId: "",
  socials: {
    linkedin: "https://www.linkedin.com/in/saad-aslam-76a018223",
    github: "https://github.com/saadkhan0111",
    upwork: "https://www.upwork.com/freelancers/~01045f73ba8adfed05",
    freelancer: "https://www.freelancer.pk/u/Saadsigns",
  },
  intro:
    "I design and ship production web apps and AI systems — multi-agent workflows, RAG pipelines and ERP automations wrapped in clean React front ends and solid Node / Python backends.",
};

export const stats = [
  { value: 3, suffix: "+", label: "Years shipping production software" },
  { value: 15, suffix: "+", label: "Web, mobile & AI products delivered" },
  { value: 40, suffix: "%", label: "Avg. LLM cost cut via caching & budgets" },
  { value: 5.0, suffix: "★", label: "Client rating on Upwork", decimals: 1 },
];

export const companies = ["AB ARK", "Exec9", "Zysoftec", "Upwork", "Freelancer"];

export const services = [
  {
    icon: "bot",
    title: "AI Agents & Automation",
    text: "Multi-agent systems with LangGraph and MCP that read emails, extract documents, call your tools and hand off to humans when unsure.",
    tags: ["LangGraph", "MCP", "RAG", "OpenAI / Anthropic"],
    accent: "lime",
  },
  {
    icon: "layers",
    title: "Full-Stack Web Apps",
    text: "Fast, maintainable SaaS dashboards and platforms — React / Next.js front ends on NestJS, Express or FastAPI with PostgreSQL.",
    tags: ["Next.js", "NestJS", "FastAPI", "PostgreSQL"],
    accent: "violet",
  },
  {
    icon: "plug",
    title: "ERP & Business Integrations",
    text: "Connect the systems you already run — Odoo, Prophet 21, Outlook, payment and document workflows — so data moves without copy-paste.",
    tags: ["Odoo", "P21 ERP", "Outlook", "Webhooks"],
    accent: "sky",
  },
  {
    icon: "phone",
    title: "Mobile Apps",
    text: "Cross-platform React Native apps sharing logic with your web product, with CI, testing and store-ready builds.",
    tags: ["React Native", "Expo", "Redux", "CI/CD"],
    accent: "peach",
  },
];

export type Project = {
  slug: string; // also the folder name in src/assets/work/<slug>/ (01-*.png is the cover)
  title: string;
  tagline: string;
  category: string;
  year: string;
  summary: string;
  role: string;
  featured: boolean; // featured = large card; otherwise shown under "More projects"
  link?: { label: string; url: string };
  stack: string[];
  metrics: { value: string; label: string }[];
  highlights: string[];
  react: string; // mascot reaction on hover: "mood|text"
};

export const projects: Project[] = [
  {
    slug: "bescaled",
    title: "BeScaled",
    tagline: "AI order automation for Prophet 21 distributors",
    category: "AI · ERP automation · SaaS",
    year: "2026",
    summary:
      "Turns customer emails, PDFs, spreadsheets, drawings and voice notes into validated sales orders inside a Prophet 21 ERP — humans only review what the AI isn't sure about.",
    role: "Lead engineer",
    featured: true,
    link: { label: "bescaled.ai", url: "https://bescaled.ai" },
    stack: ["React", "NestJS", "FastAPI", "PostgreSQL", "BullMQ", "AWS Textract", "Whisper", "OpenAI", "P21 API"],
    metrics: [
      { value: "~1,200", label: "orders / month automated" },
      { value: "80%", label: "less manual data entry" },
      { value: "< 2 min", label: "email → ERP order" },
    ],
    highlights: [
      "OCR + LLM structured outputs extract customers, POs, ship-to and line items",
      "Confidence thresholds route low-certainty orders to a side-by-side review screen",
      "Electrical-drawing estimator extracts takeoff tables from PDF drawings",
    ],
    react: "excited|AI reading emails? So cool 🤖",
  },
  {
    slug: "emaarx",
    title: "EmaarX AI",
    tagline: "AI-powered construction marketplace for Saudi Arabia",
    category: "AI agents · Marketplace · Construction",
    year: "2026",
    summary:
      "A bilingual (Arabic / English) construction ecosystem where buyers post RFQs and tenders, suppliers bid, and a team of AI agents drafts BOQs, matches suppliers and answers questions as \"Sarah\", the AI engineer.",
    role: "AI architect & lead developer",
    featured: true,
    link: { label: "emaarxai.com", url: "https://emaarxai.com" },
    stack: ["LangGraph", "LangChain", "pgvector", "Express", "PostgreSQL", "BullMQ", "Socket.io", "React", "i18next"],
    metrics: [
      { value: "3", label: "portals — buyer, supplier, admin" },
      { value: "40%", label: "lower LLM spend" },
      { value: "AR / EN", label: "full right-to-left support" },
    ],
    highlights: [
      "Coordinator agent routes work to RFQ, BOQ and catalog specialist agents",
      "Agent observability: runs, cost, latency, tokens and safety level per agent",
      "Hybrid RAG over procurement documents with prompt caching and model fallbacks",
    ],
    react: "love|Agents working as a team 💜",
  },
  {
    slug: "world-of-control",
    title: "World of Control",
    tagline: "Bilingual corporate platform with an Odoo-synced catalog",
    category: "Web platform · ERP integration",
    year: "2025",
    summary:
      "An English / Arabic corporate website for a Saudi safety, CCTV and smart-technology company — with a full CMS and a product catalog that syncs itself from Odoo every hour.",
    role: "Full-stack developer",
    featured: true,
    link: { label: "worldofcontrol.com", url: "https://www.worldofcontrol.com" },
    stack: ["Next.js", "React", "Express", "PostgreSQL", "Sequelize", "Odoo XML-RPC", "Kubernetes"],
    metrics: [
      { value: "2,500+", label: "SKUs synced hourly" },
      { value: "EN / AR", label: "from a single catalog" },
      { value: "0", label: "manual catalog updates" },
    ],
    highlights: [
      "Hourly Odoo sync upserts price, stock, variants and attributes",
      "Live / draft and featured controls per product and category",
      "CMS for services, projects, brands, promotions, blogs and careers",
    ],
    react: "excited|English + Arabic, synced hourly!",
  },
  {
    slug: "hospitali",
    title: "Hospitali",
    tagline: "Patient advocacy & second-opinion telehealth",
    category: "Healthtech · Web, mobile & admin",
    year: "2026",
    summary:
      "A US telehealth platform where patients buy consultation packs and book video second opinions with board-certified clinicians across time zones — with clinician payouts and a full admin console.",
    role: "Backend lead",
    featured: true,
    link: { label: "hospitali.org", url: "https://hospitali.org" },
    stack: ["Node.js", "Express", "PostgreSQL", "Sequelize", "Stripe", "Zoom API", "Google Calendar", "Socket.io", "FCM"],
    metrics: [
      { value: "~98", label: "API endpoints" },
      { value: "20", label: "data models" },
      { value: "3", label: "apps on one API" },
    ],
    highlights: [
      "Time-zone-aware booking against each clinician's weekly availability",
      "Stripe subscriptions, gift consultations and redeem codes",
      "Auto-created Zoom meetings, calendar sync and cron reminders",
    ],
    react: "love|Healthcare with heart 🩺",
  },
  {
    slug: "money-planner",
    title: "BA Market — Money Planner",
    tagline: "Remittance back office for a money-transfer business",
    category: "Fintech · Web app",
    year: "2024 – 2025",
    summary:
      "The counter and back-office system for a money-transfer business: agents record senders, receivers and transfers while admins control exchange rates, per-country fee rules and agent balances.",
    role: "Full-stack developer (lead)",
    featured: true,
    stack: ["Next.js", "Ant Design", "React Query", "Express", "MongoDB", "Socket.io", "jsPDF"],
    metrics: [
      { value: "~55", label: "API endpoints" },
      { value: "1-click", label: "receipt print & reprint" },
      { value: "0", label: "unpriced transfers slip through" },
    ],
    highlights: [
      "Tiered fee rules per country with min / max amount bands",
      "Opening and closing balance tracked on every transaction",
      "Date-range reports with PDF and CSV export, plus server-side receipt printing",
    ],
    react: "wow|Money moving, safely 💸",
  },
  {
    slug: "albarka",
    title: "Albarka — MY-SCHOOL",
    tagline: "Multi-branch school management system",
    category: "EdTech · ERP · Web app",
    year: "2025",
    summary:
      "Runs admissions, students, fees and donors across several school branches — from admitting a student to printing their fee voucher and chasing bad debt.",
    role: "Full-stack developer — sole backend engineer",
    featured: true,
    stack: ["Next.js", "Ant Design", "AG Grid", "Express", "MongoDB", "Puppeteer", "Twilio"],
    metrics: [
      { value: "~98", label: "API endpoints" },
      { value: "31", label: "admin screens" },
      { value: "17", label: "data models" },
    ],
    highlights: [
      "Fee vouchers rendered to PDF from HTML templates with Puppeteer",
      "Bulk student and fee-voucher import from Excel",
      "Approval workflow, audit log, refunds, family credit and donor sponsorships",
    ],
    react: "excited|Back to school! 🎒",
  },
  {
    slug: "meat-me-halfway",
    title: "Meat Me Halfway",
    tagline: "B2B meat marketplace for restaurants and suppliers",
    category: "E-commerce · Marketplace",
    year: "2024 – 2025",
    summary:
      "A marketplace where restaurants order meat directly from suppliers — a storefront with Stripe checkout, a supplier panel and an admin dashboard on one API.",
    role: "Lead full-stack developer",
    featured: true,
    stack: ["Next.js", "Material UI", "Express", "MongoDB", "Stripe", "Google Maps"],
    metrics: [
      { value: "4", label: "apps — store, supplier, admin, API" },
      { value: "~110", label: "API endpoints" },
      { value: "3", label: "shipping models per supplier" },
    ],
    highlights: [
      "Stripe PaymentIntents checkout with map-based address autocomplete",
      "Suppliers choose flat-rate, by-weight or by-distance shipping",
      "CSV bulk product upload and OTP sign-up for suppliers and restaurants",
    ],
    react: "wow|Marketplace magic 🥩",
  },
  {
    slug: "instaowl",
    title: "InstaOwl (Tikao)",
    tagline: "Phone-as-remote classroom for tutors",
    category: "EdTech · Android TV & mobile",
    year: "2024 – 2025",
    summary:
      "Tutors pair their phone with a classroom TV by scanning a QR code, then run lessons, videos and live quizzes from the phone while students join batches and climb the leaderboard.",
    role: "React Native developer (team)",
    featured: false,
    stack: ["React Native", "react-native-tvos", "Socket.io", "Express", "MongoDB", "AWS S3"],
    metrics: [
      { value: "QR", label: "phone ↔ TV pairing" },
      { value: "Live", label: "quizzes over sockets" },
      { value: "3", label: "apps — TV, mobile, web" },
    ],
    highlights: [
      "Android TV app shows a QR code; the tutor's phone scans it to take control",
      "Socket rooms sync remote control, quiz display and answers in real time",
      "Batches, leaderboards and chapter progress for students",
    ],
    react: "excited|Phone as a remote? Clever 📺",
  },
  {
    slug: "soulmatch",
    title: "SoulMatch",
    tagline: "Matrimony app with real-time chat",
    category: "Mobile app · Admin",
    year: "2024 – 2025",
    summary:
      "A matrimony app with partner preferences, recommendations, premium plans and real-time chat — plus the admin panel that manages members, premium plans and earnings.",
    role: "Admin panel lead · mobile contributor",
    featured: false,
    stack: ["React Native", "Redux Toolkit", "Firebase", "Socket.io", "Next.js", "Ant Design"],
    metrics: [
      { value: "~50", label: "app screens" },
      { value: "Live", label: "chat & push notifications" },
      { value: "12", label: "admin pages" },
    ],
    highlights: [
      "Phone OTP and Google sign-in through Firebase",
      "Real-time chat over Socket.io with FCM push notifications",
      "Premium plans and a blurred-photo gallery for privacy",
    ],
    react: "love|Love is in the code 💞",
  },
  {
    slug: "vocablogy",
    title: "Vocablogy",
    tagline: "Personal vocabulary builder",
    category: "Mobile app · Backend",
    year: "2025",
    summary:
      "A vocabulary app where learners build a personal word bank — meaning, pronunciation, examples, synonyms — and test themselves, with an admin panel for the word library.",
    role: "Backend contributor (team)",
    featured: false,
    stack: ["React Native", "Express", "MongoDB", "JWT", "AWS EC2"],
    metrics: [
      { value: "~29", label: "API endpoints" },
      { value: "OTP", label: "email verification flows" },
      { value: "EC2", label: "CodeDeploy pipeline" },
    ],
    highlights: [
      "Rich word model with examples, synonyms and antonyms",
      "Email OTP for sign-up, password reset and account deletion",
      "Per-user word limits and forced app updates",
    ],
    react: "wow|Word nerds unite 📚",
  },
];

export const process = [
  { step: "01", title: "Discovery call", text: "A free 30-minute call to understand the problem, users and constraints. You leave with a clear next step." },
  { step: "02", title: "Plan & design", text: "Scope, architecture and milestones in writing — so cost, timeline and trade-offs are visible up front." },
  { step: "03", title: "Build in sprints", text: "Weekly demos on a live staging link. You see progress constantly, not just at the end." },
  { step: "04", title: "Launch & support", text: "Deployment, monitoring and handover docs — plus support after launch so nothing is left hanging." },
];

export const skills = [
  { group: "Frontend", items: ["React", "Next.js", "Vue.js", "React Native", "TypeScript", "Redux Toolkit", "TanStack Query", "Tailwind CSS"] },
  { group: "Backend", items: ["Node.js", "NestJS", "Express", "Fastify", "FastAPI", "Python", "REST APIs", "Microservices"] },
  { group: "AI & Retrieval", items: ["LangGraph", "MCP", "LangChain", "LlamaIndex", "RAG", "pgvector", "Pinecone", "Langfuse", "Whisper", "Textract"] },
  { group: "Data", items: ["PostgreSQL", "MongoDB", "MySQL", "Redis", "Sequelize", "BullMQ"] },
  { group: "Cloud & DevOps", items: ["AWS", "Docker", "Kubernetes", "GitHub Actions", "Nginx", "Linux", "Vercel"] },
];

export const experience = [
  {
    role: "Senior AI Software Engineer",
    company: "AB ARK",
    period: "Feb 2026 — Present",
    points: [
      "Lead engineering on AI-powered client platforms — agent orchestration, backend services, data models and React front ends.",
      "Build multi-agent systems with LangGraph and MCP servers connecting LLMs to 7 internal tools.",
      "Design hybrid-retrieval RAG over pgvector with prompt caching, token budgets and fallbacks traced in Langfuse.",
    ],
  },
  {
    role: "Software Engineer",
    company: "Exec9",
    period: "Dec 2024 — Feb 2026",
    points: [
      "Delivered web and mobile apps in React, React Native, Node.js and MongoDB from requirements to production.",
      "Built GitHub Actions CI running Jest and integration tests on every pull request.",
    ],
  },
  {
    role: "Web Developer (Remote)",
    company: "Zysoftec",
    period: "Sep 2023 — Nov 2024",
    points: [
      "Built full-stack MERN apps; sped up data-heavy screens with query optimisation, pagination and Redis caching.",
      "Deployed on DigitalOcean and Vercel behind Nginx.",
    ],
  },
];

export const education = {
  degree: "B.E. Software Engineering",
  school: "University of Central Punjab, Lahore",
};

export const testimonials = [
  {
    quote:
      "Amazing work done by Saad Aslam, very good to communicate with and adhering to the project as discussed.",
    name: "Upwork client",
    title: "Accounting software · Web application",
    source: "Upwork · 5.0 ★",
  },
  {
    quote:
      "I had the opportunity to mentor Saad in AI, where he developed a strong understanding of modern AI concepts. He gain some hands-on experience while working with me on modern AI stacks including RAG-based systems, LangChain, OpenAI APIs, vector databases, and chatbot development integrated into ERP systems. He learns quickly and translates concepts into working, production-ready AI solutions effectively.",
    name: "Ali Akram",
    title: "Senior Machine Learning Engineer @ Arbisoft",
    source: "LinkedIn · Managed Saad directly",
  },
  {
    quote:
      "Saad consistently demonstrated exceptional skills in project management and teamwork. He played a crucial role in our projects, always approaching tasks with a positive attitude and innovative solutions. Saad's strong communication skills and proactive nature made him a valuable asset to our team.",
    name: "Abdur Rehman Afzal",
    title: "Senior AI Engineer @ Mojeeb AI",
    source: "LinkedIn · Teacher at UCP",
  },
];

export const faqs = [
  { q: "What kind of projects do you take on?", a: "AI automations and agents, full-stack SaaS and dashboards, ERP / business-system integrations and React Native apps. I'm happiest when there's a real business process to improve." },
  { q: "Can you work on an existing codebase?", a: "Yes. I often join existing products — I start with a short audit, then ship improvements in small, reviewable pull requests." },
  { q: "How do we communicate?", a: "Slack, WhatsApp or email for daily updates, plus a weekly demo call. I'm in Pakistan (PKT, UTC+5) and overlap comfortably with UK/EU days and US mornings." },
  { q: "Do you sign NDAs?", a: "Of course. Projects shown here are published with the client's permission; anything else stays under NDA." },
  { q: "What happens after launch?", a: "You get documentation, a handover session and post-launch support. Many clients keep me on for ongoing improvements." },
];
