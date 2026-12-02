export interface Profile {
  name: string;
  fullName: string;
  role: string;
  positioning: string;
  centralMessage: string;
  headline: string;
  secondaryHeadline: string;
  institution: string;
  degree: string;
  graduationYear: string;
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  agencyRole: string;
  agencyName: string;
  agencyUrl?: string;
  resumeUrl: string;
  tagline: string;
  bioParagraphs: string[];
  currentlyExploring: string[];
}

export const profile: Profile = {
  name: "Satvik",
  fullName: "Satvik Ganda",
  role: "AI Engineering | Machine Learning | RAG & LLM Systems | Computer Vision",
  positioning: "AI Engineer & Systems Builder",
  centralMessage: "Building Intelligent Systems That Actually Work.",
  headline: "Building AI systems from data to deployment — RAG pipelines on local LLMs, multi-agent workflows, computer vision, and full-stack platforms.",
  secondaryHeadline: "Computer Engineering @ TIET '28 · Software Dev Intern (NBA SAR / DSAI) · Agency Co-founder & CTO",
  institution: "Thapar Institute of Engineering & Technology (TIET), Patiala",
  degree: "B.E. in Computer Engineering",
  graduationYear: "2028",
  email: "sganda_be24@thapar.edu",
  phone: "+91 98773 60944",
  linkedin: "https://www.linkedin.com/in/satvik-ganda/",
  github: "https://github.com/Satvik-4web",
  agencyRole: "Co-founder & CTO",
  agencyName: "Development Agency",
  agencyUrl: "https://github.com/Satvik-4web",
  resumeUrl: "./resume.pdf",
  tagline: "BUILD → BREAK → LEARN → REBUILD",
  bioParagraphs: [
    "I'm a Computer Engineering undergraduate at Thapar Institute of Engineering & Technology (Class of 2028) building AI systems from data to deployment: RAG pipelines on local LLMs, multi-agent workflows, computer-vision models, and production-style ML pipelines.",
    "Currently working as a Software Development Intern on the NBA Self-Assessment Report (SAR) platform at DSAI, TIET, while serving as Co-founder & CTO of a development agency.",
    "I enjoy moving from an open-ended problem statement to a working, evaluated prototype—whether that's GPS-denied aerial localization aligned with DRDO DIA-CoE, a 24-hour collaborative human-AI workspace, or an ELC-funded 3D/VR campus platform."
  ],
  currentlyExploring: [
    "Multi-Agent Orchestration & Recovery",
    "Local LLMs & RAG (Ollama + Qdrant)",
    "Visual Geo-Localization & GeoTIFF",
    "Desktop Voice Agents (RALLY 3.0)",
    "Outcome-Based Academic Analytics"
  ]
};
