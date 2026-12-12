export const site = {
  name: "Leen El Zoubi",
  shortName: "Leen",
  role: "Data Scientist & AI Engineer",
  location: "Irbid, Jordan",
  timezone: "UTC+3",
  email: "leenelzoubi11@gmail.com",
  phone: "+962 79 002 7353",
  phoneHref: "+962790027353",
  linkedin: "https://www.linkedin.com/in/leen-el-zoubi-425342255",
  github: "https://github.com/leenelzoubii",
  githubUsername: "leenelzoubii",
  availability: "Open to freelance projects and graduate roles",
  currentRole: "Business Analysis Intern @ BA+",
  tagline:
    "I turn messy data, video and text into working AI products — then design the interface that makes them make sense.",

  // First-person rewrite of the CV summary; every claim comes from the CV.
  summary:
    "I am a data science graduate from Jordan University of Science and Technology (GPA 3.82/4.0, Dean's List) with hands-on experience building production automation, computer vision and NLP applications. I built a video-based autism screening system, a RAG chatbot that is live and used by students, and a Python tool that was integrated into SITA's production environment. I won 1st place among 50+ teams in the Maqsam Arabic PII Redaction Challenge, and I am currently a Business Analysis Intern at BA+.",

  shortBio:
    "Data scientist and AI engineer focused on NLP, computer vision and medtech — with a designer's eye for the interfaces people actually use.",

  focusAreas: [
    "Natural Language Processing",
    "Computer Vision & MedTech",
    "Data Analysis",
    "Visual & Graphic Design",
    "Technical English",
  ],

  stats: [
    { value: "3.82", label: "GPA / 4.0", note: "Dean's List" },
    { value: "97.1%", label: "Best model accuracy", note: "JASMINE screening" },
    { value: "1st", label: "of 50+ teams", note: "Maqsam PII challenge" },
    { value: "8.0", label: "IELTS Academic", note: "English, native-level" },
  ],
} as const;

export type SkillGroup = {
  id: string;
  title: string;
  icon: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    title: "Languages & Libraries",
    icon: "⌨",
    skills: [
      "Python",
      "C++",
      "R",
      "SQL",
      "TypeScript",
      "Node.js",
      "HTML",
      "CSS",
      "Flask",
      "FastAPI",
      "React",
      "React Native",
      "Pandas",
      "NumPy",
      "Seaborn",
      "Plotly",
      "OpenCV",
      "MediaPipe",
    ],
  },
  {
    id: "ml",
    title: "Machine Learning & AI",
    icon: "◈",
    skills: [
      "PyTorch",
      "TensorFlow / Keras",
      "scikit-learn",
      "Machine Learning",
      "Deep Learning",
      "Computer Vision",
      "Object Detection",
      "YOLOv2",
      "Natural Language Processing",
      "LLMs",
      "Retrieval-Augmented Generation",
      "Agentic RAG",
      "Fine-Tuning Pre-Trained Models",
      "OpenAI API",
      "Prompt Engineering",
      "Predictive Modeling",
    ],
  },
  {
    id: "data",
    title: "Data",
    icon: "▤",
    skills: [
      "Data Cleaning",
      "Data Wrangling",
      "Data Mining",
      "Feature Engineering",
      "Statistical Analysis",
      "Data Visualization",
      "Excel",
      "Power BI",
    ],
  },
  {
    id: "tools",
    title: "Tools & Platforms",
    icon: "⚙",
    skills: [
      "Microsoft Excel",
      "Word",
      "PowerPoint",
      "Outlook",
      "Teams",
      "Microsoft Azure",
      "ServiceNow",
      "Streamlit",
      "Vercel",
      "Render",
      "n8n",
      "Docker",
      "Git",
      "GitHub",
      "HuggingFace",
      "Jupyter",
      "Google Colab",
      "Kaggle",
      "VS Code",
    ],
  },
];

export type Experience = {
  role: string;
  company: string;
  mode?: string;
  period: string;
  current?: boolean;
  bullets: string[];
};

export const experience: Experience[] = [
  {
    role: "Business Analysis Intern",
    company: "BA+",
    mode: "Online",
    period: "Nov 2026 — Present",
    current: true,
    bullets: [
      "Selected from many applicants for a remote internship applying business analysis in practice.",
      "Learning business processes, business intelligence and business analysis under the guidance of leading business analysts, alongside professionals from various fields.",
    ],
  },
  {
    role: "Automation and AI Trainee",
    company: "SITA",
    period: "Aug 2026 — Oct 2026",
    bullets: [
      "Built a fully customizable Python QR code generator that replaced a manual process and was integrated into SITA's production environment.",
      "Developed two Python GUI applications for internal use.",
      "Worked in the DSO office (supporting company services with ServiceNow, ticketing processes and operational tools) and the automation department (workflows and tools that reduce manual work).",
      "Documented projects to the standards expected in a large enterprise.",
    ],
  },
  {
    role: "Freelancer — Data Science & AI Projects",
    company: "Independent",
    period: "Oct 2023 — Present",
    current: true,
    bullets: [
      "Manara (RAG chatbot): designed, built and deployed a school chatbot powered by the OpenAI API and a custom knowledge base.",
      "ACR — Ancient Civilization Reconstructor: built and deployed an interactive learning website on ancient sites and landmarks, featuring 3D models, videos, flashcards and an AI image restorer.",
      "Delivered technical and project-based support to students and small businesses, managing multiple projects independently, communicating with clients and meeting deadlines.",
    ],
  },
  {
    role: "Private Tutor — Data Science & AI",
    company: "Independent",
    period: "Oct 2024 — Present",
    current: true,
    bullets: [
      "Tutor students one-on-one in data science, machine learning and deep learning fundamentals.",
      "Guide students through practical problem-solving to build theoretical foundations and applied skills.",
    ],
  },
];

export const education = {
  degree: "Bachelor of Science in Data Science",
  school: "Jordan University of Science and Technology",
  location: "Irbid, Jordan",
  graduation: "October 2026",
  gpa: "3.82 / 4.0",
  honours: "Dean's List",
  courses: [
    "Machine Learning",
    "Deep Learning",
    "Natural Language Processing",
    "AI for Healthcare",
    "Big Data",
    "Cloud Computing",
    "Operating Systems",
    "Data Structures",
    "Algorithms",
  ],
};

export const awards = [
  {
    title: "1st Place — Maqsam Arabic PII Redaction Challenge",
    note: "NLP competition, 50+ teams across the Middle East",
  },
  { title: "Microsoft Certified: Azure AI Fundamentals", note: "Certification" },
  { title: "IBM Data Science Professional Certificate", note: "Certification" },
  { title: "Google Data Analytics Professional Certificate", note: "Certification" },
  { title: "NVIDIA: Fundamentals of NLP and Transformers", note: "Certification" },
  { title: "Power BI Fundamentals", note: "Certification" },
];

export type LeadershipItem = {
  role: string;
  org: string;
  period: string;
  note: string;
};

export const leadership: LeadershipItem[] = [
  {
    role: "Data Science Batch Representative",
    org: "Student Council",
    period: "Oct 2024 — Jun 2026",
    note: "Guided students on university life and course selection, organized orientation sessions and coordinated between students, professors and administration.",
  },
  {
    role: "Webmaster and Co-Founder",
    org: "IEEE JUST Computational Intelligence Society",
    period: "Oct 2024 — Oct 2025",
    note: "Helped found the chapter; managed its online presence and published announcements and technical content.",
  },
  {
    role: "Volunteer Tutor",
    org: "Student Club",
    period: "Oct 2024 — Oct 2025",
    note: "Delivered online lessons on data wrangling, visualization and introductory machine learning to junior students.",
  },
  {
    role: "Data Annotator (Research Volunteer)",
    org: "Multimodal deep learning research",
    period: "Aug 2025 — Dec 2025",
    note: "Annotated political memes for a multimodal deep learning research paper on targeted-entity characterization.",
  },
  {
    role: "Design and Social Media Volunteer",
    org: "JYSP 2025 & JUST ACM Chapter",
    period: "Apr 2024 — Aug 2025",
    note: "Created visual assets and social media content for the Jordan Student and Young Professionals Conference (2025) and ACM chapter events.",
  },
  {
    role: "Volunteer Photographer",
    org: "Charity events",
    period: "2023 — 2026",
    note: "Photographed charity events for three years and delivered edited photo sets for fundraising and impact reports.",
  },
];

export const languages = [
  { name: "English", level: "Native", detail: "IELTS Academic 8.0" },
  { name: "Arabic", level: "Native", detail: "First language" },
];

// Profile photo: graduation portrait (JUST, 2026).
export const profileImage = "/profile/leen-graduation.jpg" as const;
export const profileImageAlt =
  "Leen El Zoubi at her graduation, wearing a JUST gown and holding her diploma";
