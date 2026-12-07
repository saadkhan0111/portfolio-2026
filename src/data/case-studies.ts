// Long-form content for each project's case-study page (/work/<slug>).
// Keys must match `slug` in projects (src/data/site.ts).

export type CaseStudy = {
  role: string;
  timeline: string;
  industry: string;
  challenge: string;
  goals: string[];
  // Left-to-right flow shown as the architecture diagram
  architecture: { label: string; nodes: string[] }[];
  approach: { title: string; text: string }[];
  results: string[];
  takeaway: string;
};

export const caseStudies: Record<string, CaseStudy> = {
  bescaled: {
    role: "Lead engineer — architecture, AI pipeline, backend & front end",
    timeline: "≈ 5 months · ongoing",
    industry: "Industrial distribution",
    challenge:
      "The client's sales team received hundreds of orders a week as emails, scanned PDFs, spreadsheets and even voice notes. Every one was re-typed by hand into their Prophet 21 ERP — slow, error-prone, and impossible to scale without hiring more people.",
    goals: [
      "Turn unstructured orders into ERP-ready records automatically",
      "Never write bad data into the ERP — humans approve anything uncertain",
      "Fit into the team's existing Outlook workflow, with no new inbox to learn",
    ],
    architecture: [
      { label: "Inputs", nodes: ["Outlook inbox", "PDF / image attachments", "Voice notes"] },
      { label: "Extraction", nodes: ["AWS Textract OCR", "Whisper transcription", "LLM structured outputs"] },
      { label: "Validation", nodes: ["Confidence scoring", "Embedding item matching", "Read-only ERP SQL checks"] },
      { label: "Action", nodes: ["Human review queue", "Approval workflow", "P21 order API"] },
    ],
    approach: [
      { title: "Typed extraction, not free text", text: "Every document is parsed into a strict schema (customer, PO number, ship-to, line items) using LLM structured outputs on top of OCR — so downstream code never guesses at format." },
      { title: "Confidence-based routing", text: "Each field gets a confidence score. High-confidence orders flow straight to approval; anything below threshold lands in a review queue with the source document side-by-side." },
      { title: "Matching messy item names", text: "Customers write \"1/2 in ball valve SS\" — the ERP knows \"VLV-BALL-050-SS\". Embedding similarity search over the item master suggests the right SKU with a ranked shortlist." },
      { title: "Safe by design", text: "The ERP is only written through its official API; validation uses read-only SQL access. Role-based access control and multi-step approvals sit across React, NestJS and FastAPI." },
    ],
    results: [
      "Around 1,200 orders a month now flow through the pipeline",
      "Roughly 80% less manual data entry for the sales team",
      "Typical email-to-ERP time dropped to under two minutes",
      "Voice-note ordering added as a brand-new channel",
    ],
    takeaway: "The win wasn't the model — it was designing for uncertainty, so people trust the system enough to stop double-checking everything.",
  },

  emaarx: {
    role: "AI architect & lead developer",
    timeline: "≈ 4 months · ongoing",
    industry: "Construction",
    challenge:
      "Procurement teams spent days drafting RFQs, digging through spec documents and shortlisting suppliers by hand. Knowledge lived in PDFs and inboxes, and every project started from scratch.",
    goals: [
      "Draft accurate RFQs from project documents in hours, not days",
      "Match suppliers using the company's own history and documents",
      "Keep LLM costs predictable as usage grows",
    ],
    architecture: [
      { label: "Portals", nodes: ["Buyer, supplier & admin (React)", "Express API + Socket.io"] },
      { label: "Orchestration", nodes: ["LangGraph coordinator", "RFQ & BOQ agents", "Catalog agent"] },
      { label: "Knowledge & tools", nodes: ["Hybrid RAG (pgvector)", "Agent tools", "BullMQ workers"] },
      { label: "Ops", nodes: ["Token budgets & caching", "Model fallbacks", "Agent observability"] },
    ],
    approach: [
      { title: "Specialised agents, one supervisor", text: "A LangGraph coordinator routes work to focused agents — RFQ drafting, BOQ processing, catalog matching — each with a narrow toolset, which keeps them reliable and debuggable." },
      { title: "Observable by default", text: "Every agent run is logged with its agent, status, tokens, cost, latency and safety level, so the admin team can see exactly what the AI did and what it cost." },
      { title: "Retrieval that actually finds things", text: "Semantic chunking plus hybrid BM25 + vector search and a re-ranking step, so exact spec numbers and fuzzy descriptions are both found." },
      { title: "Cost and quality guardrails", text: "Per-workflow token budgets, prompt caching and model fallback chains keep spend flat as usage grows." },
    ],
    results: [
      "RFQ turnaround cut from about 3 days to around 3 hours",
      "About 40% lower LLM spend after caching and budgets",
      "Buyer, supplier and admin portals in Arabic and English",
      "Every agent run traceable end-to-end for debugging and audits",
    ],
    takeaway: "Multi-agent systems succeed when each agent is boring and well-scoped — the intelligence comes from orchestration and good retrieval.",
  },

  "money-planner": {
    role: "Full-stack developer — front end, API, pricing logic & reporting",
    timeline: "Aug 2024 – Mar 2025",
    industry: "Fintech · money transfer",
    challenge:
      "A money-transfer business ran its counter on spreadsheets and paper receipts. Fees were calculated by hand, exchange rates drifted out of date, and end-of-day settlement was a manual reconciliation exercise.",
    goals: [
      "A fast, guided counter flow staff can't get wrong",
      "Fees and rates managed centrally by admins",
      "Printable receipts and clean settlement reporting",
    ],
    architecture: [
      { label: "Counter", nodes: ["Sender step", "Beneficiary step", "Transfer step"] },
      { label: "Pricing engine", nodes: ["Per-country fee bands", "Percentage fees", "Exchange-rate pairs"] },
      { label: "Records", nodes: ["Express + MongoDB", "Receipts (jsPDF)", "Withdrawals"] },
      { label: "Reporting", nodes: ["Available vs. debited", "Admin / employee split", "CSV export"] },
    ],
    approach: [
      { title: "A three-step guided flow", text: "Sender → beneficiary → transfer, with live totals for sending and receiving amounts, fee and total payable — validated at every step." },
      { title: "Configurable pricing", text: "Admins define fee bands per country (start, end, fee) plus percentage fees and toggleable exchange-rate pairs. A transfer matching no band needs explicit confirmation." },
      { title: "Receipts on demand", text: "Branded pre-order confirmations with both parties, amounts, fee, transfer type and transaction ID — printable instantly and re-printable later." },
      { title: "Settlement you can trust", text: "Withdrawals post debits against available balance, with reports splitting available, debited and remaining balances between admin and employees." },
    ],
    results: [
      "Agents and admins work from one live system",
      "Receipts printed or re-printed in one click",
      "No transfer can slip through without a defined fee",
      "End-of-day reconciliation replaced by live reports",
    ],
    takeaway: "In fintech UIs, the best feature is the mistake that's impossible to make.",
  },

  "world-of-control": {
    role: "Full-stack developer — sync service, API & CMS",
    timeline: "≈ 4 months",
    industry: "Industrial controls · corporate",
    challenge:
      "The client's product data lived in Odoo, but their website was maintained by hand in two languages. Prices and stock were constantly out of date, and every new product meant double data entry.",
    goals: [
      "Keep the website catalog in sync with Odoo automatically",
      "Serve English and Arabic from a single source of truth",
      "Let the marketing team manage everything else without developers",
    ],
    architecture: [
      { label: "Source", nodes: ["Odoo ERP", "XML-RPC API"] },
      { label: "Sync", nodes: ["Hourly node-cron job", "Upsert to PostgreSQL", "Cloudinary images"] },
      { label: "Platform", nodes: ["Express 5 API", "Sequelize models", "Bilingual CMS"] },
      { label: "Delivery", nodes: ["Next.js site (EN / AR)", "React admin", "Kubernetes"] },
    ],
    approach: [
      { title: "Hourly, idempotent sync", text: "A scheduled job pulls products over Odoo XML-RPC and upserts SKU, prices, cost, stock, weight, volume, variants and category — safe to re-run at any time." },
      { title: "Editorial control", text: "Synced products can be set live or draft, and categories can be featured — so marketing decides what shows, while Odoo stays the source of truth for data." },
      { title: "Bilingual from the data up", text: "Categories and CMS records carry both English and Arabic fields, served from one catalog with full right-to-left support." },
      { title: "A CMS for everything else", text: "Services, projects, clients, brands, publications, certifications and promotions — all editable without a deploy." },
    ],
    results: [
      "2,500+ SKUs kept in sync every hour",
      "English and Arabic served from a single catalog",
      "Zero manual catalog updates needed",
      "Marketing ships content changes without developers",
    ],
    takeaway: "Integrations age well when one system clearly owns each piece of data — the sync just enforces it.",
  },


  hospitali: {
    role: "Backend lead — API, payments, scheduling & integrations",
    timeline: "Mar 2026 – Jun 2026",
    industry: "Healthcare · patient advocacy",
    challenge:
      "Patients facing serious diagnoses wanted a fast second opinion from a board-certified specialist — but booking across US time zones, taking payment, creating video calls and paying clinicians were all manual steps.",
    goals: [
      "Book video consultations across time zones without double-booking",
      "Sell single consultations, care packs and gifts with Stripe",
      "Pay clinicians accurately and give admins one console for everything",
    ],
    architecture: [
      { label: "Apps", nodes: ["Patient website", "React Native app", "Admin console"] },
      { label: "API", nodes: ["Express + Sequelize", "JWT & Google sign-in", "Socket.io chat"] },
      { label: "Integrations", nodes: ["Stripe", "Zoom meetings", "Google Calendar", "FCM push"] },
      { label: "Operations", nodes: ["Cron reminders", "Earnings split", "Clinician payouts"] },
    ],
    approach: [
      { title: "Time zones as a first-class concept", text: "Each clinician sets weekly availability in their own time zone; bookings store both patient and doctor zones so every reminder and calendar invite lands at the right local time." },
      { title: "Payments that match the product", text: "Stripe powers subscription plans, consultation packs, gift purchases and redeem codes, keeping each patient's consultation balance correct." },
      { title: "Calls that create themselves", text: "Confirming a booking creates the Zoom meeting and the Google Calendar event automatically; cron jobs send reminders and open the post-visit form." },
      { title: "Clinician earnings and payouts", text: "Every completed consultation splits doctor and platform earnings; admins review balances and record payouts from the console." },
    ],
    results: [
      "One API serving the website, mobile app and admin console",
      "Around 98 endpoints across 20 data models",
      "Booking, payment, video call and reminders fully automated",
      "Admins manage clinicians, patients, plans and payouts in one place",
    ],
    takeaway: "In healthcare the hard part isn't the video call — it's making sure the right person shows up at the right time, every time.",
  },

  albarka: {
    role: "Full-stack developer — sole backend engineer, front-end contributor",
    timeline: "Apr 2025 – Jan 2026",
    industry: "Education · school operations",
    challenge:
      "A school group with several branches managed admissions, fee vouchers and donor sponsorships in spreadsheets. Fees were hard to reconcile across branches, and printing vouchers for every student each month took days.",
    goals: [
      "One system for every branch, with role-based access",
      "Generate, print and track fee vouchers in bulk",
      "Clear reporting on collections, dues and bad debt",
    ],
    architecture: [
      { label: "Admin app", nodes: ["Next.js + Ant Design", "AG Grid tables", "Recharts dashboards"] },
      { label: "API", nodes: ["Express + MongoDB", "JWT roles", "Audit-log middleware"] },
      { label: "Documents", nodes: ["Handlebars templates", "Puppeteer PDFs", "Excel import / export"] },
      { label: "Messaging", nodes: ["Twilio WhatsApp", "Approval workflow"] },
    ],
    approach: [
      { title: "Vouchers as templates", text: "Fee vouchers and receipts are HTML templates rendered to PDF with Puppeteer, so the school can change the layout without touching code." },
      { title: "Bulk everything", text: "Students and fee vouchers can be imported from Excel in one go, and vouchers generated for an entire branch or class at once." },
      { title: "Money you can audit", text: "Refunds, family credit, bad debt and donor sponsorships each have their own records, and sensitive actions go through an approval step with an audit log." },
      { title: "A student's whole journey", text: "Admission, class promotion, branch transfer and passed-out status are all tracked, so history is never lost." },
    ],
    results: [
      "Every branch runs on one system with role-based access",
      "Around 98 API endpoints and 31 admin screens",
      "Monthly vouchers generated and printed in bulk",
      "Branch-level reports on fees collected, dues and admissions",
    ],
    takeaway: "School software lives or dies on the boring details — receipts, refunds and audit trails.",
  },

  "meat-me-halfway": {
    role: "Lead full-stack developer — API, admin, supplier panel & storefront",
    timeline: "Aug 2024 – Jan 2025",
    industry: "Food supply · B2B marketplace",
    challenge:
      "Restaurants were ordering meat from suppliers by phone and WhatsApp, with no shared catalog, no online payment and no way for suppliers to price delivery fairly.",
    goals: [
      "A storefront where restaurants order and pay online",
      "Self-service supplier panels with their own shipping rules",
      "An admin view of sales, suppliers and restaurants",
    ],
    architecture: [
      { label: "Apps", nodes: ["Storefront (Next.js)", "Supplier panel", "Admin dashboard"] },
      { label: "API", nodes: ["Express + MongoDB", "JWT + OTP sign-up"] },
      { label: "Commerce", nodes: ["Stripe PaymentIntents", "Shipping calculator", "Order status flow"] },
      { label: "Data", nodes: ["CSV product upload", "Google Maps", "Sales charts"] },
    ],
    approach: [
      { title: "Shipping each supplier controls", text: "Suppliers pick flat-rate, per-weight or per-distance shipping; checkout computes delivery from the restaurant's map-picked address." },
      { title: "Payments with Stripe", text: "Checkout uses Stripe PaymentIntents and Elements, and orders move from Pending to Delivered with status visible to all three sides." },
      { title: "Fast onboarding", text: "OTP sign-up for suppliers and restaurants, plus CSV bulk upload so a supplier can list a full catalog in minutes." },
    ],
    results: [
      "Four apps sharing one API: storefront, supplier panel, admin and backend",
      "Around 110 API endpoints",
      "Online payment and delivery pricing replaced phone ordering",
    ],
    takeaway: "Marketplaces work when every side gets its own simple tool — and the rules live in one place.",
  },

  instaowl: {
    role: "React Native developer — Android TV app & tutor app (team project)",
    timeline: "Oct 2024 – Mar 2025",
    industry: "Education · tutoring",
    challenge:
      "Tutors teaching on classroom TVs had to juggle laptops, cables and paper quizzes. They needed to run a lesson from the phone already in their pocket.",
    goals: [
      "Pair a phone with any classroom TV in seconds",
      "Control videos, lessons and quizzes remotely",
      "Track student batches and progress",
    ],
    architecture: [
      { label: "TV", nodes: ["Android TV app", "QR pairing code"] },
      { label: "Phone", nodes: ["Tutor app", "QR scanner", "Remote control"] },
      { label: "Realtime", nodes: ["Socket.io rooms", "Session cleanup cron"] },
      { label: "Platform", nodes: ["Express + MongoDB", "S3 media", "Admin web"] },
    ],
    approach: [
      { title: "QR pairing", text: "The TV shows a QR code; scanning it with the tutor app joins both devices to the same socket room — no typing on the TV." },
      { title: "The phone is the remote", text: "Play, pause, seek, open a quiz and reveal answers — all sent over sockets so the TV reacts instantly." },
      { title: "Built for TV", text: "Spatial navigation and large layouts with react-native-tvos, so the app also works with a normal TV remote." },
    ],
    results: [
      "Lessons run from a phone on any Android TV",
      "Live quizzes with leaderboards and chapter progress",
      "Multi-language tutor app",
    ],
    takeaway: "The best classroom tech is the one the teacher doesn't have to think about.",
  },

  soulmatch: {
    role: "Admin panel lead · React Native contributor (team project)",
    timeline: "Jul 2024 – Apr 2025",
    industry: "Social · matrimony",
    challenge:
      "People looking for a partner needed a trusted app with privacy controls, real conversations and a clear premium offer — and the business needed to manage members and revenue.",
    goals: [
      "Safe sign-up and private profiles",
      "Real-time chat and notifications",
      "An admin panel for members, premium plans and earnings",
    ],
    architecture: [
      { label: "Mobile", nodes: ["React Native", "Redux Toolkit"] },
      { label: "Identity", nodes: ["Firebase phone OTP", "Google sign-in"] },
      { label: "Realtime", nodes: ["Socket.io chat", "FCM push"] },
      { label: "Admin", nodes: ["Next.js + Ant Design", "Members & premium", "Earnings charts"] },
    ],
    approach: [
      { title: "Privacy first", text: "Photos stay blurred until members connect, and partner preferences drive recommendations and search." },
      { title: "Conversations that feel live", text: "Socket.io chat with FCM push notifications so replies arrive even when the app is closed." },
      { title: "Admin in one place", text: "Members, premium subscriptions, chats and contact requests, with monthly and yearly earnings." },
    ],
    results: [
      "Around 50 app screens and 12 admin pages",
      "Real-time chat with push notifications",
      "Premium plans managed from the admin panel",
    ],
    takeaway: "Trust is a feature — privacy controls matter as much as any new screen.",
  },

  vocablogy: {
    role: "Backend contributor (team project)",
    timeline: "Jan 2025 – Mar 2025",
    industry: "Education · language learning",
    challenge:
      "Learners wanted one place to collect new words with meanings, pronunciation and examples — and to test themselves on them.",
    goals: [
      "A personal word bank on mobile",
      "Self-tests on saved words",
      "Secure accounts with email verification",
    ],
    architecture: [
      { label: "Mobile", nodes: ["React Native app"] },
      { label: "API", nodes: ["Express + MongoDB", "JWT auth", "Email OTP"] },
      { label: "Admin", nodes: ["React admin panel"] },
      { label: "Deploy", nodes: ["AWS EC2", "CodeDeploy"] },
    ],
    approach: [
      { title: "Rich word records", text: "Each word stores meaning, pronunciation, part of speech, examples, synonyms and antonyms." },
      { title: "Email OTP flows", text: "Sign-up, password reset, email change and account deletion are all verified by one-time codes." },
      { title: "Controlled access", text: "Per-user limits and forced app updates keep every learner on a supported version." },
    ],
    results: [
      "Around 29 API endpoints",
      "Word bank and self-test screens on mobile",
      "Automated deploys to AWS EC2",
    ],
    takeaway: "Small apps still deserve solid auth and a real deploy pipeline.",
  },
};
