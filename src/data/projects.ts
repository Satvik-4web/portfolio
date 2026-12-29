export interface ArchitectureStep {
  step: string;
  name: string;
  detail: string;
}

export interface PreviewAsset {
  label: string;
  src: string;
  caption: string;
}

export interface Project {
  slug: string;
  number: string;
  name: string;
  category: string;
  pathLabel: string;
  description: string;
  detailedOverview: string;
  stack: string[];
  repoUrl?: string;
  liveUrl?: string;
  allowIframe?: boolean;
  previewAssets?: PreviewAsset[];
  statusTag?: string;
  highlights: string[];
  metrics?: { label: string; value: string }[];
  architectureSteps: ArchitectureStep[];
}

export interface SecondaryProject {
  slug: string;
  number: string;
  name: string;
  category: string;
  domain: 'AI & ML' | 'Full-Stack & DB';
  description: string;
  stack: string[];
  repoUrl: string;
  liveUrl?: string;
  statusTag: string;
  highlights: string[];
}

export const featuredProjects: Project[] = [
  {
    slug: "scenenav-ai",
    number: "01",
    name: "SceneNav AI",
    category: "GPS-Denied Visual Localization · Major Project 01",
    pathLabel: "~/projects/SceneNav-AI",
    description: "Deep-learning pipeline matching aerial camera frames to satellite map tiles to estimate location without GPS, addressing a DRDO DIA-CoE (ADE Lab) problem statement.",
    detailedOverview: "Built an evaluation workflow on real satellite imagery and GeoTIFF rasters with multi-signal confidence scoring to flag unreliable predictions, then fused visual position estimates with an Extended Kalman Filter to stabilize tracking under noisy measurements.",
    stack: ["Python", "PyTorch", "OpenCV", "EKF", "GeoTIFF", "Satellite Imagery"],
    repoUrl: "https://github.com/Satvik-4web/SceneNav-AI",
    previewAssets: [
      {
        label: "GeoTIFF Localization",
        src: "previews/scenenav-live.png",
        caption: "Live SceneNav AI matching dashboard showing RANSAC inliers & estimated query footprint on GeoTIFF raster"
      },
      {
        label: "Munich Eval Demo",
        src: "previews/scenenav-munich.png",
        caption: "Multi-temporal registration blend & forensic QA evaluation workflow"
      }
    ],
    statusTag: "major project · drdo dia-coe aligned",
    highlights: [
      "Deep-learning pipeline matching aerial camera frames with satellite map tiles without GPS",
      "Evaluation workflow using real satellite imagery and GeoTIFF rasters with multi-signal confidence scoring",
      "Extended Kalman Filter (EKF) sensor fusion stabilizing noisy and intermittent visual observations",
      "Includes interactive matching & homography verification dashboard"
    ],
    metrics: [
      { label: "Domain", value: "DRDO DIA-CoE" },
      { label: "Rasters", value: "GeoTIFF" },
      { label: "Fusion", value: "EKF + Multi-Signal" }
    ],
    architectureSteps: [
      { step: "01", name: "Aerial Frame Capture", detail: "Ingests nadir aerial camera frames under simulated GPS denial" },
      { step: "02", name: "PyTorch / OpenCV Match", detail: "Extracts visual descriptors and geometric RANSAC correspondences" },
      { step: "03", name: "GeoTIFF Satellite Alignment", detail: "Projects query footprint bounds onto georeferenced satellite tiles" },
      { step: "04", name: "Confidence Scoring", detail: "Multi-signal telemetry gate flags unreliable or ambiguous matches" },
      { step: "05", name: "Extended Kalman Filter", detail: "Fuses intermittent visual fixes with inertial predictions cleanly" }
    ]
  },
  {
    slug: "coframe",
    number: "02",
    name: "COFRAME",
    category: "Collaborative Human-AI Workspace · Major Project 02",
    pathLabel: "~/projects/coframe",
    description: "Real-time collaborative workspace where humans and AI agents co-edit a shared project artifact — NOVA generates product requirements and PIXEL plans implementation.",
    detailedOverview: "Built with versioned context, shared-state synchronization, stale-update detection, and conflict checks — supported by AI review, human approval gates, and controlled agent recovery.",
    stack: ["React", "TypeScript", "FastAPI", "Supabase", "WebSockets", "AI Agents"],
    repoUrl: "https://github.com/Satvik-4web/coframe",
    previewAssets: [
      {
        label: "Live Workspace",
        src: "previews/coframe-live.png",
        caption: "COFRAME workspace live view showing artifact v3, team presence, and human-AI refinement banner"
      },
      {
        label: "Proposals & Attribution",
        src: "previews/coframe-proposals.png",
        caption: "Multi-agent attribution cards & approval-gated conflict checks across contributors"
      }
    ],
    statusTag: "major project · multi-agent workspace",
    highlights: [
      "Dual specialized agents: NOVA handles analysis & PRDs; PIXEL generates implementation plans",
      "Real-time shared-state sync over FastAPI & Supabase with versioned context snapshots",
      "Stale-update detection and conflict checks preventing clobbered concurrent agent edits",
      "AI review scoring, human approval gates, and controlled agent recovery loops"
    ],
    metrics: [
      { label: "Agents", value: "NOVA + PIXEL" },
      { label: "Sync", value: "Versioned State" },
      { label: "Governance", value: "Human Gates" }
    ],
    architectureSteps: [
      { step: "01", name: "Shared Artifact", detail: "Versioned single artifact edited across human contributors & AI" },
      { step: "02", name: "NOVA (Requirements)", detail: "Analyzes intent and drafts structured product requirements" },
      { step: "03", name: "PIXEL (Implementation)", detail: "Translates approved specs into technical execution plans" },
      { step: "04", name: "Stale & Conflict Guard", detail: "Blocks stale-context mutations and resolves overlapping edits" },
      { step: "05", name: "Approval & Recovery", detail: "AI review + human gate with controlled fallback recovery" }
    ]
  },
  {
    slug: "sovara-ai",
    number: "03",
    name: "Sovara AI",
    category: "RAG & AI Orchestration · Major Project 03",
    pathLabel: "~/projects/sovaraAI",
    description: "Modular retrieval-augmented generation pipeline for document embedding, Qdrant vector indexing, local LLM context grounding, and multi-step tool orchestration.",
    detailedOverview: "Designed to coordinate tasks well beyond single-turn question answering by coupling modular document embedding and Qdrant vector retrieval with a planning layer capable of multi-step tool execution.",
    stack: ["Python", "Local LLMs", "Qdrant", "Embeddings", "RAG", "Tool Planning"],
    repoUrl: "https://github.com/Satvik-4web/sovaraAI",
    statusTag: "major project · local-first rag",
    highlights: [
      "Modular RAG pipeline covering document chunking, embedding generation, and Qdrant indexing",
      "Context retrieval grounding local LLM answers strictly in verified corpus chunks",
      "Planning layer orchestrating tool execution across multiple workflow steps",
      "Built for multi-turn task coordination beyond naive single-shot Q&A"
    ],
    metrics: [
      { label: "Inference", value: "Local LLMs" },
      { label: "Vector DB", value: "Qdrant" },
      { label: "Execution", value: "Multi-Step" }
    ],
    architectureSteps: [
      { step: "01", name: "Document Embedding", detail: "Splits and embeds private docs into dense vector representations" },
      { step: "02", name: "Qdrant Indexing", detail: "Stores and searches high-dimensional vectors cleanly on-prem" },
      { step: "03", name: "Planning Layer", detail: "Breaks user objectives into ordered tool and retrieval sub-tasks" },
      { step: "04", name: "Tool Execution", detail: "Invokes modular tools and aggregates intermediate outputs" },
      { step: "05", name: "Grounded Synthesis", detail: "Local LLM produces cited, context-locked final responses" }
    ]
  },
  {
    slug: "rally",
    number: "04",
    name: "RALLY 3.0",
    category: "Local-First Desktop AI Agent · Major Project 04",
    pathLabel: "~/projects/rally",
    description: "Voice-driven Windows desktop AI agent integrating local LLM planning, Whisper speech recognition, Playwright browser/desktop automation, 8 skills, and MCP.",
    detailedOverview: "Implemented an Electron + React + FastAPI desktop agent running local Ollama planning, Whisper STT, Playwright browser/desktop actions, 8 pluggable skills, approval-gated execution, MCP integration, and a 100-command evaluation harness (end-to-end verification pending).",
    stack: ["Python", "FastAPI", "Electron", "React", "Ollama", "Whisper", "Playwright", "MCP"],
    repoUrl: "https://github.com/Satvik-4web/rally",
    statusTag: "major project · mcp + 8 skills · e2e pending",
    highlights: [
      "Voice-driven Windows agent combining Ollama local planning and Whisper speech recognition",
      "Browser & desktop automation via Playwright paired with 8 pluggable modular skills",
      "Approval-gated mission execution with Model Context Protocol (MCP) integration",
      "100-command evaluation harness constructed (full end-to-end verification pending)"
    ],
    metrics: [
      { label: "Skills & MCP", value: "8 + MCP" },
      { label: "Voice / Auto", value: "Whisper + PW" },
      { label: "Eval Suite", value: "100 Cmds" }
    ],
    architectureSteps: [
      { step: "01", name: "Whisper Audio Input", detail: "On-device speech recognition captures Windows voice commands" },
      { step: "02", name: "Ollama Local Planner", detail: "Selects across 8 pluggable skills and MCP servers" },
      { step: "03", name: "Approval Gate", detail: "Requires explicit confirmation before privileged OS/browser mutations" },
      { step: "04", name: "Playwright & OS Runner", detail: "Executes desktop and headless/headed browser automation" },
      { step: "05", name: "Eval Harness", detail: "100-command evaluation benchmark suite for regression checks" }
    ]
  },
  {
    slug: "amazon-ml-2026",
    number: "05",
    name: "Amazon ML Challenge 2026",
    category: "End-to-End ML Pipeline · Major Project 05",
    pathLabel: "~/projects/amazon-ml-2026",
    description: "Owned the end-to-end competitive machine learning pipeline from raw dataset extraction and feature engineering to blocking, XGBoost training, and validation.",
    detailedOverview: "Managed every stage of the competitive tabular pipeline: structured data extraction, rich domain feature engineering, candidate blocking, stratified cross-validation, XGBoost hyperparameter tuning, and validated prediction submission.",
    stack: ["Python", "XGBoost", "Feature Engineering", "scikit-learn", "NumPy", "Pandas"],
    repoUrl: "https://github.com/Satvik-4web",
    statusTag: "major project · validated xgb submission",
    highlights: [
      "Owned dataset extraction and memory-efficient preprocessing across competition splits",
      "Engineered domain features paired with deterministic blocking to prune noisy candidates",
      "Trained and cross-validated XGBoost gradient boosting models with strict metric tracking",
      "Generated clean, schema-validated competition prediction submissions"
    ],
    metrics: [
      { label: "Core Model", value: "XGBoost" },
      { label: "Stage", value: "End-to-End" },
      { label: "Output", value: "Validated" }
    ],
    architectureSteps: [
      { step: "01", name: "Dataset Extraction", detail: "Ingests & normalizes multi-column competition datasets cleanly" },
      { step: "02", name: "Feature Engineering", detail: "Constructs statistical, textual & interaction signals" },
      { step: "03", name: "Candidate Blocking", detail: "Deterministic blocking narrows high-dimensional search space" },
      { step: "04", name: "XGBoost Training", detail: "Cross-validated tree ensembles tuned on competition loss" },
      { step: "05", name: "Validated Submission", detail: "Generates schema-verified inference predictions" }
    ]
  },
  {
    slug: "campusverse",
    number: "06",
    name: "CampusVerse",
    category: "INR 1.1 Lakh ELC-Funded · Campus & VR Platform",
    pathLabel: "~/projects/campus-verse",
    description: "Student-facing React UI and Unity VR academic lab simulator built for a TIET platform funded with INR 1.1 lakh by Thapar's Experiential Learning Centre (ELC).",
    detailedOverview: "Designed and built the student-facing interface covering campus information and interactive content alongside a Unity VR laboratory simulator for immersive academic lab exploration — live on Vercel.",
    stack: ["React", "Unity", "VR", "Three.js", "WebGL", "TypeScript"],
    repoUrl: "https://github.com/Satvik-4web/campus-verse",
    liveUrl: "https://campus-verse-puce.vercel.app/",
    previewAssets: [
      {
        label: "Live Vercel App",
        src: "previews/campusverse-live.png",
        caption: "Live screenshot of campus-verse-puce.vercel.app interactive 3D VR destination selector"
      }
    ],
    statusTag: "live · inr 1.1 lakh elc funded",
    highlights: [
      "Platform funded with INR 1.1 lakh by Thapar's Experiential Learning Centre (ELC)",
      "Designed and built the student-facing UI covering campus info & interactive exploration",
      "Developed a Unity VR laboratory simulator for immersive exploration of academic lab environments",
      "Live web portal deployed on Vercel at campus-verse-puce.vercel.app"
    ],
    metrics: [
      { label: "ELC Funding", value: "INR 1.1 Lakh" },
      { label: "VR Engine", value: "Unity VR" },
      { label: "Live Portal", value: "Vercel" }
    ],
    architectureSteps: [
      { step: "01", name: "Campus Information", detail: "Structured campus map, facilities, and academic lab directory" },
      { step: "02", name: "Student-Facing UI", detail: "Responsive React portal engineered for fast intuitive navigation" },
      { step: "03", name: "Unity VR Simulator", detail: "Immersive virtual academic laboratory environment in Unity" },
      { step: "04", name: "Three.js Spatial View", detail: "Hardware-accelerated interactive 3D viewport in the browser" },
      { step: "05", name: "Live Production", detail: "Deployed & live on Vercel backed by TIET ELC grant" }
    ]
  }
];

export const secondaryProjects: SecondaryProject[] = [
  {
    slug: "nextime",
    number: "07",
    name: "NexTime — Student OS",
    category: "Live Deployed Platform · Timetable & Productivity",
    domain: "Full-Stack & DB",
    description: "Live Student OS where the timetable drives active class detection, attendance threshold alerts (<75%), Pomodoro mode, and peer schedules.",
    stack: ["Next.js 14", "React", "TypeScript", "Supabase", "Upstash Redis", "PWA"],
    repoUrl: "https://github.com/Satvik-4web/Nextime",
    liveUrl: "https://nextime-omega.vercel.app/",
    statusTag: "status: live in production",
    highlights: [
      "Live slot engine calculating current, next, and free periods across weekly grids",
      "Attendance risk engine with warning (75–80%) & critical (<75%) threshold forecasts",
      "Shared peer timetable caching on Supabase & Upstash Redis, shipped as PWA"
    ]
  },
  {
    slug: "nba-sar-platform",
    number: "08",
    name: "NBA SAR Accreditation Platform (OBE-CBE)",
    category: "DSAI Internship · Outcome-Based Education",
    domain: "Full-Stack & DB",
    description: "Self-Assessment Report (SAR) platform for NBA reporting built around Outcome-Based Education workflows and CO attainment tracking.",
    stack: ["PHP", "MySQL", "OBE Workflows", "CO Attainment", "Analytics"],
    repoUrl: "https://github.com/Satvik-4web/OBE-CBE",
    statusTag: "status: ongoing internship · dsai tiet",
    highlights: [
      "Models Outcome-Based Education (OBE) & Competency-Based Education reporting workflows",
      "Tracks Course Outcome (CO) attainment and student academic performance analytics",
      "Active Software Development Intern build at DSAI, TIET"
    ]
  },
  {
    slug: "pixelrescue",
    number: "09",
    name: "PixelRescue",
    category: "Live Deployed Web App · TypeScript",
    domain: "Full-Stack & DB",
    description: "Deployed TypeScript web application engineered for interactive digital canvas workflows and responsive browser tooling.",
    stack: ["TypeScript", "React", "Vite", "Vercel"],
    repoUrl: "https://github.com/Satvik-4web/pixelrescue",
    liveUrl: "https://pixelrescue-neon.vercel.app",
    statusTag: "status: live on vercel",
    highlights: [
      "Clean strict TypeScript architecture with responsive dark-mode interface",
      "Deployed live at pixelrescue-neon.vercel.app"
    ]
  },
  {
    slug: "libraryos",
    number: "10",
    name: "LibraryOS — Smart Library Seat Management",
    category: "Live Deployed Platform · Campus Automation",
    domain: "Full-Stack & DB",
    description: "Live seat allocation and library occupancy management application built for campus study halls.",
    stack: ["JavaScript", "React", "Node.js", "Vercel"],
    repoUrl: "https://github.com/Satvik-4web/smart-library-seat-management",
    liveUrl: "https://libraryos-taupe.vercel.app",
    statusTag: "status: live on vercel",
    highlights: [
      "Real-time seat availability layout and automated check-in/release workflow",
      "Deployed live at libraryos-taupe.vercel.app"
    ]
  },
  {
    slug: "samsung-prism-streaming-rag",
    number: "11",
    name: "Samsung PRISM: Streaming Live RAG",
    category: "Research Engagement · Conversational AI",
    domain: "AI & ML",
    description: "Real-time conversational RAG research pipeline delivering low-latency voice and text retrieval over streaming WebSockets.",
    stack: ["Python", "FastAPI", "WebSockets", "RAG", "AsyncIO"],
    repoUrl: "https://github.com/Satvik-4web/samsung-prism-streaming-rag",
    statusTag: "status: research engagement",
    highlights: [
      "Streamed incremental vector retrieval synced with partial LLM generation",
      "Bidirectional WebSocket runtime benchmarked for low-latency retrieval"
    ]
  },
  {
    slug: "banknote-authentication",
    number: "12",
    name: "Banknote Authentication & Stock ML",
    category: "Machine Learning · Streamlit & UML501",
    domain: "AI & ML",
    description: "Supervised classification benchmarks separating genuine/counterfeit banknotes (Streamlit UI) alongside Two Sigma financial news modeling.",
    stack: ["Python", "scikit-learn", "Streamlit", "NumPy", "Pandas"],
    repoUrl: "https://github.com/Satvik-4web/banknote-authentication-machine-learning",
    statusTag: "status: evaluated benchmark",
    highlights: [
      "Wavelet feature classification comparing SVM, Random Forest, KNN, and Decision Trees",
      "Interactive Streamlit web console for live inference predictions"
    ]
  },
  {
    slug: "student-management",
    number: "13",
    name: "Student Management & Waste Management DB",
    category: "Backend & Oracle Systems · RBAC + 3NF",
    domain: "Full-Stack & DB",
    description: "Laravel Sanctum 5-tier RBAC REST API paired with an Oracle 19c / PL/SQL 3NF database system featuring triggers and ACID transactions.",
    stack: ["Laravel", "Sanctum", "Oracle 19c", "PL/SQL", "MySQL"],
    repoUrl: "https://github.com/Satvik-4web/laravelapp",
    statusTag: "status: completed systems",
    highlights: [
      "Middleware-enforced isolation across Admin, Principal, HOD, Faculty, and Student roles",
      "Oracle 19c 3NF/BCNF schema with stored procedures, cursors, and trigger constraints"
    ]
  }
];

export const extraRepos = [
  {
    name: "SceneNav-AI",
    description: "GPS-denied aerial visual localization using PyTorch, OpenCV, GeoTIFF rasters & EKF.",
    url: "https://github.com/Satvik-4web/SceneNav-AI"
  },
  {
    name: "coframe",
    description: "Collaborative human-AI workspace with NOVA (PRD) & PIXEL (planner) agents.",
    url: "https://github.com/Satvik-4web/coframe"
  },
  {
    name: "sovaraAI",
    description: "Modular local-first RAG and multi-step tool orchestration powered by Qdrant.",
    url: "https://github.com/Satvik-4web/sovaraAI"
  },
  {
    name: "rally",
    description: "RALLY 3.0: Voice-driven Windows AI agent with Ollama, Whisper, Playwright & MCP.",
    url: "https://github.com/Satvik-4web/rally"
  },
  {
    name: "OBE-CBE",
    description: "Outcome-Based Education & NBA SAR accreditation analytics platform (DSAI, TIET).",
    url: "https://github.com/Satvik-4web/OBE-CBE"
  },
  {
    name: "campus-verse",
    description: "INR 1.1L TIET ELC-funded student portal and Unity VR lab platform.",
    url: "https://github.com/Satvik-4web/campus-verse"
  },
  {
    name: "Nextime",
    description: "Live Student OS where the timetable drives attendance, focus timers & schedules.",
    url: "https://github.com/Satvik-4web/Nextime"
  },
  {
    name: "pixelrescue",
    description: "Live deployed TypeScript application for interactive pixel tooling.",
    url: "https://github.com/Satvik-4web/pixelrescue"
  },
  {
    name: "stock-price-prediction-uml501",
    description: "Financial ML pipeline combining equity signals and Two Sigma news features.",
    url: "https://github.com/Satvik-4web/stock-price-prediction-uml501"
  }
];
