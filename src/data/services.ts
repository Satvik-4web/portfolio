export interface ServiceItem {
  number: string;
  category: string;
  title: string;
  technologies: string[];
  description: string;
  proofSlug: string;
  proofLabel: string;
}

export const services: ServiceItem[] = [
  {
    number: "01",
    category: "GENAI, RAG & MULTI-AGENT SYSTEMS",
    title: "Local LLMs, Orchestration & Voice Agents",
    technologies: ["RAG", "Ollama", "Qdrant", "Embeddings", "Multi-Agent Workflows", "Tool Planning"],
    description: "Designing modular RAG pipelines grounded in Qdrant vector search, collaborative human-AI workspaces with conflict checks (COFRAME), and local-first voice desktop agents (RALLY).",
    proofSlug: "sovara-ai",
    proofLabel: "Sovara AI, COFRAME & RALLY 3.0",
  },
  {
    number: "02",
    category: "MACHINE LEARNING & COMPUTER VISION",
    title: "Visual Localization, XGBoost & Neural Pipelines",
    technologies: ["PyTorch", "OpenCV", "XGBoost", "scikit-learn", "GeoTIFF", "Extended Kalman Filter"],
    description: "Building deep-learning aerial-to-satellite geo-localization pipelines with EKF sensor fusion (DRDO DIA-CoE aligned) and end-to-end competition ML pipelines from feature engineering to validation.",
    proofSlug: "scenenav-ai",
    proofLabel: "SceneNav AI & Amazon ML Challenge",
  },
  {
    number: "03",
    category: "FULL-STACK & DESKTOP ENGINEERING",
    title: "FastAPI Backends, React UIs & Electron Apps",
    technologies: ["Python", "TypeScript", "React", "Next.js", "FastAPI", "Electron", "WebSockets"],
    description: "Shipping fast, deterministic interfaces and real-time APIs — from student operating systems on Next.js & Upstash Redis to Electron desktop agents and NBA accreditation analytics.",
    proofSlug: "nextime",
    proofLabel: "NexTime, COFRAME & RALLY",
  },
  {
    number: "04",
    category: "DATABASES & INSTITUTIONAL SYSTEMS",
    title: "OBE Analytics, 3NF Modeling & RBAC",
    technologies: ["MySQL", "Oracle / PL/SQL", "Supabase", "PHP", "SQLite", "ACID Transactions"],
    description: "Developing Outcome-Based Education (OBE) attainment trackers for NBA accreditation, Oracle 19c 3NF/BCNF trigger engines, and 5-tier role-based authentication APIs.",
    proofSlug: "nba-sar-platform",
    proofLabel: "NBA SAR Platform & Systems",
  },
  {
    number: "05",
    category: "3D, UNITY VR & INTERACTIVE EXPERIENCES",
    title: "Unity VR Simulators & WebGL Spatial UIs",
    technologies: ["Unity", "VR / WebXR", "Three.js", "React Three Fiber", "GLSL Shaders"],
    description: "Creating immersive Unity VR lab simulators and browser-streamed 3D spatial platforms, including the INR 1.1 lakh TIET ELC-funded CampusVerse.",
    proofSlug: "campusverse",
    proofLabel: "CampusVerse 3D & Unity VR",
  },
];
