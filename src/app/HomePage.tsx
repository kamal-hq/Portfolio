import { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import {
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Download,
  Play,
  ArrowRight,
  MapPin,
  Award,
  BarChart3,
  Megaphone,
  Palette,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";

// ─── DATA ────────────────────────────────────────────────────────────────────

type BookletPreview = {
  title: string;
  subtitle: string;
  totalPages: number;
  pdfUrl: string;
  pages: string[];
};

type Project = {
  id: number;
  title: string;
  description: string;
  tags: string[];
  category: string;
  status?: string;
  image: string;
  githubUrl?: string;
  liveUrl?: string;
  booklets?: BookletPreview[];
};

const PROJECTS: Project[] = [
  // ── Flagship Live Deployments ────────────────────────────────────────────────
  {
    id: 1,
    title: "Ascend AI",
    description:
      "Async AI career and scholarship studio that analyzes a student CV in seconds and streams 11 on-demand research, SOP, faculty outreach, and career capabilities backed by a scholarship knowledge base.",
    tags: ["FastAPI", "React 19", "Groq", "Redis/RQ", "SQLite"],
    category: "AI / ML",
    image: "/projects/ascend-ai.webp",
    githubUrl: "https://github.com/kamal-hq/ascend-ai",
    liveUrl: "https://ascend-ai-sandy.vercel.app/",
  },
  {
    id: 19,
    title: "AI Call Agent",
    description:
      "Hybrid Realtime + TwiML AI phone receptionist and VoxDesk voice operations console featuring neural edge-tts voice synthesis, echo-gated browser softphone, free-first + paid LLM tool calling, 8 scheduling/FAQ tools, and Java Booking Engine integration.",
    tags: ["FastAPI", "Twilio Voice", "WebSockets", "edge-tts", "React 19"],
    category: "AI / ML",
    image: "/projects/ai-call-agent.webp",
    githubUrl: "https://github.com/kamal-hq/ai-call-agent",
    liveUrl: "https://kamal-ai-call-agent.vercel.app/",
  },
  {
    id: 2,
    title: "AdLens PK",
    description:
      "Longitudinal Pakistani Meta Ad Library intelligence engine tracking COD adoption, WhatsApp funnels, PKR pricing signals, top scaling brands, and 30+ day creative survival.",
    tags: ["Playwright", "Supabase", "React 19", "Gemini 2.5", "Analytics"],
    category: "Marketing Tech",
    image: "/projects/adlens-pk.webp",
    githubUrl: "https://github.com/kamal-hq/adlens-pk",
    liveUrl: "https://adlens-pk.vercel.app/",
  },
  {
    id: 13,
    title: "DeskConvert",
    description:
      "Privacy-first local PDF and image studio running 100% client-side in the browser via WebAssembly and as a native Windows desktop app — supporting conversion, merge, split, batch compression, OCR, watermarking, and EXIF control.",
    tags: ["React 19", "TypeScript", "WASM", "PyMuPDF", "WebView2"],
    category: "Automation",
    image: "/projects/desk-convert.webp",
    githubUrl: "https://github.com/kamal-hq/DeskConvert",
    liveUrl: "https://desk-convert.vercel.app/",
  },
  {
    id: 8,
    title: "ProspectIQ",
    description:
      "Automated B2B agency prospecting and web-presence intelligence engine with Chrome TLS stealth routing, Free-First MX-verified contact waterfalls, 0–100 opportunity scoring, and real-time Supabase cloud dashboards.",
    tags: ["Python", "curl_cffi", "Supabase Realtime", "React 19", "GitHub Actions"],
    category: "Automation",
    image: "/projects/prospectiq.webp",
    githubUrl: "https://github.com/kamal-hq/prospectiq",
    liveUrl: "https://kamal-prospectiq.vercel.app/",
  },
  {
    id: 7,
    title: "Cadence",
    description:
      "Full-stack personal productivity, Kanban board, analytics, and calendar-scheduling web app with isolated multi-schema Supabase RLS, AES-256-GCM Google Calendar 2-way sync, and Zod-validated JSON portability.",
    tags: ["Next.js 15", "React 19", "Supabase RLS", "@dnd-kit", "Google Calendar"],
    category: "Full-Stack",
    image: "/projects/cadence.webp",
    githubUrl: "https://github.com/kamal-hq/cadence",
    liveUrl: "https://kamal-cadence.vercel.app/",
  },
  {
    id: 9,
    title: "TypeSimulator",
    description:
      "OS-level humanized keystroke automation studio for Windows with log-normal biomechanical cadence, QWERTY typo simulation, Win32 Focus Guard, and an interactive browser sandbox.",
    tags: ["Python", "PyWebView", "Win32 ctypes", "React 19", "pynput"],
    category: "Automation",
    image: "/projects/type-simulator.webp",
    githubUrl: "https://github.com/kamal-hq/TypeSimulator",
    liveUrl: "https://type-simulator.vercel.app/",
  },
  {
    id: 14,
    title: "Engineering Documentation Portal",
    description:
      "Centralized technical documentation portal covering architecture guides, operational references, and automated GitHub Actions sync across active AI, data, and desktop engineering systems.",
    tags: ["React", "TypeScript", "Vite", "GitHub Actions", "Vercel"],
    category: "Full-Stack",
    image: "/projects/docs.webp",
    githubUrl: "https://github.com/kamal-hq/docs",
    liveUrl: "https://docs-kamal.vercel.app/",
  },
  {
    id: 16,
    title: "Grid World RL Studio",
    description:
      "Modular tabular Reinforcement Learning suite (Q-Learning, SARSA, Double Q-Learning) for configurable 2D Grid Worlds with hazards, portals, and slip noise — paired with a live React + TypeScript browser lab.",
    tags: ["Python", "NumPy", "Q-Learning/SARSA", "React 19", "TypeScript"],
    category: "AI / ML",
    image: "/projects/rl-gridworld-qlearning.webp",
    githubUrl: "https://github.com/kamal-hq/rl-gridworld-qlearning",
    liveUrl: "https://rl-gridworld-qlearning.vercel.app/",
  },
  {
    id: 17,
    title: "Booking Engine",
    description:
      "Config-driven zero-dependency Java 17 booking and scheduling engine (JDK HttpServer REST API, atomic JSON Store, Swing UI, CLI reports) paired with a dual-mode React 19 + TypeScript dashboard.",
    tags: ["Java 17", "JDK HttpServer", "React 19", "TypeScript", "JSON Store"],
    category: "Full-Stack",
    image: "/projects/booking-engine.webp",
    githubUrl: "https://github.com/kamal-hq/booking-engine",
    liveUrl: "https://kamal-booking-engine.vercel.app/",
  },
  {
    id: 18,
    title: "Front-End Showcase",
    description:
      "React 19 + TypeScript portfolio gallery hosting 15 self-contained vanilla HTML/CSS/JS games, apps, and layouts with a responsive iframe live previewer, 9 study notes, and a Python case-sensitive link verifier.",
    tags: ["React 19", "TypeScript", "Vite 8", "Canvas 2D", "Python CI"],
    category: "Full-Stack",
    image: "/projects/frontend-showcase.webp",
    githubUrl: "https://github.com/kamal-hq/frontend-showcase",
    liveUrl: "https://kamal-frontend-showcase.vercel.app/",
  },
  {
    id: 6,
    title: "Financial Data API",
    description:
      "Secured, read-only FastAPI REST service deployed on Render (Docker + CI) exposing reconciled SEC XBRL company financials, TTM peer ratios, and 13F convergence signals via SHA-256 API keys, sliding-window rate limiting, and Power BI / Excel Power Query connectors.",
    tags: ["FastAPI", "Python", "Docker", "SQLite", "Render"],
    category: "Fintech",
    image: "/projects/fin-data-api.webp",
    githubUrl: "https://github.com/kamal-hq/fin_data_api",
    liveUrl: "https://fin-data-api.onrender.com/docs",
  },

  // ── Quantitative & Data Pipelines ────────────────────────────────────────────
  {
    id: 3,
    title: "13F Institutional Fund Flow Analyzer",
    description:
      "Pulls SEC EDGAR 13F filings to map institutional fund flows, surface position changes, and generate research-grade notes on investment thesis signals. Targeted at FactSet and equity research roles.",
    tags: ["Python", "SEC EDGAR", "SQLite", "Power BI"],
    category: "Data Analytics",
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&h=450&fit=crop&auto=format",
    githubUrl: "https://github.com/kamal-hq/sec_13f_analyzer",
  },
  {
    id: 15,
    title: "SEC 13F Autopilot",
    description:
      "Human-approved, one-click quarterly SEC 13F-HR update pipeline built on sec_13f_analyzer with deterministic fact grounding, R1–R9 offline numerical validation, Gemini narrative drafting, and PR review gates.",
    tags: ["Python", "Google GenAI", "SEC EDGAR", "SQLite", "CI/CD"],
    category: "Automation",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=450&fit=crop&auto=format",
    githubUrl: "https://github.com/kamal-hq/sec_13f_autopilot",
  },
  {
    id: 4,
    title: "AI-Automated Financial Report Pipeline",
    description:
      "End-to-end FP&A pipeline ingesting 23 quarters of SEC EDGAR XBRL facts across 5 Consumer Staples peers (8/8 accounting integrity gates, $0.00 balance-sheet diff), outperforming seasonal naive forecasts on 5/5 peers, and generating live-formula Excel packs, PDF reports, and R1–R8 fact-validated Gemini commentary.",
    tags: ["Python", "SEC XBRL", "SQLite", "Gemini", "ReportLab"],
    category: "AI / ML",
    image: "/projects/fin-report-pipeline.webp",
    githubUrl: "https://github.com/kamal-hq/fin_report_pipeline",
  },
  {
    id: 5,
    title: "Customer Retention & Campaign ROI Analytics",
    description:
      "E-commerce retention and campaign economics study across 99,441 Olist orders — pairing a reconciled 6-table SQLite star schema (17/17 control checks), SQL cohort/RFM/funnel analytics, logistic regression drivers, a live-formula Excel ROI simulator, a 3-page Power BI dashboard, and a 2-page decision memo.",
    tags: ["Power BI", "SQL", "Python", "Logit", "Excel"],
    category: "Data Analytics",
    image: "/projects/retention-roi-analytics.webp",
    githubUrl: "https://github.com/kamal-hq/retention_roi_analytics",
  },

  // ── In Progress ──────────────────────────────────────────────────────────────
  {
    id: 20,
    title: "Google Advanced Data Analytics Capstone",
    description:
      "End-to-end predictive modeling and exploratory data analysis capstone from the Google Advanced Data Analytics Professional Certificate — currently being packaged with reproducible notebooks and executive insights.",
    tags: ["Python", "scikit-learn", "Pandas", "EDA", "Machine Learning"],
    category: "Data Analytics",
    status: "In Progress",
    image: "https://images.unsplash.com/photo-1543286386-713bdd548da4?w=800&h=450&fit=crop&auto=format",
  },
  {
    id: 12,
    title: "Python Data Analysis Capstone",
    description:
      "Coursera capstone covering a full data pipeline: retrieving live data from APIs, processing with Python and Pandas, and building interactive visualizations — completed as part of the Python for Everybody Specialization.",
    tags: ["Python", "Pandas", "Matplotlib", "APIs"],
    category: "Data Analytics",
    status: "In Progress",
    image: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=800&h=450&fit=crop&auto=format",
  },

  // ── Client & Capstone ────────────────────────────────────────────────────────
  {
    id: 10,
    title: "ML Benchmark Pipelines",
    description:
      "Client-commissioned ML and cybersecurity benchmark pipelines applying Random Forest, XGBoost, 1D-CNN, LSTM, Autoencoders, K-Means clustering, and Q-learning agents across multiple problem domains.",
    tags: ["Python", "scikit-learn", "TensorFlow", "XGBoost"],
    category: "AI / ML",
    image: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=800&h=450&fit=crop&auto=format",
  },
  {
    id: 11,
    title: "Brand Booklets & Print Collateral",
    description:
      "Designed 3 complete multi-page booklets — the Muse By Seen artisan product catalogue, WWIC Cohort-III annual incubation booklet, and the BIC USA Exchange Program record — covering editorial layout, visual identity, and print-ready production.",
    tags: ["Canva", "Adobe Suite", "Brand Design", "Print"],
    category: "Design",
    image: "/projects/brand-booklets.webp",
    booklets: [
      {
        title: "Muse By Seen",
        subtitle: "Artisan Product Catalogue",
        totalPages: 30,
        pdfUrl: "/booklets/Muse%20By%20Seen%20-%20Booklet.pdf",
        pages: [
          "/booklets/previews/muse-by-seen-p1.webp",
          "/booklets/previews/muse-by-seen-p2.webp",
          "/booklets/previews/muse-by-seen-p3.webp",
          "/booklets/previews/muse-by-seen-p4.webp",
          "/booklets/previews/muse-by-seen-p5.webp",
          "/booklets/previews/muse-by-seen-p6.webp",
        ],
      },
      {
        title: "WWIC Cohort-III",
        subtitle: "Annual Incubation Booklet",
        totalPages: 73,
        pdfUrl: "/booklets/Booklet%20(Cohort-III).pdf",
        pages: [
          "/booklets/previews/cohort-iii-p1.webp",
          "/booklets/previews/cohort-iii-p2.webp",
          "/booklets/previews/cohort-iii-p3.webp",
          "/booklets/previews/cohort-iii-p4.webp",
          "/booklets/previews/cohort-iii-p5.webp",
          "/booklets/previews/cohort-iii-p6.webp",
        ],
      },
      {
        title: "Exchange Program",
        subtitle: "BIC USA Capacity-Building Record",
        totalPages: 28,
        pdfUrl: "/booklets/EXCHANGE%20PROGRAM%20-%20Record.pdf",
        pages: [
          "/booklets/previews/exchange-program-p1.webp",
          "/booklets/previews/exchange-program-p2.webp",
          "/booklets/previews/exchange-program-p3.webp",
          "/booklets/previews/exchange-program-p4.webp",
          "/booklets/previews/exchange-program-p5.webp",
          "/booklets/previews/exchange-program-p6.webp",
        ],
      },
    ],
  },
];

const EXPERIENCE = [
  {
    id: 1,
    type: "Work",
    role: "Co-Founder & Lead Strategist",
    company: "TriSyn Media",
    period: "Nov 2025 – Oct 2026",
    bullets: [
      "Rebranded an artisan business for international market entry, leading name selection, logo design, product catalog, and full print collateral (flyers, standee, visiting cards), and migrating existing social accounts to the new identity across platforms.",
      "Retained a 10+ long-term client base by delivering data-driven marketing strategies and acquired first paying clients within 3 months through market segmentation and personalised outreach targeting local SMEs.",
    ],
  },
  {
    id: 2,
    type: "Work",
    role: "Social Media Manager Intern",
    company: "Public Administration Association of Pakistan",
    period: "Aug 2025 – Feb 2026",
    bullets: [
      "Grew the organisation's LinkedIn to 1,000+ organic followers with zero ad spend, publishing 160+ strategic posts and using monthly analytics to continuously refine content format, timing, and engagement rate.",
      "Sustained an upward engagement trend over 6 months by maintaining content consistency and adapting strategy based on monthly analytics.",
    ],
  },
  {
    id: 3,
    type: "Volunteer",
    role: "Ambassador — Lincoln Corner",
    company: "University of Sargodha",
    period: "Apr 2025 – Mar 2026",
    bullets: [
      "Progressed from attendee to facilitator, delivering sessions to university students on graphic design and to school students on space exploration and generative AI, including hands-on prompt engineering workshops.",
      "Grew from volunteer to operations lead over a 1-year tenure, independently planning events, coordinating speakers, and managing end-to-end execution across 50+ programmes serving 8,000+ visitors.",
    ],
  },
  {
    id: 4,
    type: "Volunteer",
    role: "Ambassador",
    company: "Bano Qabil, Alkhidmat Foundation",
    period: "Aug 2025 – Jan 2026",
    bullets: [
      "Recognised as a top-performing volunteer with a fully funded sponsorship to the International Volunteer Day (IVD 3.0) Conference, Islamabad, evaluated 2,000+ exam papers for result analytics and coordinated candidate registration and invigilation for 10,000+ students across a 500-person volunteer team.",
    ],
  },
  {
    id: 5,
    type: "Volunteer",
    role: "Social Media Manager",
    company: "MFKNBS, University of Sargodha",
    period: "Dec 2025 – Present",
    bullets: [
      "Improved page consistency and content quality on the department's official Facebook page, curating, editing, and publishing content from an 8-member media team to maintain 25+ posts monthly and generate 4,000+ impressions through a structured publishing calendar after a period of irregular posting.",
    ],
  },
  {
    id: 6,
    type: "Volunteer",
    role: "Event Management Lead",
    company: "MFKNBS & WWIC, University of Sargodha",
    period: "Apr 2025 – Dec 2025",
    bullets: [
      "Delivered smooth execution across 3 large-scale institutional events, CEO Forum, SEE Pakistan Regional Round, and 3rd ICSB Conference, managing sponsor relations, stall allotments, and on-site logistics for 150+ student-led startups, resolving on-site challenges in real time and earning repeat assignment for all subsequent events.",
    ],
  },
];

const SKILL_GROUPS = [
  {
    category: "Data & Analytics",
    Icon: BarChart3,
    items: [
      "Python (Pandas, Viz)",
      "SQL (MySQL)",
      "Power BI",
      "Tableau",
      "MS Excel (Advanced)",
      "Data Visualization",
      "SPSS",
      "Statistical Analysis",
    ],
  },
  {
    category: "AI & Marketing",
    Icon: Megaphone,
    items: [
      "Digital Marketing",
      "SEO",
      "Social Media Marketing",
      "AI Automation",
      "Prompt Engineering",
      "Brand Strategy",
      "Content Strategy",
      "Campaign Analytics",
    ],
  },
  {
    category: "Design & Tools",
    Icon: Palette,
    items: [
      "Canva",
      "Graphic Design",
      "Adobe Suite",
      "HTML / CSS / JS",
      "Figma",
      "Git",
      "Google Workspace",
      "Project Management",
    ],
  },
];

const CERTIFICATES_FEATURED = [
  {
    id: 6,
    title: "Google Advanced Data Analytics",
    issuer: "Google / Coursera",
    year: "Dec 2026",
    url: "https://www.coursera.org/account/accomplishments/professional-cert/JB1H7881AMI7",
    image: "/certs/Coursera JB1H7881AMI7.jpg"
  },
  {
    id: 1,
    title: "McKinsey Forward Program",
    issuer: "McKinsey / Credly",
    year: "Jun 2026",
    url: "https://www.credly.com/badges/38354f21-6d7d-4119-9163-2d739f00d75e",
    image: "/certs/Forward20260629-32-qtn9d6.jpg"
  },
  {
    id: 2,
    title: "Google Digital Marketing & E-commerce Specialization",
    issuer: "Google / Coursera",
    year: "Jan 2026",
    url: "https://coursera.org/verify/specialization/A3WC44SLAHOQ",
    image: "/certs/Coursera A3WC44SLAHOQ.jpg"
  },
  {
    id: 3,
    title: "Google Prompting Essentials Specialization",
    issuer: "Google / Coursera",
    year: "Jan 2026",
    url: "https://coursera.org/verify/specialization/4IXLR5OBX1TU",
    image: "/certs/Coursera 4IXLR5OBX1TU.jpg"
  },
  {
    id: 4,
    title: "Python for Everybody Specialization",
    issuer: "Univ. of Michigan / Coursera",
    year: "Mar 2025",
    url: "https://coursera.org/verify/specialization/D4LG2BZMQQW1",
    image: "/certs/Coursera D4LG2BZMQQW1.jpg"
  },
  {
    id: 5,
    title: "Intuit Academy Bookkeeping Specialization",
    issuer: "Intuit / Coursera",
    year: "Jun 2025",
    url: "https://coursera.org/verify/specialization/9HURB96FLV6S",
    image: "/certs/Coursera 9HURB96FLV6S.jpg"
  },
];

// ─── HELPERS ─────────────────────────────────────────────────────────────────

function fadeUp(delay = 0) {
  return {
    initial: { opacity: 0, y: 14 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: "some" as const, margin: "120px 0px" },
    transition: {
      duration: 0.24,
      delay: Math.min(delay, 0.12),
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  };
}

function SectionLabel({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className="flex items-center gap-3 mb-3">
      {/* <span className="h-px w-4 md:w-8 bg-primary block" /> */}
      <span
        className={`inline-block text-primary text-[10px] md:text-xs font-semibold tracking-[0.06em] md:tracking-[0.18em] uppercase leading-snug ${className}`}
      >
        {children}
      </span>
    </div>
  );
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2
      className="text-[clamp(1.9rem,7vw,5.5rem)] font-black uppercase leading-[0.95] text-foreground"
      style={{ fontFamily: "var(--font-display)" }}
    >
      {children}
    </h2>
  );
}

// ─── INTERSECTION ANIMATION ──────────────────────────────────────────────────

const NICHES = ["Marketing Strategy", "Data Analytics", "AI & Automation", "Brand Design"];

function IntersectionLine() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % NICHES.length);
    }, 2600);
    return () => clearInterval(timer);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22, delay: 0.03, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="flex flex-col gap-1"
    >
      {/* Label line */}
      <p className="text-sm md:text-base text-muted-foreground font-normal tracking-wide">
        I sit at the intersection of
      </p>

      {/* Animated niche word — large and prominent */}
      <div className="relative inline-block w-fit">
        <AnimatePresence mode="wait">
          <motion.span
            key={index}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="inline-block text-[clamp(1.8rem,5vw,3.2rem)] font-black uppercase leading-none tracking-tight text-primary"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {NICHES[index]}
          </motion.span>
        </AnimatePresence>
        <motion.span
          key={`line-${index}`}
          className="absolute -bottom-1 left-0 right-0 h-[3px] bg-primary block rounded-full"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: [0, 1, 1, 0] }}
          transition={{
            duration: 2.5,
            times: [0, 0.14, 0.82, 1],
            ease: "easeInOut",
          }}
          style={{ transformOrigin: "left center" }}
        />
      </div>

      {/* Tagline */}
      <p className="text-sm md:text-base text-muted-foreground font-normal mt-2 max-w-md leading-relaxed">
        Turning data into decisions, ideas into brands, and models into products.
      </p>
    </motion.div>
  );
}

// ─── SECTIONS ────────────────────────────────────────────────────────────────

function Hero() {
  return (
    <section
      id="hero"
      className="relative h-auto md:h-[100svh] flex items-center pt-24 md:pt-16 pb-12 md:pb-0 overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse at 10% 65%, rgba(255,101,32,0.13) 0%, transparent 55%), radial-gradient(ellipse at 80% 10%, rgba(255,101,32,0.07) 0%, transparent 50%), #08080f",
      }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      <div className="relative max-w-screen-2xl mx-auto px-8 sm:px-12 py-6 w-full">
        <div className="max-w-5xl">
          <div className="mb-5 md:mb-7">
            <SectionLabel className="translate-y-[1rem] md:translate-y-[2rem]">Business × Technology × Design</SectionLabel>
          </div>

          <h1
            className="text-[clamp(3.75rem,12vw,10rem)] font-black leading-[0.88] tracking-tight uppercase text-foreground mb-5 md:mb-8"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Muhammad
            <br />
            <span className="text-primary">Kamal.</span>
          </h1>

          <IntersectionLine />

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, delay: 0.06, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="mt-7 flex gap-3"
          >
            <button
              onClick={() =>
                document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })
              }
              className="group flex items-center gap-2 px-4 py-2.5 md:px-7 md:py-3.5 text-sm md:text-base bg-primary text-primary-foreground font-semibold rounded hover:opacity-90 transition-all"
            >
              See Projects
              <ArrowRight
                size={14}
                className="group-hover:translate-x-1 transition-transform"
              />
            </button>
            <button
              onClick={() =>
                document.getElementById("walkthrough")?.scrollIntoView({ behavior: "smooth" })
              }
              className="flex items-center gap-2 px-4 py-2.5 md:px-7 md:py-3.5 text-sm md:text-base border border-border text-foreground font-semibold rounded hover:border-primary/50 hover:bg-primary/5 transition-all"
            >
              <Play size={13} className="text-primary" fill="currentColor" />
              Read My Journey
            </button>
          </motion.div>
        </div>

        <div className="absolute top-1/2 -translate-y-1/2 right-6 hidden lg:flex flex-col gap-3">
          {[
            { value: "15+", label: "Projects" },
            { value: "2+", label: "Years Exp." },
            { value: "70+", label: "Certificates" },
          ].map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22, delay: 0.06 + i * 0.03, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="bg-card/80 backdrop-blur border border-border rounded-lg px-5 py-3 text-right"
            >
              <div
                className="text-3xl font-black text-primary leading-none"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {s.value}
              </div>
              <div className="text-xs text-muted-foreground mt-0.5">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-10 md:h-20 bg-gradient-to-t from-background to-transparent pointer-events-none" />
    </section>
  );
}

const WALKTHROUGH_YOUTUBE_ID = "CBP2-CxzDd8";

function Walkthrough() {
  const [playing, setPlaying] = useState(false);
  const [posterSrc, setPosterSrc] = useState("/walkthrough-poster.webp");

  return (
    <section id="walkthrough" className="py-14 md:py-20 px-8 sm:px-12">
      <div className="max-w-4xl mx-auto">
        <motion.div {...fadeUp(0)} className="mb-8 md:mb-12">
          <SectionLabel>The Story So Far</SectionLabel>
          <SectionHeading>Walkthrough</SectionHeading>
        </motion.div>

        <motion.div
          {...fadeUp(0.05)}
          className="relative rounded-2xl overflow-hidden bg-card border border-border aspect-video group"
        >
          {playing ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${WALKTHROUGH_YOUTUBE_ID}?autoplay=1&rel=0`}
              title="Muhammad Kamal — Journey Walkthrough"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="w-full h-full border-0"
            />
          ) : (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              aria-label="Play Journey Walkthrough video"
              className="relative w-full h-full block text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <img
                src={posterSrc}
                width={1920}
                height={1080}
                decoding="async"
                alt="Muhammad Kamal — 30-second portfolio walkthrough"
                onError={() => {
                  if (posterSrc === "/walkthrough-poster.webp") {
                    setPosterSrc("/walkthrough-poster.png");
                  } else {
                    setPosterSrc(`https://i.ytimg.com/vi/${WALKTHROUGH_YOUTUBE_ID}/maxresdefault.jpg`);
                  }
                }}
                className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/25 group-hover:bg-black/15 transition-colors" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="w-20 h-20 rounded-full bg-primary flex items-center justify-center shadow-xl shadow-primary/30 group-hover:scale-110 transition-transform">
                  <Play size={28} className="text-white ml-1" fill="white" />
                </span>
              </div>
            </button>
          )}
        </motion.div>
      </div>
    </section>
  );
}

function BookletShowcaseModal({
  booklets,
  onClose,
}: {
  booklets: BookletPreview[];
  onClose: () => void;
}) {
  const [bookletIdx, setBookletIdx] = useState(0);
  const [pageIdx, setPageIdx] = useState(0);

  const active = booklets[bookletIdx];
  const totalPreviews = active.pages.length;

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") setPageIdx((i) => Math.max(0, i - 1));
      else if (e.key === "ArrowRight") setPageIdx((i) => Math.min(totalPreviews - 1, i + 1));
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose, totalPreviews]);

  const handleSelectBooklet = (idx: number) => {
    setBookletIdx(idx);
    setPageIdx(0);
  };

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex flex-col bg-background/95 backdrop-blur-md p-4 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Brand Booklets Preview"
    >
      {/* Top Bar */}
      <div
        className="w-full max-w-6xl mx-auto flex items-center justify-between gap-3 flex-wrap pb-3 border-b border-border"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
          {booklets.map((b, idx) => (
            <button
              key={b.title}
              type="button"
              onClick={() => handleSelectBooklet(idx)}
              className={`flex-none px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                idx === bookletIdx
                  ? "bg-primary text-primary-foreground"
                  : "bg-card border border-border text-muted-foreground hover:border-primary/40 hover:text-foreground"
              }`}
            >
              {b.title}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <a
            href={active.pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-secondary hover:bg-primary/15 text-foreground hover:text-primary text-xs font-semibold transition-colors"
          >
            Open Full PDF <ExternalLink size={12} />
          </a>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="bg-secondary/80 hover:bg-secondary text-foreground p-2 rounded-full transition-colors cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>
      </div>

      {/* Main Viewer */}
      <div
        className="flex-1 w-full max-w-6xl mx-auto flex flex-col items-center justify-center min-h-0 py-3 gap-3"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="text-center">
          <p className="text-foreground font-semibold text-sm">{active.subtitle}</p>
          <p className="text-muted-foreground text-xs mt-0.5 tabular-nums">
            Preview {pageIdx + 1} / {totalPreviews} · {active.totalPages} pages total
          </p>
        </div>

        <div className="relative flex-1 w-full min-h-0 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => setPageIdx((i) => Math.max(0, i - 1))}
            disabled={pageIdx === 0}
            aria-label="Previous page"
            className="flex-none p-2 rounded-full bg-card border border-border text-foreground hover:border-primary/50 disabled:opacity-30 disabled:pointer-events-none transition-all cursor-pointer"
          >
            <ChevronLeft size={20} />
          </button>

          <img
            key={`${bookletIdx}-${pageIdx}`}
            src={active.pages[pageIdx]}
            alt={`${active.title} preview page ${pageIdx + 1}`}
            className="max-h-[60vh] sm:max-h-[65vh] max-w-[calc(100%-6rem)] w-auto object-contain rounded-lg shadow-2xl border border-border bg-card"
          />

          <button
            type="button"
            onClick={() => setPageIdx((i) => Math.min(totalPreviews - 1, i + 1))}
            disabled={pageIdx === totalPreviews - 1}
            aria-label="Next page"
            className="flex-none p-2 rounded-full bg-card border border-border text-foreground hover:border-primary/50 disabled:opacity-30 disabled:pointer-events-none transition-all cursor-pointer"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Thumbnail Strip */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar max-w-full pt-1">
          {active.pages.map((src, idx) => (
            <button
              key={src}
              type="button"
              onClick={() => setPageIdx(idx)}
              aria-label={`View page ${idx + 1}`}
              className={`flex-none h-14 sm:h-16 aspect-[3/4] rounded-md overflow-hidden border transition-all cursor-pointer ${
                idx === pageIdx
                  ? "border-primary ring-2 ring-primary/40 opacity-100"
                  : "border-border opacity-60 hover:opacity-100"
              }`}
            >
              <img
                src={src}
                alt={`${active.title} thumb ${idx + 1}`}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      </div>
    </div>,
    document.body
  );
}

export function ProjectCard({
  p,
  i = 0,
  lazy = false,
}: {
  p: Project;
  i?: number;
  lazy?: boolean;
}) {
  const [showBooklets, setShowBooklets] = useState(false);
  const hasBooklets = Boolean(p.booklets && p.booklets.length > 0);

  return (
    <motion.article
      {...fadeUp(i * 0.04)}
      className="group bg-card border border-border rounded-xl overflow-hidden flex flex-col hover:border-primary/40 hover:-translate-y-1 transition-all duration-300"
    >
      <div
        className={`relative w-full aspect-video overflow-hidden bg-secondary ${hasBooklets ? "cursor-pointer" : ""}`}
        onClick={hasBooklets ? () => setShowBooklets(true) : undefined}
      >
        <img
          src={p.image}
          width={800}
          height={450}
          loading={lazy ? "lazy" : "eager"}
          decoding="async"
          alt={p.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card/60 to-transparent" />
        <span className="absolute top-3 left-3 text-xs text-primary font-semibold tracking-widest uppercase bg-background/80 backdrop-blur px-2.5 py-1 rounded-full">
          {p.category}
        </span>
        {p.status === "In Progress" && (
          <span className="absolute bottom-3 left-3 text-xs font-semibold bg-amber-500/20 text-amber-400 border border-amber-500/30 backdrop-blur-sm px-2 py-1 rounded-full">
            In Progress
          </span>
        )}
        {(p.githubUrl || p.liveUrl || hasBooklets) && (
          <div className="absolute top-3 right-3 flex gap-1.5 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity">
            {hasBooklets && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setShowBooklets(true);
                }}
                className="h-7 px-2.5 rounded-full bg-background/80 backdrop-blur flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                aria-label={`Preview ${p.title}`}
                title="Preview Booklets"
              >
                <BookOpen size={13} />
                <span>Preview</span>
              </button>
            )}
            {p.githubUrl && (
              <a
                href={p.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="w-7 h-7 rounded-full bg-background/80 backdrop-blur flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                aria-label={`${p.title} GitHub`}
                title="GitHub Repository"
              >
                <Github size={13} />
              </a>
            )}
            {p.liveUrl && (
              <a
                href={p.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="w-7 h-7 rounded-full bg-background/80 backdrop-blur flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                aria-label={`${p.title} live link`}
                title="Live Demo"
              >
                <ExternalLink size={13} />
              </a>
            )}
          </div>
        )}
      </div>

      {showBooklets && p.booklets && (
        <BookletShowcaseModal
          booklets={p.booklets}
          onClose={() => setShowBooklets(false)}
        />
      )}

      <div className="p-5 flex flex-col gap-3 flex-1">
        <h3
          className="text-xl font-bold text-foreground leading-snug"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {p.title}
        </h3>
        <p className="text-muted-foreground text-sm leading-relaxed flex-1">{p.description}</p>
        <div className="flex flex-wrap gap-2 pt-3 border-t border-border">
          {p.tags.map((t) => (
            <span
              key={t}
              className="text-xs px-2.5 py-1 rounded-full bg-secondary text-muted-foreground font-medium"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

export { PROJECTS };

function Projects() {
  const featured = PROJECTS.slice(0, 3);
  return (
    <section id="projects" className="py-14 md:py-20">
      <div className="max-w-screen-2xl mx-auto px-8 sm:px-12">
        <motion.div
          {...fadeUp(0)}
          className="flex items-end justify-between mb-8 md:mb-12 flex-wrap gap-4"
        >
          <div>
            <SectionLabel>Built to Solve</SectionLabel>
            <SectionHeading>Projects</SectionHeading>
          </div>
          <Link
            to="/projects"
            className="flex items-center gap-2 text-sm text-primary font-semibold hover:opacity-80 transition-opacity"
          >
            View All Projects
            <ArrowRight size={14} />
          </Link>
        </motion.div>
      </div>

      {/* Mobile: horizontal scroll — Desktop: grid */}
      <div className="md:hidden max-w-screen-2xl mx-auto">
        <div
          className="flex gap-4 overflow-x-auto px-4 pb-2 no-scrollbar"
          style={{ scrollSnapType: "x mandatory", overscrollBehaviorX: "contain", touchAction: "pan-x" }}
        >
          {featured.map((p, i) => (
            <div key={p.id} className="flex-none w-72" style={{ scrollSnapAlign: "start" }}>
              <ProjectCard p={p} i={i} />
            </div>
          ))}
        </div>
      </div>

      {/* Desktop: grid */}
      <div className="hidden md:block max-w-screen-2xl mx-auto px-12">
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-5">
          {featured.map((p, i) => (
            <ProjectCard key={p.id} p={p} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturedCertCard({
  cert,
  onImageClick,
}: {
  cert: (typeof CERTIFICATES_FEATURED)[number];
  onImageClick: (url: string) => void;
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = cert.image && !imgFailed;

  const handleImageClick = () => {
    if (
      typeof window !== "undefined" &&
      (window.innerWidth < 768 || window.matchMedia("(hover: none)").matches)
    ) {
      onImageClick(cert.image);
    }
  };

  return (
    <div
      className="flex-none w-60 md:w-72 bg-card border border-border rounded-xl p-5 flex flex-col gap-3 hover:border-primary/40 transition-all"
      style={{ scrollSnapAlign: "start" }}
    >
      {showImage ? (
        <div
          onClick={handleImageClick}
          className="w-full aspect-[4/3] rounded-lg overflow-hidden relative group bg-secondary/50 cursor-pointer md:cursor-default"
        >
          <div className="block w-full h-full relative">
            <img
              src={`/certs/thumbs/${cert.image.split("/").pop()?.replace(/\.[^/.]+$/, "")}-640w.webp`}
              width={640}
              height={480}
              loading="eager"
              decoding="async"
              alt={cert.title}
              className="w-full h-auto object-contain transition-opacity duration-200"
              style={{ imageRendering: "-webkit-optimize-contrast" }}
              onError={() => setImgFailed(true)}
            />
            <button
              onClick={(e) => {
                e.stopPropagation();
                onImageClick(cert.image);
              }}
              className="absolute top-2 right-2 bg-black/60 hover:bg-black/80 text-white p-1.5 rounded-md opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1 backdrop-blur-sm cursor-pointer"
              title="View Certificate"
            >
              <ExternalLink size={14} />
              <span className="text-xs font-medium pr-1">View</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="w-full aspect-[4/3] rounded-lg bg-secondary flex items-center justify-center group hover:bg-primary/10 transition-colors">
          <Award
            size={28}
            className="text-primary opacity-40 group-hover:opacity-70 transition-opacity"
          />
        </div>
      )}
      <div className="flex-1">
        <p className="text-foreground font-semibold text-sm leading-snug">{cert.title}</p>
        <p className="text-muted-foreground text-xs mt-1">{cert.issuer}</p>
      </div>
      <div className="flex items-center justify-between pt-2 border-t border-border">
        <span className="text-xs font-semibold text-primary">{cert.year}</span>
        <a
          href={cert.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors"
        >
          Verify <ExternalLink size={11} />
        </a>
      </div>
    </div>
  );
}

function Certificates() {
  const ref = useRef<HTMLDivElement>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section id="certificates" className="py-14 md:py-20 overflow-hidden">
      <div className="max-w-screen-2xl mx-auto px-8 sm:px-12 mb-8 md:mb-12">
        <motion.div {...fadeUp(0)} className="flex items-end justify-between flex-wrap gap-4">
          <div>
            <SectionLabel>Always Learning</SectionLabel>
            <SectionHeading>Certificates</SectionHeading>
          </div>
          <Link
            to="/certificates"
            className="flex items-center gap-2 text-sm text-primary font-semibold hover:opacity-80 transition-opacity"
          >
            View All Certificates
            <ArrowRight size={14} />
          </Link>
        </motion.div>
      </div>

      <div className="max-w-screen-2xl mx-auto overflow-hidden">
        <div
          ref={ref}
          className="flex gap-4 overflow-x-auto px-8 sm:px-12 pb-2 no-scrollbar"
          style={{ scrollSnapType: "x mandatory", overscrollBehaviorX: "contain", touchAction: "pan-x" }}
        >
        {CERTIFICATES_FEATURED.map((c) => (
          <FeaturedCertCard
            key={c.id}
            cert={c}
            onImageClick={setSelectedImage}
          />
        ))}

        {/* View all card */}
        <div
          className="flex-none w-60 md:w-72"
          style={{ scrollSnapAlign: "start" }}
        >
          <Link
            to="/certificates"
            className="h-full min-h-[220px] bg-card border border-dashed border-primary/30 rounded-xl p-5 flex flex-col items-center justify-center gap-3 hover:border-primary/60 hover:bg-primary/5 transition-all group"
          >
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
              <ArrowRight size={18} className="text-primary" />
            </div>
            <div className="text-center">
              <p className="text-foreground font-semibold text-sm">View All Certificates</p>
              <p className="text-muted-foreground text-xs mt-1">70+ credentials verified</p>
            </div>
          </Link>
        </div>
        </div>
      </div>

      {/* Full-size Image Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-background/90 backdrop-blur-sm"
          onClick={() => setSelectedImage(null)}
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 sm:top-8 sm:right-8 bg-secondary/80 hover:bg-secondary text-foreground p-2 rounded-full transition-colors z-[51]"
          >
            <X size={24} />
          </button>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="relative max-w-5xl w-full max-h-[85vh] flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedImage}
              alt="Full size certificate"
              className="max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl"
            />
          </motion.div>
        </div>
      )}
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="py-14 md:py-20 px-8 sm:px-12">
      <div className="max-w-screen-2xl mx-auto">
        <motion.div {...fadeUp(0)} className="mb-8 md:mb-12">
          <SectionLabel>Where I've Shown Up</SectionLabel>
          <SectionHeading>Experience</SectionHeading>
        </motion.div>

        <div className="relative flex flex-col gap-6">
          <div className="absolute left-[7px] top-2 bottom-2 w-px bg-border hidden md:block" />

          {EXPERIENCE.map((e, i) => (
            <motion.div key={e.id} {...fadeUp(i * 0.08)} className="md:pl-12 relative">
              <div className="absolute left-0 top-6 w-3.5 h-3.5 rounded-full bg-primary ring-4 ring-background hidden md:block" />

              <div className="bg-card border border-border rounded-xl p-6 md:p-8 hover:border-primary/30 transition-all">
                <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <h3
                        className="text-xl md:text-2xl font-bold text-foreground leading-tight"
                        style={{ fontFamily: "var(--font-display)" }}
                      >
                        {e.role}
                      </h3>
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full font-semibold self-center ${
                          e.type === "Work"
                            ? "bg-primary/15 text-primary"
                            : "bg-secondary text-muted-foreground"
                        }`}
                      >
                        {e.type}
                      </span>
                    </div>
                    <p className="text-primary text-sm font-semibold">{e.company}</p>
                  </div>
                  <span className="text-xs text-muted-foreground bg-secondary px-3 py-1.5 rounded-full flex-none">
                    {e.period}
                  </span>
                </div>
                <ul className="flex flex-col gap-2">
                  {e.bullets.map((b, bi) => (
                    <li key={bi} className="flex gap-2 text-sm text-muted-foreground leading-relaxed">
                      <span className="text-primary mt-1.5 flex-none">›</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="py-14 md:py-20 px-8 sm:px-12">
      <div className="max-w-screen-2xl mx-auto">
        <motion.div {...fadeUp(0)} className="mb-8 md:mb-12">
          <SectionLabel>How I Operate</SectionLabel>
          <SectionHeading>Skills</SectionHeading>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {SKILL_GROUPS.map((s, i) => (
            <motion.div
              key={s.category}
              {...fadeUp(i * 0.1)}
              className="bg-card border border-border rounded-xl p-6"
            >
              <div className="flex items-center gap-3 mb-5 pb-4 border-b border-border">
                <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center flex-none">
                  <s.Icon size={17} className="text-primary" />
                </div>
                <h3
                  className="font-bold text-foreground text-xl leading-tight"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {s.category}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {s.items.map((item) => (
                  <span
                    key={item}
                    className="text-xs px-3 py-1.5 rounded-full bg-secondary text-muted-foreground font-medium hover:bg-primary/10 hover:text-primary transition-colors cursor-default"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch("https://formspree.io/f/xpwlqbwn", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setSent(true);
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact" className="py-14 md:py-20 px-8 sm:px-12">
      <div className="max-w-3xl mx-auto text-center">
        <motion.div {...fadeUp(0)} className="mb-5 flex flex-col items-center">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-primary text-[10px] md:text-xs font-semibold tracking-[0.06em] md:tracking-[0.18em] uppercase leading-snug">Get in Touch</span>
          </div>
          <h2
            className="text-[clamp(2.8rem,7vw,5.5rem)] font-black uppercase leading-[0.95] text-foreground"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {"Let's Build"}
            <br />
            <span className="text-primary">{"Something."}</span>
          </h2>
        </motion.div>

        <motion.p
          {...fadeUp(0.08)}
          className="text-muted-foreground mb-6 md:mb-10 leading-relaxed"
        >
          Open to full-time roles, research collaborations, freelance projects, and interesting
          problems.
        </motion.p>

        <motion.div {...fadeUp(0.14)} className="flex flex-wrap gap-3 mb-8 md:mb-12 justify-center">
          {[
            {
              Icon: Mail,
              label: "Email",
              href: "mailto:muhammad.kamal.hq@gmail.com",
            },
            {
              Icon: Linkedin,
              label: "LinkedIn",
              href: "https://www.linkedin.com/in/muhammadkamalofficial",
            },
            { Icon: Github, label: "GitHub", href: "https://github.com/kamal-hq/" },
            { Icon: Download, label: "Download CV", href: "/Muhammad-Kamal-CV.pdf", download: true },
          ].map(({ Icon, label, href, download }) => (
            <a
              key={label}
              href={href}
              download={download || undefined}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="flex items-center gap-2 px-3 py-2.5 md:px-5 bg-card border border-border rounded-full text-sm font-medium text-foreground hover:border-primary/50 hover:text-primary hover:bg-primary/5 transition-all"
              aria-label={label}
            >
              <Icon size={14} />
              <span className="hidden md:inline">{label}</span>
            </a>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 text-left">
          <motion.div
            {...fadeUp(0.2)}
            className="bg-card border border-border rounded-xl p-6 md:p-8"
          >
            <h3
              className="text-2xl font-bold text-foreground mb-6"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Send a Message
            </h3>

            {sent ? (
              <div className="py-16 flex flex-col items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-primary text-xl font-black">✓</span>
                </div>
                <p className="text-foreground font-semibold text-sm">
                  {"Message sent! I'll get back to you soon."}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Your name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                    className="px-4 py-3 bg-secondary border border-border rounded-lg text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:border-primary/60 transition-colors"
                  />
                  <input
                    type="email"
                    placeholder="Your email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    required
                    className="px-4 py-3 bg-secondary border border-border rounded-lg text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:border-primary/60 transition-colors"
                  />
                </div>
                <textarea
                  placeholder="What would you like to discuss?"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  required
                  rows={5}
                  className="px-4 py-3 bg-secondary border border-border rounded-lg text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:border-primary/60 transition-colors resize-none"
                />
                <button
                  type="submit"
                  className="group flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:opacity-90 transition-all w-full"
                >
                  Send Message
                  <ArrowRight
                    size={15}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </button>
              </form>
            )}
          </motion.div>

          <motion.div
            {...fadeUp(0.26)}
            className="hidden md:flex bg-card border border-border rounded-xl overflow-hidden min-h-72 relative"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d108208.76133120258!2d72.6146311779341!3d32.05507889363637!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39217439502694e3%3A0x55e1bad6edcbbc70!2sSargodha%2C%20Pakistan!5e0!3m2!1sen!2s!4v1791632529674!5m2!1sen!2s"
              className="w-full h-full min-h-72 border-0 grayscale"
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              title="Sargodha, Pakistan"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── PAGE ─────────────────────────────────────────────────────────────────────

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Walkthrough />
      <Projects />
      <Certificates />
      <Experience />
      <Skills />
      <Contact />
    </main>
  );
}
