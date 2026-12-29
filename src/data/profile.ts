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
  academics: string;
  coursework: string[];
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
  role: "AI / ML Engineering | Agentic AI | Computer Vision",
  positioning: "AI Engineer & Systems Builder",
  centralMessage: "Building Intelligent Systems That Actually Work.",
  headline: "Building AI systems from data to deployment — GPS-denied visual localization, collaborative human-AI workspaces, local RAG, and desktop voice agents.",
  secondaryHeadline: "B.E. Computer Engineering @ TIET '28 · Software Dev Intern (NBA SAR Platform, DSAI)",
  institution: "Thapar Institute of Engineering & Technology (TIET), Patiala",
  degree: "B.E. Computer Engineering",
  graduationYear: "2028",
  academics: "Class 10: 94.2% · Class 12: 84.2%",
  coursework: [
    "Data Structures & Algorithms",
    "AI & ML",
    "Image Processing",
    "DBMS",
    "Probability & Statistics"
  ],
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
    "I'm a B.E. Computer Engineering undergraduate at Thapar Institute of Engineering & Technology (Expected 2028) working across AI/ML engineering, Agentic AI, and Computer Vision.",
    "Currently a Software Development Intern on the NBA Self-Assessment Report (SAR) platform at DSAI, TIET, building Outcome-Based Education (OBE) workflows and Course Outcome attainment analytics.",
    "Across SceneNav AI (DRDO DIA-CoE aligned visual localization), COFRAME (collaborative human-AI workspace), Sovara AI (local RAG orchestration), RALLY 3.0 (MCP/Whisper desktop voice agent), Amazon ML Challenge 2026, and the INR 1.1 lakh ELC-funded CampusVerse VR platform, I focus on taking ideas from open-ended problems to working systems."
  ],
  currentlyExploring: [
    "GPS-Denied Visual Localization & EKF",
    "Multi-Agent Co-Editing (NOVA + PIXEL)",
    "Local LLMs, Qdrant RAG & MCP",
    "Whisper Voice & Playwright Automation",
    "Outcome-Based Academic Analytics"
  ]
};
