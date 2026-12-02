export interface ExperienceItem {
  period: string;
  role: string;
  organization: string;
  type: "Internship" | "Leadership" | "Research" | "Grant" | "Hackathon";
  badge: string;
  repoUrl?: string;
  description: string;
  highlights: string[];
  techStack: string[];
}

export const experiences: ExperienceItem[] = [
  {
    period: "Ongoing",
    role: "Software Development Intern — NBA SAR Platform",
    organization: "DSAI, Thapar Institute of Engineering & Technology (TIET)",
    type: "Internship",
    badge: "internship · dsai tiet",
    repoUrl: "https://github.com/Satvik-4web/OBE-CBE",
    description: "Developing a Self-Assessment Report (SAR) platform for NBA (National Board of Accreditation) accreditation, engineered around Outcome-Based Education (OBE) workflows.",
    highlights: [
      "Architecting end-to-end Outcome-Based Education (OBE) & Competency-Based Education workflows",
      "Building academic performance analytics and Course Outcome (CO) attainment tracking dashboards",
      "Automating institutional data aggregation to streamline formal accreditation reporting"
    ],
    techStack: ["PHP", "MySQL", "OBE Analytics", "REST APIs", "Reporting"]
  },
  {
    period: "2024 — Present",
    role: "Co-founder & Chief Technology Officer",
    organization: "Development Agency",
    type: "Leadership",
    badge: "agency cto",
    description: "Leading technical architecture, full-stack product engineering, and client system delivery across web platforms and intelligent automation.",
    highlights: [
      "Direct technical roadmap, database design, cloud infrastructure, and API contracts",
      "Architect full-stack platforms, role-based access systems, and AI workflow integrations",
      "Enforce production engineering discipline: strict TypeScript, automated checks, and CI/CD"
    ],
    techStack: ["Next.js", "TypeScript", "FastAPI", "Supabase", "Docker", "Tailwind CSS"]
  },
  {
    period: "2025 — Present",
    role: "Visual Geo-Localization Researcher",
    organization: "SceneNav AI — Aligned with DRDO DIA-CoE (ADE Lab)",
    type: "Research",
    badge: "drdo dia-coe aligned",
    repoUrl: "https://github.com/Satvik-4web/SceneNav-AI",
    description: "Built a deep-learning pipeline matching aerial camera frames to satellite map tiles for GPS-denied navigation.",
    highlights: [
      "Created an evaluation workflow on real satellite imagery and GeoTIFF rasters with multi-signal confidence scoring",
      "Trained learned visual descriptors invariant to seasonal shift, rotation, and scale",
      "Fused visual localization fixes with an Extended Kalman Filter (EKF) to stabilize tracking under noisy measurements"
    ],
    techStack: ["Python", "PyTorch", "OpenCV", "GeoTIFF", "Satellite Imagery", "EKF"]
  },
  {
    period: "2024 — 2025",
    role: "Grant Recipient & Lead UI / VR Developer",
    organization: "CampusVerse — TIET Experiential Learning Centre (ELC)",
    type: "Grant",
    badge: "inr 1.1 lakh elc grant",
    repoUrl: "https://github.com/Satvik-4web/campus-verse",
    description: "Contributed to CampusVerse, a student-facing interactive campus and VR platform backed by INR 1.1 lakh in funding from Thapar's ELC.",
    highlights: [
      "Designed and built the student-facing React UI for campus navigation and interactive discovery",
      "Engineered a Unity VR laboratory simulator and browser WebGL spatial replica for immersive exploration",
      "Built for physical digital kiosks and zero-install web access across campus facilities"
    ],
    techStack: ["React", "Unity", "VR / WebXR", "Three.js", "TypeScript"]
  },
  {
    period: "2025",
    role: "Research Engagement — Streaming Conversational AI",
    organization: "Samsung PRISM (Theme 4)",
    type: "Research",
    badge: "samsung prism",
    repoUrl: "https://github.com/Satvik-4web/samsung-prism-streaming-rag",
    description: "Researched and engineered low-latency streaming retrieval-augmented generation pipelines for real-time voice and text interaction.",
    highlights: [
      "Engineered bidirectional WebSocket streaming with incremental vector retrieval under 500ms",
      "Evaluated context-window pruning and retrieval precision under concurrent streaming queries"
    ],
    techStack: ["Python", "FastAPI", "WebSockets", "RAG", "AsyncIO"]
  },
  {
    period: "2025 — 2026",
    role: "AI Hackathon & Competitive ML Builder",
    organization: "COFRAME (24-hr Hackathon) · Amazon ML Challenge 2026 · SIH 2026",
    type: "Hackathon",
    badge: "hackathons & ml",
    repoUrl: "https://github.com/Satvik-4web/coframe",
    description: "Rapidly moving from ambiguous problem statements to evaluated multi-agent prototypes and competitive XGBoost pipelines.",
    highlights: [
      "Built COFRAME in 24 hours: dual-agent (NOVA + PIXEL) human-AI co-editing workspace with conflict recovery",
      "Owned end-to-end Amazon ML Challenge 2026 XGBoost pipeline from extraction and blocking to validated submission",
      "Engineered Sovara AI (local RAG & tool orchestration) and RALLY (local-first Windows voice desktop agent)"
    ],
    techStack: ["XGBoost", "LangGraph", "Ollama", "Qdrant", "FastAPI", "React"]
  }
];
