// Resume-backed content. Keep project claims and links in sync with public/resume.pdf.
export const PERSONAL = {
  name: "Aksh Aggarwal",
  tagline:
    "I’m studying how tissue images and gene expression data can help predict cancer outcomes.",
  email: "akshaggarwal2909@gmail.com",
  github: "https://github.com/Aksh2906",
  linkedin: "https://www.linkedin.com/in/aksh-aggarwal-3b514b212/",
  itchio: "https://akshaggarwal.itch.io/",
  resume: "/resume.pdf",
};
export const NAV_ITEMS = [
  { id: "about", label: "about", file: "README.md" },
  { id: "projects", label: "projects", file: "projects/" },
  { id: "experience", label: "experience", file: "experience.log" },
  { id: "skills", label: "stack", file: "stack.json" },
  { id: "academics", label: "education", file: "education.md" },
  { id: "achievements", label: "recognition", file: "highlights.md" },
  { id: "contact", label: "contact", file: "contact.sh" },
];
export interface Project {
  title: string;
  category: string;
  description: string;
  whatIDid: string;
  metric: string;
  metricLabel: string;
  tech: string[];
  link: string;
  diagram: "retrieval" | "audio" | "gesture" | "parking";
}
export const PROJECTS: Project[] = [
  {
    title: "Richard Feynman Digital Twin",
    category: "LANGUAGE / RETRIEVAL",
    description: "A conversational digital twin grounded in source material.",
    whatIDid:
      "Built hybrid retrieval with semantic search, MMR, and cross-encoder re-ranking. Persistent memory and multi-LLM fallback support the conversation; source grounding helps reduce hallucination.",
    metric: "2,700+",
    metricLabel: "source chunks",
    tech: ["RAG", "LangChain", "Gemini", "ChromaDB"],
    link: "https://github.com/Aksh2906/Digital-Twin",
    diagram: "retrieval",
  },
  {
    title: "Speech Separator",
    category: "AUDIO / DEEP LEARNING",
    description: "Picking individual voices out of a crowded conversation.",
    whatIDid:
      "Fed STFT features into a Mamba architecture, using a single decoder with speaker tags to separate mixed voices. Trained with OR-PIT loss for the cocktail party problem.",
    metric: "6.8",
    metricLabel: "SI-SDR score",
    tech: ["PyTorch", "SPMamba", "SOT", "STFT"],
    link: "https://github.com/Garv-S07/SoundSeparation",
    diagram: "audio",
  },
  {
    title: "Gesture Sense",
    category: "VISION / INTERACTION",
    description: "Turning hand movements into a real-time interface.",
    whatIDid:
      "Used MediaPipe to track hand landmarks and OpenCV to preprocess frames. Trained an ANN on landmark coordinates to classify gestures with 93% accuracy.",
    metric: "93%",
    metricLabel: "classification accuracy",
    tech: ["MediaPipe", "OpenCV", "ANN", "Python"],
    link: "https://github.com/Aksh2906/desktop-project/tree/main/desktop-project",
    diagram: "gesture",
  },
  {
    title: "Smart Parking System",
    category: "VISION / AUTOMATION",
    description: "Vehicle entry, exit, and charging from camera footage.",
    whatIDid:
      "Used YOLO to detect vehicles and tracked bounding boxes across a threshold line to record entry and exit. Tested on real-world footage while reducing detection noise.",
    metric: "YOLO",
    metricLabel: "vehicle detection",
    tech: ["YOLO", "OpenCV", "Computer Vision"],
    link: "https://github.com/uday-raj-malik/Smart-Parking-System",
    diagram: "parking",
  },
];
export const CURRENT_ROLE = {
  role: "Research Intern",
  company: "Vision and Interpretability Lab",
  date: "Nov 2026 — Present",
  points: [
    "I’m studying how to predict cancer survival when tissue images and gene expression profiles disagree. I’m testing whether an attention model can use uncertainty to decide how much weight to give each source.",
    "I evaluate the model on data from hospitals left out of training and remove one component at a time to see what each contributes.",
  ],
  tech: [
    "Multimodal learning",
    "Histopathology",
    "Attention",
    "Survival analysis",
  ],
};
export const EXPERIENCE = [
  CURRENT_ROLE,
  {
    role: "AI/ML Engineer Intern",
    company: "Reagvis Labs Pvt. Ltd.",
    date: "Jun — Jul 2026",
    certificate: {
      pdf: "/reagvis-internship-certificate.pdf",
      preview: "/reagvis-internship-certificate.png",
      issued: "2 August 2026",
    },
    points: [
      "I built the command-line pipeline and face-swap feature for MirrorMind, a synthetic image dataset project. The pipeline uses InsightFace to swap faces and replaces text while preserving the original fonts and layout.",
      "I designed a way to reconstruct the original images from the tool’s output for privacy and re-identification research.",
    ],
    tech: ["Python", "InsightFace", "Computer Vision", "CLI"],
  },
];
export const SKILLS = [
  { group: "Languages", items: ["Python", "C++", "C"] },
  {
    group: "Machine learning",
    items: ["PyTorch", "Deep Learning", "ANN", "CNN", "SPMamba"],
  },
  {
    group: "Language & retrieval",
    items: ["NLP", "RAG", "LangChain", "Gemini", "ChromaDB"],
  },
  { group: "Vision", items: ["OpenCV", "MediaPipe", "YOLO", "InsightFace"] },
  { group: "Interactive systems", items: ["Game Development", "Unity", "C#"] },
];
export const CERTIFICATIONS = [
  {
    title: "Machine Learning Specialisation",
    href: "https://coursera.org/share/7244ce1bff77890a042927378e963f02",
  },
  {
    title: "Deep Learning Specialisation",
    href: "https://coursera.org/share/4cb137dace3f54b96026bf88146c4650",
  },
];
export const EDUCATION = [
  {
    institution: "Delhi Technological University",
    degree: "B.Tech · Computer Engineering",
    date: "2025 — 2029",
    result: "8.55",
    unit: "CGPA",
  },
  {
    institution: "Ramjas School, Pusa Road",
    degree: "CBSE · Class XII",
    date: "2025",
    result: "93.8%",
    unit: "score",
  },
  {
    institution: "Ramjas School, Pusa Road",
    degree: "CBSE · Class X",
    date: "2023",
    result: "93.5%",
    unit: "score",
  },
];
export const ACHIEVEMENTS = [
  {
    result: "03",
    label: "THIRD PLACE",
    title: "Invictus ’26 · Heist-GPT",
    detail: "DTU · Image segmentation model",
  },
  {
    result: "01",
    label: "FIRST PLACE",
    title: "Starcade Game Jam",
    detail: "DTU · Protocol Override, built in one week",
    href: "https://akshaggarwal.itch.io/protocol-override",
  },
];
export const MEMBERSHIPS = [
  {
    name: "Artificial Intelligence and Machine Learning Society (AIMS)",
    role: "Co-Head · DTU",
  },
  { name: "JOYSTIX", role: "Member · DTU" },
];
