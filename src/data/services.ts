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
    category: "COMPUTER VISION & VISUAL LOCALIZATION",
    title: "GPS-Denied Aerial Matching & EKF Fusion",
    technologies: ["PyTorch", "OpenCV", "GeoTIFF", "Extended Kalman Filter", "Model Evaluation"],
    description: "Developing deep-learning visual localization pipelines that match aerial camera frames with satellite map tiles using multi-signal confidence scoring and EKF sensor fusion (DRDO DIA-CoE ADE Lab).",
    proofSlug: "scenenav-ai",
    proofLabel: "SceneNav AI (with Live App Preview)",
  },
  {
    number: "02",
    category: "AGENTIC AI, RAG & VOICE AGENTS",
    title: "Local LLMs, Qdrant RAG, MCP & Multi-Agent Workflows",
    technologies: ["RAG", "Ollama", "Qdrant", "Embeddings", "MCP", "Whisper", "Playwright"],
    description: "Engineering modular RAG orchestration (Sovara AI), conflict-safe collaborative human-AI workspaces with NOVA & PIXEL (COFRAME), and approval-gated Whisper/Ollama desktop agents (RALLY 3.0).",
    proofSlug: "coframe",
    proofLabel: "COFRAME, Sovara AI & RALLY 3.0",
  },
  {
    number: "03",
    category: "END-TO-END MACHINE LEARNING PIPELINES",
    title: "Feature Engineering, Blocking & XGBoost Validation",
    technologies: ["Python", "XGBoost", "scikit-learn", "NumPy", "Model Evaluation"],
    description: "Owning complete tabular and classification ML workflows from raw dataset extraction and deterministic blocking to model tuning, validation, and live inference.",
    proofSlug: "amazon-ml-2026",
    proofLabel: "Amazon ML Challenge 2026",
  },
  {
    number: "04",
    category: "FULL-STACK, REAL-TIME APIS & OBE SYSTEMS",
    title: "FastAPI, React, Electron & NBA Accreditation Analytics",
    technologies: ["FastAPI", "React", "TypeScript", "Electron", "WebSockets", "Supabase", "MySQL"],
    description: "Building real-time WebSocket workspaces, Electron desktop interfaces, and Outcome-Based Education (OBE) Self-Assessment Report analytics for NBA accreditation at DSAI, TIET.",
    proofSlug: "nba-sar-platform",
    proofLabel: "NBA SAR Platform & Full-Stack Systems",
  },
  {
    number: "05",
    category: "INTERACTIVE CAMPUS PLATFORMS & UNITY VR",
    title: "Student-Facing UIs & Unity VR Lab Simulators",
    technologies: ["React", "Unity", "VR", "Three.js", "WebGL"],
    description: "Designing and engineering the student-facing web experience and Unity VR academic lab simulator for CampusVerse, backed by INR 1.1 lakh in funding from Thapar's ELC.",
    proofSlug: "campusverse",
    proofLabel: "CampusVerse (Live Deployed Portal)",
  },
];
