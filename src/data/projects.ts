export interface ArchitectureStep {
  step: string;
  name: string;
  detail: string;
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
    slug: "sovara-ai",
    number: "01",
    name: "Sovara AI",
    category: "RAG & AI Orchestration",
    pathLabel: "~/projects/sovaraAI",
    description: "Modular RAG system that embeds documents, indexes them in Qdrant, grounds local-LLM answers, and plans multi-step tool execution.",
    detailedOverview: "Designed to go well beyond single-shot Q&A. Sovara AI combines local language models with dense Qdrant embeddings and a dedicated planning layer that coordinates tools and multi-step workflows across components with zero external cloud dependency.",
    stack: ["Python", "Local LLMs", "Qdrant", "Embeddings", "RAG", "FastAPI", "Tool Planning"],
    repoUrl: "https://github.com/Satvik-4web/sovaraAI",
    statusTag: "status: active · local-first rag",
    highlights: [
      "Modular document ingestion, chunking, embedding, and Qdrant vector indexing pipeline",
      "Context-grounded answer synthesis running purely on local LLMs via Ollama",
      "Dedicated planning layer with tool execution and multi-step workflow coordination",
      "Strict source attribution eliminating single-shot Q&A hallucinations"
    ],
    metrics: [
      { label: "Inference", value: "Local LLM" },
      { label: "Vector DB", value: "Qdrant" },
      { label: "Mode", value: "Multi-Step" }
    ],
    architectureSteps: [
      { step: "01", name: "Document Embedder", detail: "Chunks and vectorizes private documents into dense semantic vectors" },
      { step: "02", name: "Planning Layer", detail: "Decomposes complex goals into tool calls and retrieval sub-queries" },
      { step: "03", name: "Qdrant Retrieval", detail: "Indexes & retrieves top-k semantically grounded document chunks" },
      { step: "04", name: "Tool Execution", detail: "Executes structured workflow steps across coordinated system tools" },
      { step: "05", name: "Grounded Synthesis", detail: "Local LLM generates cited response anchored strictly in retrieved context" }
    ]
  },
  {
    slug: "coframe",
    number: "02",
    name: "COFRAME",
    category: "Collaborative Human–AI Workspace · 24-hr Hackathon",
    pathLabel: "~/projects/coframe",
    description: "Workspace where humans and specialized AI agents co-edit one shared project artifact — NOVA for analysis/PRDs and PIXEL for implementation planning.",
    detailedOverview: "Built during a 24-hour hackathon to make multi-agent collaboration actually reliable. Instead of chaotic chat logs, humans and agents (NOVA & PIXEL) co-edit a single versioned artifact protected by human approval gates, AI review, stale-change detection, conflict checks, and controlled agent recovery.",
    stack: ["React", "TypeScript", "FastAPI", "Supabase", "WebSockets", "Multi-Agent"],
    repoUrl: "https://github.com/Satvik-4web/coframe",
    statusTag: "status: built · 24-hr hackathon",
    highlights: [
      "NOVA agent handles product analysis & PRD generation; PIXEL handles implementation planning",
      "Human approval gates and automated AI review checkpoints before artifact mutations merge",
      "Versioned context and real-time shared state synchronization over FastAPI + Supabase",
      "Stale-change detection, write conflict checks, and controlled agent recovery loops"
    ],
    metrics: [
      { label: "Build Sprint", value: "24 Hours" },
      { label: "Agents", value: "NOVA + PIXEL" },
      { label: "Safety", value: "Conflict Lock" }
    ],
    architectureSteps: [
      { step: "01", name: "Shared Artifact", detail: "Single versioned source of truth edited concurrently by humans & agents" },
      { step: "02", name: "NOVA (PRD Agent)", detail: "Synthesizes problem analysis, user stories, and structured PRDs" },
      { step: "03", name: "PIXEL (Planner)", detail: "Translates approved PRD specs into concrete implementation blueprints" },
      { step: "04", name: "Conflict & Stale Guard", detail: "Detects stale context versions and blocks colliding agent mutations" },
      { step: "05", name: "Human + AI Gate", detail: "Review approval workflow with deterministic rollback & agent recovery" }
    ]
  },
  {
    slug: "scenenav-ai",
    number: "03",
    name: "SceneNav AI",
    category: "Visual Localization · GPS-Denied Navigation",
    pathLabel: "~/projects/SceneNav-AI",
    description: "Deep-learning pipeline matching aerial camera frames to satellite map tiles for GPS-denied positioning, aligned with DRDO DIA-CoE (ADE Lab).",
    detailedOverview: "Developed around a DRDO DIA-CoE (ADE Lab) problem statement. SceneNav AI evaluates real satellite imagery and GeoTIFF rasters with multi-signal confidence scoring to flag unreliable predictions, then fuses visual fixes with an Extended Kalman Filter to keep tracking stable under noisy measurements.",
    stack: ["Python", "PyTorch", "OpenCV", "GeoTIFF", "Satellite Imagery", "EKF"],
    repoUrl: "https://github.com/Satvik-4web/SceneNav-AI",
    statusTag: "status: research · drdo dia-coe aligned",
    highlights: [
      "Matches live nadir aerial frames against satellite orthoimagery without GPS signals",
      "Evaluation workflow built on real satellite imagery and geospatial GeoTIFF rasters",
      "Multi-signal confidence scoring automatically flags ambiguous or unreliable visual fixes",
      "Extended Kalman Filter (EKF) fuses intermittent visual fixes with IMU dead reckoning"
    ],
    metrics: [
      { label: "Rasters", value: "GeoTIFF" },
      { label: "Alignment", value: "DRDO DIA-CoE" },
      { label: "Fusion", value: "EKF + Multi-Signal" }
    ],
    architectureSteps: [
      { step: "01", name: "Aerial Camera Frame", detail: "Captures downward-facing frame under simulated GPS denial" },
      { step: "02", name: "PyTorch Descriptors", detail: "Deep visual backbone extracts viewpoint-invariant terrain embeddings" },
      { step: "03", name: "GeoTIFF Tile Match", detail: "Correlates camera patch against georeferenced satellite map tiles" },
      { step: "04", name: "Confidence Gate", detail: "Multi-signal ambiguity scoring rejects low-confidence outlier fixes" },
      { step: "05", name: "EKF Sensor Fusion", detail: "Extended Kalman Filter smooths visual coordinates with IMU dynamics" }
    ]
  },
  {
    slug: "rally",
    number: "04",
    name: "RALLY 3.0",
    category: "Voice-Driven Windows Desktop Agent",
    pathLabel: "~/projects/rally",
    description: "Local-first autonomous voice assistant for Windows running on-device LLMs through Ollama with an Electron/React UI and FastAPI backend.",
    detailedOverview: "Built so desktop automation doesn't have to send voice transcripts or screen context to third-party APIs. Combines a sleek Electron + React interface with a FastAPI orchestration server and on-device Ollama inference for responsive voice-driven desktop workflows.",
    stack: ["Electron", "React", "FastAPI", "Ollama", "Python", "TypeScript", "Voice AI"],
    repoUrl: "https://github.com/Satvik-4web/rally",
    statusTag: "status: active · local-first voice",
    highlights: [
      "Local-first Windows voice assistant running completely on-device LLMs via Ollama",
      "Electron + React desktop shell for low-latency HUD feedback and command state",
      "FastAPI backend coordinating speech pipeline, tool execution, and OS-level actions",
      "Zero cloud dependency for wake triggers, intent routing, and conversational context"
    ],
    metrics: [
      { label: "Runtime", value: "Electron + OS" },
      { label: "LLM Engine", value: "On-Device Ollama" },
      { label: "Backend", value: "FastAPI" }
    ],
    architectureSteps: [
      { step: "01", name: "Voice Capture", detail: "Low-latency local audio stream listener in Electron shell" },
      { step: "02", name: "Transcript & Intent", detail: "FastAPI converts speech and dispatches structured prompt context" },
      { step: "03", name: "On-Device Ollama", detail: "Local LLM selects desktop actions or synthesizes response" },
      { step: "04", name: "OS Tool Runner", detail: "Executes sandboxed Windows automation & application triggers" },
      { step: "05", name: "Electron HUD", detail: "Streams status, waveforms, and spoken/visual output back to user" }
    ]
  },
  {
    slug: "nextime",
    number: "05",
    name: "NexTime",
    category: "Full-Stack System · Student OS",
    pathLabel: "~/projects/nextime",
    description: "Live Student OS where the timetable is the operational core — real-time class detection, attendance safety thresholds, and Pomodoro tools.",
    detailedOverview: "Shipped and live in production for university students. Computes active, upcoming, and free slots instantaneously, tracks mandatory attendance buffers (<75% critical alert), and syncs peer schedules via Supabase and Upstash Redis.",
    stack: ["Next.js 14", "React", "TypeScript", "Tailwind CSS", "Framer Motion", "Zustand", "Supabase", "Upstash Redis"],
    repoUrl: "https://github.com/Satvik-4web/Nextime",
    liveUrl: "https://nextime-omega.vercel.app/",
    statusTag: "status: live in production",
    highlights: [
      "Live current/next class and free-slot detection engine synced to weekly matrix",
      "Attendance monitoring (critical <75%, warning 75–80%, safe >80%) with class forecasts",
      "Pomodoro study timer (45/10/20), CGPA forecast calculator, and peer schedule viewer",
      "Upstash Redis edge caching + installable PWA for instant offline access"
    ],
    metrics: [
      { label: "Status", value: "Live PWA" },
      { label: "Edge Cache", value: "Upstash Redis" },
      { label: "Database", value: "Supabase" }
    ],
    architectureSteps: [
      { step: "01", name: "Schedule Matrix", detail: "Structured weekly lecture, lab, and tutorial timetable model" },
      { step: "02", name: "Temporal Slot Engine", detail: "Matches real-time clock to active lecture or next free block" },
      { step: "03", name: "Attendance Monitor", detail: "Predicts required classes before crossing 75% shortage cutoff" },
      { step: "04", name: "Zustand + IndexedDB", detail: "Instant client hydration with offline-first PWA persistence" },
      { step: "05", name: "Supabase + Redis", detail: "Shared peer timetable queries accelerated via Upstash Redis" }
    ]
  },
  {
    slug: "campusverse",
    number: "06",
    name: "CampusVerse",
    category: "INR 1.1 Lakh ELC-Funded · Campus & VR Platform",
    pathLabel: "~/projects/campus-verse",
    description: "Student-facing React platform and Unity VR laboratory simulator backed by INR 1.1 lakh in grant funding from Thapar's ELC.",
    detailedOverview: "Contributed the student-facing web UI and a Unity VR lab simulator for CampusVerse, an Experiential Learning Centre (ELC) funded campus platform. Combines intuitive interactive campus content with immersive virtual lab exploration and browser WebGL kiosks.",
    stack: ["React", "Unity", "VR / WebXR", "Three.js", "WebGL", "TypeScript"],
    repoUrl: "https://github.com/Satvik-4web/campus-verse",
    liveUrl: "https://campus-verse-puce.vercel.app/",
    statusTag: "status: live · inr 1.1 lakh elc funded",
    highlights: [
      "Backed by INR 1.1 lakh institutional funding from Thapar's Experiential Learning Centre",
      "Designed and built student-facing React UI focused on fast interactive campus exploration",
      "Built a Unity VR laboratory simulator enabling immersive academic lab walkthroughs",
      "Browser WebGL spatial kiosk layer running smoothly on touch displays and mobile"
    ],
    metrics: [
      { label: "ELC Grant", value: "INR 1.1 Lakh" },
      { label: "Simulation", value: "Unity VR" },
      { label: "Web UI", value: "React + WebGL" }
    ],
    architectureSteps: [
      { step: "01", name: "Campus Spatial Data", detail: "Architectural floor plans and academic laboratory schematics" },
      { step: "02", name: "Unity VR Sim", detail: "Interactive virtual reality lab environments & equipment scenes" },
      { step: "03", name: "Three.js WebGL", detail: "Zero-install browser spatial twin for campus physical kiosks" },
      { step: "04", name: "Wayfinding Engine", detail: "Shortest-path pedestrian routing across campus buildings" },
      { step: "05", name: "Student UI", detail: "Accessible React interface for schedules, info, and tour controls" }
    ]
  }
];

export const secondaryProjects: SecondaryProject[] = [
  {
    slug: "amazon-ml-2026",
    number: "07",
    name: "Amazon ML Challenge 2026",
    category: "End-to-End ML Pipeline · Competition",
    domain: "AI & ML",
    description: "Owned the full competition pipeline from dataset extraction, feature engineering, and blocking to XGBoost validation and submission.",
    stack: ["Python", "XGBoost", "Feature Engineering", "Pandas", "NumPy"],
    repoUrl: "https://github.com/Satvik-4web",
    statusTag: "status: validated submission",
    highlights: [
      "Designed domain-specific feature engineering and deterministic data blocking strategy",
      "Built reproducible cross-validation harness optimizing competition evaluation metric",
      "Trained, tuned, and generated verified inference submissions with XGBoost"
    ]
  },
  {
    slug: "nba-sar-platform",
    number: "08",
    name: "NBA SAR Accreditation Platform (OBE-CBE)",
    category: "DSAI Internship · Outcome-Based Education",
    domain: "Full-Stack & DB",
    description: "Self-Assessment Report (SAR) platform for NBA accreditation featuring academic analytics and Course Outcome (CO) attainment tracking.",
    stack: ["PHP", "MySQL", "OBE Workflows", "CO Attainment", "Analytics"],
    repoUrl: "https://github.com/Satvik-4web/OBE-CBE",
    statusTag: "status: ongoing internship build",
    highlights: [
      "Models Outcome-Based Education (OBE) & Competency-Based Education accreditation rules",
      "Tracks Course Outcome (CO) attainment and student academic performance analytics",
      "Built during active Software Development Internship at DSAI, TIET"
    ]
  },
  {
    slug: "samsung-prism-streaming-rag",
    number: "09",
    name: "Samsung PRISM: Streaming Live RAG",
    category: "Research Engagement · Conversational AI",
    domain: "AI & ML",
    description: "Real-time conversational RAG research pipeline delivering low-latency voice and text retrieval over streaming WebSockets.",
    stack: ["Python", "FastAPI", "WebSockets", "RAG", "AsyncIO"],
    repoUrl: "https://github.com/Satvik-4web/samsung-prism-streaming-rag",
    statusTag: "status: research engagement",
    highlights: [
      "Streamed incremental vector retrieval synced with partial LLM token generation",
      "Bidirectional WebSocket runtime engineered for sub-500ms conversational turnaround",
      "Benchmarked retrieval precision and concurrency overhead under live streams"
    ]
  },
  {
    slug: "banknote-authentication",
    number: "10",
    name: "Banknote Authentication ML App",
    category: "Machine Learning · Streamlit Console",
    domain: "AI & ML",
    description: "End-to-end supervised classification benchmark and live Streamlit dashboard separating genuine and counterfeit banknotes.",
    stack: ["Python", "scikit-learn", "Streamlit", "NumPy", "Pandas"],
    repoUrl: "https://github.com/Satvik-4web/banknote-authentication-machine-learning",
    statusTag: "status: deployed dashboard",
    highlights: [
      "Analyzes wavelet variance, skewness, kurtosis, and image entropy features",
      "Head-to-head classifier comparison across SVM, Random Forest, KNN, and Trees",
      "Interactive Streamlit web interface for instant real-time parameter inference"
    ]
  },
  {
    slug: "stock-price-prediction-uml501",
    number: "11",
    name: "Stock Price Prediction (News + Price ML)",
    category: "Applied ML · Financial Signal Modeling",
    domain: "AI & ML",
    description: "Machine learning pipeline fusing historical equity time-series features with Two Sigma financial news signals.",
    stack: ["Python", "scikit-learn", "Pandas", "Feature Engineering", "NLP"],
    repoUrl: "https://github.com/Satvik-4web/stock-price-prediction-uml501",
    statusTag: "status: evaluated model",
    highlights: [
      "Constructed clean supervised pipelines strictly without data leakage across splits",
      "Combined quantitative price/volume indicators with structured news sentiment features"
    ]
  },
  {
    slug: "student-management",
    number: "12",
    name: "Student Management System (5-Tier RBAC)",
    category: "Role-Based API · Backend Engineering",
    domain: "Full-Stack & DB",
    description: "Laravel REST API + Next.js admin console secured with Sanctum bearer tokens and 5 distinct role-based access boundaries.",
    stack: ["Laravel", "PHP", "Sanctum", "Next.js", "TypeScript", "SQLite"],
    repoUrl: "https://github.com/Satvik-4web/laravelapp",
    statusTag: "status: completed system",
    highlights: [
      "Sanctum bearer-token auth with automatic token revocation on password change",
      "Middleware-enforced isolation across Admin, Principal, HOD, Faculty, and Student roles",
      "Verified CRUD REST API endpoints backed by automated Postman test suite"
    ]
  },
  {
    slug: "waste-management",
    number: "13",
    name: "Enterprise Waste Management System",
    category: "Database Engineering · Oracle 19c & PL/SQL",
    domain: "Full-Stack & DB",
    description: "Oracle relational database normalized to 3NF/BCNF with PL/SQL stored procedures, cursors, triggers, and Node.js backend.",
    stack: ["Oracle 19c", "PL/SQL", "Node.js", "Express", "SQL"],
    repoUrl: "https://github.com/Satvik-4web/dbms-project",
    statusTag: "status: completed system",
    highlights: [
      "Normalized 3NF/BCNF relational schema eliminating update and insertion anomalies",
      "PL/SQL procedures, functions, cursors, and ACID transactions preserving integrity",
      "Database triggers enforcing live quantity validation and vehicle-capacity bounds"
    ]
  }
];

export const extraRepos = [
  {
    name: "coframe",
    description: "Collaborative human-AI workspace with NOVA (PRD) & PIXEL (planner) agents.",
    url: "https://github.com/Satvik-4web/coframe"
  },
  {
    name: "rally",
    description: "RALLY 3.0: Local-first autonomous Windows voice desktop assistant via Ollama.",
    url: "https://github.com/Satvik-4web/rally"
  },
  {
    name: "sovaraAI",
    description: "Modular local-first RAG and multi-step tool orchestration powered by Qdrant.",
    url: "https://github.com/Satvik-4web/sovaraAI"
  },
  {
    name: "SceneNav-AI",
    description: "GPS-denied aerial visual localization using PyTorch, GeoTIFF rasters & EKF.",
    url: "https://github.com/Satvik-4web/SceneNav-AI"
  },
  {
    name: "OBE-CBE",
    description: "Outcome-Based Education & NBA SAR accreditation analytics platform (TIET).",
    url: "https://github.com/Satvik-4web/OBE-CBE"
  },
  {
    name: "pixelrescue",
    description: "High-precision TypeScript web application & digital engineering toolkit.",
    url: "https://github.com/Satvik-4web/pixelrescue"
  },
  {
    name: "codechef-copilot",
    description: "Automated competitive programming companion & workflow assistant in Python.",
    url: "https://github.com/Satvik-4web/codechef-copilot"
  },
  {
    name: "smart-library-seat-management",
    description: "Automated campus library seat allocation and occupancy tracking system.",
    url: "https://github.com/Satvik-4web/smart-library-seat-management"
  },
  {
    name: "5G-Lab-Room",
    description: "Interactive 3D telecom laboratory management & spatial resource simulator.",
    url: "https://github.com/Satvik-4web/5G-Lab-Room"
  }
];
