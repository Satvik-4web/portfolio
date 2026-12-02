export interface TechItem {
  id: string;
  name: string;
  caption: string;
  accent: string;
  category?: string;
}

export interface TechCategory {
  title: string;
  code: string;
  description: string;
  skills: {
    name: string;
    level: string;
    usedIn: string;
    accent: string;
  }[];
}

export const row1Techs: TechItem[] = [
  { id: "pytorch", name: "PyTorch", caption: "used in: scenenav-ai", accent: "#FB7185" },
  { id: "xgboost", name: "XGBoost", caption: "used in: amazon-ml-2026", accent: "#5EEAD4" },
  { id: "ollama", name: "Ollama", caption: "used in: sovara-ai · rally", accent: "#F5C26B" },
  { id: "qdrant", name: "Qdrant", caption: "used in: sovara-ai", accent: "#FB7185" },
  { id: "opencv", name: "OpenCV", caption: "used in: scenenav-ai", accent: "#5EEAD4" },
  { id: "fastapi", name: "FastAPI", caption: "used in: coframe · rally", accent: "#5EEAD4" },
  { id: "react", name: "React", caption: "used in: coframe · campusverse", accent: "#5EEAD4" },
  { id: "typescript", name: "TypeScript", caption: "used in: coframe · nextime", accent: "#8AA2FF" },
  { id: "nextjs", name: "Next.js", caption: "used in: nextime · laravelapp", accent: "#D7E2EA" },
  { id: "threejs", name: "Three.js", caption: "used in: campusverse · portfolio", accent: "#8AA2FF" },
  { id: "unity", name: "Unity VR", caption: "used in: campusverse · 5g-lab", accent: "#F5C26B" },
];

export const row2Techs: TechItem[] = [
  { id: "python", name: "Python", caption: "used in: ai / ml / vision", accent: "#F5C26B" },
  { id: "langgraph", name: "AI Orchestration", caption: "used in: sovara-ai · coframe", accent: "#5EEAD4" },
  { id: "scikit", name: "scikit-learn", caption: "used in: banknote-ml · uml501", accent: "#F5C26B" },
  { id: "numpy", name: "NumPy", caption: "used in: scenenav · ml", accent: "#8AA2FF" },
  { id: "supabase", name: "Supabase", caption: "used in: coframe · nextime", accent: "#5EEAD4" },
  { id: "redis", name: "Upstash Redis", caption: "used in: nextime", accent: "#FB7185" },
  { id: "oracle", name: "Oracle / PL-SQL", caption: "used in: dbms-project", accent: "#FB7185" },
  { id: "electron", name: "Electron", caption: "used in: rally 3.0", accent: "#8AA2FF" },
  { id: "docker", name: "Docker", caption: "used in: services & rag", accent: "#8AA2FF" },
  { id: "tailwind", name: "Tailwind CSS", caption: "used in: nextime · coframe", accent: "#5EEAD4" },
  { id: "vercel", name: "Vercel", caption: "used in: nextime · campusverse", accent: "#D7E2EA" },
];

export const techCategories: TechCategory[] = [
  {
    title: "AI / ML & Computer Vision",
    code: "01 // INTELLIGENT MODELS & VISION",
    description: "End-to-end model training, feature engineering, geospatial GeoTIFF matching, and Extended Kalman Filtering.",
    skills: [
      { name: "PyTorch & Sequence Modeling", level: "Deep Visual Embeddings & Transformers", usedIn: "SceneNav AI & SAKT", accent: "#FB7185" },
      { name: "XGBoost & scikit-learn", level: "Feature Engineering, Blocking & CV", usedIn: "Amazon ML & Banknote", accent: "#5EEAD4" },
      { name: "OpenCV & GeoTIFF Rasters", level: "Satellite Matching & Image Processing", usedIn: "SceneNav AI", accent: "#5EEAD4" },
      { name: "Kalman Filtering (EKF)", level: "Noisy Measurement & IMU Fusion", usedIn: "DRDO DIA-CoE SAN", accent: "#8AA2FF" },
      { name: "NumPy & Pandas", level: "Vectorized Pipelines & Evaluation", usedIn: "All ML Pipelines", accent: "#F5C26B" },
    ]
  },
  {
    title: "Generative AI & Agent Orchestration",
    code: "02 // RAG & AUTONOMOUS WORKFLOWS",
    description: "Local-first LLM inference, dense vector retrieval, human-in-the-loop review gates, and voice desktop agents.",
    skills: [
      { name: "RAG & Embeddings", level: "Chunking, Context Grounding & Citations", usedIn: "Sovara AI & PRISM", accent: "#5EEAD4" },
      { name: "Local LLMs (Ollama)", level: "On-Device Inference & Zero Cloud Leak", usedIn: "Sovara AI & RALLY", accent: "#F5C26B" },
      { name: "Qdrant Vector Database", level: "High-Speed Dense Similarity Search", usedIn: "Sovara AI", accent: "#FB7185" },
      { name: "Multi-Agent Orchestration", level: "Tool Planning, Conflict Checks & Recovery", usedIn: "COFRAME (NOVA/PIXEL)", accent: "#8AA2FF" },
    ]
  },
  {
    title: "Languages, Backend & Databases",
    code: "03 // CORE SYSTEMS & DATA",
    description: "Typed APIs, real-time WebSockets, normalized relational schemas, and institutional Outcome-Based Education systems.",
    skills: [
      { name: "Python · SQL · C++ · C", level: "DSA, Systems & Scientific Computing", usedIn: "Core Stack", accent: "#F5C26B" },
      { name: "TypeScript · JavaScript · Dart", level: "Strict Type Contracts & Cross-Platform", usedIn: "Web, Electron & Flutter", accent: "#8AA2FF" },
      { name: "FastAPI · REST · WebSockets", level: "Async Streaming & Multi-Agent Backends", usedIn: "COFRAME & RALLY", accent: "#5EEAD4" },
      { name: "MySQL · Oracle/PL-SQL · Supabase", level: "3NF/BCNF, Triggers, RLS & OBE Analytics", usedIn: "NBA SAR & DBMS", accent: "#FB7185" },
    ]
  },
  {
    title: "Frontend, 3D/VR & Engineering Tools",
    code: "04 // INTERACTIVE UI & SIMULATION",
    description: "Modern reactive web interfaces, desktop wrappers, Unity virtual labs, and GLSL-accelerated 3D scenes.",
    skills: [
      { name: "React · Next.js · Tailwind · Electron", level: "Web Apps, PWAs & Desktop Agents", usedIn: "NexTime, COFRAME & RALLY", accent: "#D7E2EA" },
      { name: "Unity · VR · Three.js · R3F", level: "Spatial Campus Twins & VR Labs", usedIn: "CampusVerse (ELC)", accent: "#5EEAD4" },
      { name: "Flutter · PHP · Streamlit", level: "Rapid Apps, Dashboards & Mobile", usedIn: "Banknote ML & OBE", accent: "#8AA2FF" },
      { name: "Git · GitHub · Docker · MATLAB", level: "Version Control, CI/CD & Containers", usedIn: "All Repositories", accent: "#F5C26B" },
    ]
  }
];
