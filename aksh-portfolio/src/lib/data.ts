// Resume-backed content. Keep project claims and links in sync with public/resume.pdf.
export const PERSONAL = {
  name: "Aksh Aggarwal",
  tagline:
    "I work on predicting RNA activity from pathology slides and molecular data. At MyCollegeRoute, I’m rebuilding the backend for college admissions.",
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
    title: "Speech Separation",
    category: "AUDIO / DEEP LEARNING",
    description: "Separating three overlapping voices from a single recording.",
    whatIDid:
      "I used bidirectional Mamba blocks to track patterns across time and frequency in a spectrogram. The model estimates a complex mask for each speaker, then a shared inverse STFT decoder reconstructs each voice.",
    metric: "6.8 dB",
    metricLabel: "SI-SDR on Libri3Mix",
    tech: ["PyTorch", "SPMamba", "Libri3Mix"],
    link: "https://github.com/Garv-S07/SoundSeparation",
    diagram: "audio",
  },
  {
    title: "Richard Feynman Digital Twin",
    category: "LANGUAGE / RETRIEVAL",
    description:
      "A conversational assistant that remembers earlier sessions and grounds answers in source passages.",
    whatIDid:
      "I combined BM25 keyword search and BGE vector search in ChromaDB, removed duplicates and merged the rankings with reciprocal rank fusion. Llama 3.1 takes over if a Gemini request fails.",
    metric: "2,700+",
    metricLabel: "source passages",
    tech: ["Python", "LangChain", "Gemini", "ChromaDB"],
    link: "https://github.com/Aksh2906/Digital-Twin",
    diagram: "retrieval",
  },
  {
    title: "Gesture Sense",
    category: "VISION / INTERACTION",
    description: "Controlling a desktop with hand gestures.",
    whatIDid:
      "I trained a Keras classifier on 69 features from 3D hand landmarks and finger orientations. To keep the controls steady, I used a vote across the last five predictions above 70% confidence.",
    metric: "93%",
    metricLabel: "gesture recognition accuracy",
    tech: ["TensorFlow", "OpenCV", "MediaPipe", "WebSockets"],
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
export const CURRENT_ROLES = [
  {
    role: "Researcher",
    company: "Vision and Interpretability Lab (VAIL)",
    shortName: "VAIL",
    date: "Nov 2026 — Present",
    points: [
      "I built a Kalman fusion model that predicts 80 RNA program scores from pathology slides, DNA and methylation data. For each patient, the model updates its predictions using only the available inputs.",
      "I tested it on 5,204 TCGA patients across 11 cancer types, holding out entire institutions. Median Pearson correlation within cancer types was 9.7% higher than the best baseline and at least 16.4% higher than each of 12 published fusion methods.",
      "Without retraining, the model outperformed all baselines on 271 CPTAC patients with complete data.",
    ],
    tech: [
      "Multimodal learning",
      "Kalman filtering",
      "Computational pathology",
    ],
  },
  {
    role: "Forward Deployed Engineer",
    company: "MyCollegeRoute",
    shortName: "MyCollegeRoute",
    date: "Nov 2026 — Present",
    points: [
      "I’m rebuilding the admissions backend with Next.js and Payload CMS and migrating application data to PostgreSQL.",
      "I’m developing student authentication and college prediction tools and deploying the platform on Google Cloud.",
    ],
    tech: ["Next.js", "Payload CMS", "PostgreSQL", "Google Cloud"],
  },
];
export const EXPERIENCE = [
  ...CURRENT_ROLES.map((job) => ({ ...job, current: true })),
  {
    current: false,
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
  { group: "Languages", items: ["Python", "C++", "TypeScript", "C"] },
  {
    group: "Machine learning",
    items: [
      "PyTorch",
      "Deep learning",
      "Multimodal learning",
      "Survival analysis",
      "Model interpretability",
    ],
  },
  {
    group: "Computer vision",
    items: [
      "OpenCV",
      "MediaPipe",
      "YOLO",
      "InsightFace",
      "Image segmentation",
      "Computational pathology",
    ],
  },
  {
    group: "LLMs & agents",
    items: [
      "Agent harness engineering",
      "LLM fine-tuning",
      "Conversational memory",
      "Multi-model fallback",
    ],
  },
  {
    group: "NLP & retrieval",
    items: [
      "RAG",
      "LangChain",
      "Gemini",
      "ChromaDB",
      "Semantic search",
      "Reranking",
    ],
  },
  {
    group: "Web, data & cloud",
    items: [
      "Next.js",
      "Payload CMS",
      "PostgreSQL",
      "Docker",
      "Google Cloud (GCP)",
    ],
  },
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
