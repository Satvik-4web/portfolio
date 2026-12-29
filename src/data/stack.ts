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
  { id: "opencv", name: "OpenCV", caption: "used in: scenenav-ai", accent: "#5EEAD4" },
  { id: "xgboost", name: "XGBoost", caption: "used in: amazon-ml-2026", accent: "#5EEAD4" },
  { id: "ollama", name: "Ollama", caption: "used in: sovara-ai · rally 3.0", accent: "#F5C26B" },
  { id: "qdrant", name: "Qdrant", caption: "used in: sovara-ai", accent: "#FB7185" },
  { id: "langgraph", name: "MCP & Agents", caption: "used in: rally 3.0 · coframe", accent: "#5EEAD4" },
  { id: "fastapi", name: "FastAPI", caption: "used in: coframe · rally 3.0", accent: "#5EEAD4" },
  { id: "react", name: "React", caption: "used in: coframe · campusverse", accent: "#5EEAD4" },
  { id: "typescript", name: "TypeScript", caption: "used in: coframe · nextime", accent: "#8AA2FF" },
  { id: "electron", name: "Electron", caption: "used in: rally 3.0", accent: "#8AA2FF" },
  { id: "unity", name: "Unity VR", caption: "used in: campusverse", accent: "#F5C26B" },
];

export const row2Techs: TechItem[] = [
  { id: "python", name: "Python", caption: "used in: ai / ml / vision", accent: "#F5C26B" },
  { id: "scikit", name: "scikit-learn", caption: "used in: ml pipelines", accent: "#F5C26B" },
  { id: "numpy", name: "NumPy", caption: "used in: scenenav · amazon-ml", accent: "#8AA2FF" },
  { id: "supabase", name: "Supabase", caption: "used in: coframe · nextime", accent: "#5EEAD4" },
  { id: "oracle", name: "MySQL & SQL", caption: "used in: nba-sar · dbms", accent: "#FB7185" },
  { id: "nextjs", name: "Next.js", caption: "used in: nextime · portfolio", accent: "#D7E2EA" },
  { id: "threejs", name: "Three.js", caption: "used in: campusverse · portfolio", accent: "#8AA2FF" },
  { id: "redis", name: "WebSockets", caption: "used in: coframe · prism-rag", accent: "#FB7185" },
  { id: "docker", name: "Git & CI", caption: "used in: all repositories", accent: "#8AA2FF" },
  { id: "tailwind", name: "Tailwind CSS", caption: "used in: coframe · nextime", accent: "#5EEAD4" },
  { id: "vercel", name: "Vercel", caption: "used in: campusverse · nextime", accent: "#D7E2EA" },
];

export const techCategories: TechCategory[] = [
  {
    title: "AI / ML & Computer Vision",
    code: "01 // MODELS, VISION & EVALUATION",
    description: "PyTorch visual localization, GeoTIFF satellite matching, Extended Kalman Filtering, and gradient-boosted tabular pipelines.",
    skills: [
      { name: "PyTorch & Visual Localization", level: "Aerial-to-Satellite Embeddings", usedIn: "SceneNav AI", accent: "#FB7185" },
      { name: "OpenCV & GeoTIFF Rasters", level: "Homography, RANSAC & Multi-Signal", usedIn: "DRDO DIA-CoE", accent: "#5EEAD4" },
      { name: "Extended Kalman Filter (EKF)", level: "Sensor Fusion Under Noise", usedIn: "SceneNav AI", accent: "#8AA2FF" },
      { name: "XGBoost & scikit-learn", level: "Feature Engineering, Blocking & Eval", usedIn: "Amazon ML 2026", accent: "#5EEAD4" },
      { name: "NumPy & Model Evaluation", level: "Vectorized Transforms & Metrics", usedIn: "All ML Projects", accent: "#F5C26B" },
    ]
  },
  {
    title: "Generative AI & Agent Systems",
    code: "02 // RAG, LOCAL LLMS & MCP",
    description: "Modular RAG retrieval on Qdrant, conflict-checked human-AI workspaces, Whisper STT, and approval-gated MCP agents.",
    skills: [
      { name: "RAG, Embeddings & Qdrant", level: "Vector Indexing & Context Grounding", usedIn: "Sovara AI", accent: "#FB7185" },
      { name: "Local LLMs (Ollama)", level: "On-Device Planning & Reasoning", usedIn: "Sovara AI · RALLY 3.0", accent: "#F5C26B" },
      { name: "Multi-Agent Orchestration", level: "Versioned State & Conflict Recovery", usedIn: "COFRAME (NOVA/PIXEL)", accent: "#8AA2FF" },
      { name: "MCP, Whisper & Playwright", level: "8 Skills, Voice & Desktop Auto", usedIn: "RALLY 3.0", accent: "#5EEAD4" },
    ]
  },
  {
    title: "Languages & Core CS",
    code: "03 // PROGRAMMING FOUNDATIONS",
    description: "Systems and application engineering grounded in DSA, Image Processing, DBMS, Operating Systems, and Probability & Statistics.",
    skills: [
      { name: "Python", level: "ML, CV, FastAPI & Automation", usedIn: "AI / ML / Vision", accent: "#F5C26B" },
      { name: "TypeScript & JavaScript", level: "Strict Frontend & Desktop Apps", usedIn: "COFRAME · RALLY · NexTime", accent: "#8AA2FF" },
      { name: "C++ & C", level: "DSA, Algorithms & Performance", usedIn: "Core CS & Systems", accent: "#FB7185" },
      { name: "SQL (MySQL / Supabase)", level: "OBE Analytics, 3NF & Real-Time Sync", usedIn: "NBA SAR · COFRAME", accent: "#5EEAD4" },
    ]
  },
  {
    title: "Development, Desktop & Unity VR",
    code: "04 // FRAMEWORKS & PLATFORMS",
    description: "Real-time APIs, Electron desktop agents, Unity VR academic simulators, and deployed web portals.",
    skills: [
      { name: "FastAPI · REST APIs · WebSockets", level: "Async Streaming & Multi-Agent Sync", usedIn: "COFRAME · RALLY 3.0", accent: "#5EEAD4" },
      { name: "React · Electron · Next.js", level: "Web Portals & Windows Desktop HUDs", usedIn: "RALLY 3.0 · CampusVerse", accent: "#D7E2EA" },
      { name: "Unity & VR", level: "Immersive Academic Lab Simulation", usedIn: "CampusVerse (ELC)", accent: "#F5C26B" },
      { name: "Git · GitHub · Vercel", level: "Version Control, CI/CD & Hosting", usedIn: "All Deployments", accent: "#8AA2FF" },
    ]
  }
];
