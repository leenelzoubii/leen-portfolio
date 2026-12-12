export type ProjectLink = string | null;

export type Project = {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  category: "Graduation project" | "Freelance" | "Data analysis";
  period: string | null;
  tone: "pink" | "sage" | "cream" | "ink";
  summary: string;
  overview: string[];
  highlights: string[];
  tools: string[];
  methods: string[];
  metrics: { label: string; value: string }[];
  links: {
    demo: ProjectLink;
    repo: ProjectLink;
    docs: ProjectLink;
  };
  documentation: {
    summary: string;
    link: ProjectLink;
  };
};

/**
 * All four projects come from the CV. Anything the CV does not provide
 * (live URLs, repository links, documentation links) is `null` and is
 * rendered as an explicit "to be added" placeholder — never invented.
 *
 * Repository links for Manara and ACR were confirmed on the public GitHub
 * profile (github.com/leenelzoubii). No public repository could be confirmed
 * for JASMINE or the mental-health analysis, so those stay as placeholders.
 */
export const projects: Project[] = [
  {
    slug: "jasmine",
    index: "01",
    title: "JASMINE",
    subtitle:
      "Jordanian Autism Screening using Multimodal Intelligent Neurodevelopmental Evaluation",
    category: "Graduation project",
    period: "Oct 2025 — Jun 2026",
    tone: "pink",
    summary:
      "A computer-vision screening platform that analyses children's motor behaviour from video to support early autism detection — built as a screening and risk-stratification tool, not a diagnostic device.",
    overview: [
      "JASMINE was my graduation project: an end-to-end platform that helps specialists screen for Autism Spectrum Disorder (ASD) by analysing motor behaviour in video. It is designed as a screening and risk-stratification tool, explicitly not a diagnostic device.",
      "A specialist uploads any video and the pipeline runs MediaPipe pose extraction with OpenCV, producing 25-keypoint pose sequences and 983 engineered motion features per subject. Those features feed a stacked ensemble of classical and deep models, and the specialist sees a risk score and confidence level in an interactive dashboard.",
      "The platform is deployed on Vercel and Render. Inference was optimised for responsiveness with MediaPipe's lightweight PoseLandmarker model, optional GPU acceleration, result caching and model pre-warming, so a typical video processes in roughly 10–30 seconds depending on length.",
    ],
    highlights: [
      "Processed the MMASD dataset — 1,374 children (839 typically developing, 535 ASD), ages 2–12 — using 25-keypoint pose sequences (50 frames at 30 FPS).",
      "Engineered 983 motion features per subject from raw keypoint sequences.",
      "Trained and compared Random Forest and SVM (scikit-learn) against TCN and Transformer models (PyTorch).",
      "A stacked ensemble achieved the best results: 97.1% accuracy, 95.0% recall and 0.997 ROC-AUC under 5-fold cross-validation.",
      "Built and deployed the full platform so specialists can upload videos, run the pipeline and view risk scores in an interactive dashboard.",
      "Optimised inference with result caching, model pre-warming and optional GPU acceleration — about 10–30 seconds per video.",
    ],
    tools: [
      "Python",
      "OpenCV",
      "MediaPipe",
      "PyTorch",
      "scikit-learn",
      "Vercel",
      "Render",
    ],
    methods: [
      "Pose estimation",
      "Keypoint sequence processing",
      "Feature engineering",
      "Random Forest & SVM",
      "TCN & Transformer models",
      "Stacked ensemble",
      "5-fold cross-validation",
      "Risk stratification",
    ],
    metrics: [
      { label: "Accuracy", value: "97.1%" },
      { label: "Recall", value: "95.0%" },
      { label: "ROC-AUC", value: "0.997" },
      { label: "Children in dataset", value: "1,374" },
    ],
    links: { demo: null, repo: null, docs: null },
    documentation: {
      summary:
        "The CV describes the pipeline, dataset and model results but does not provide a public technical write-up. A full documentation set (architecture, dataset preparation, model cards and evaluation protocol) will be linked here.",
      link: null,
    },
  },
  {
    slug: "manara",
    index: "02",
    title: "Manara",
    subtitle: "RAG-based educational chatbot",
    category: "Freelance",
    period: "Nov 2025 — Dec 2025",
    tone: "sage",
    summary:
      "A Retrieval-Augmented Generation chatbot that answers academic and administrative questions for students, parents and teachers — live and in use by students.",
    overview: [
      "Manara is a Retrieval-Augmented Generation chatbot that answers academic and administrative questions for students, parents and teachers. It is live and in use by students.",
      "I built a custom knowledge base from 10+ curated multimedia sources to support semantic document retrieval and accurate response generation, implemented the RAG pipeline, and deployed it as an interactive web interface with Python and Streamlit.",
    ],
    highlights: [
      "Designed and shipped the chatbot end to end as a freelance project.",
      "Built a custom knowledge base from 10+ curated multimedia sources.",
      "Implemented semantic document retrieval to ground answers in verified school content.",
      "Deployed as an interactive Streamlit web interface — live and used by students.",
      "Uses the OpenAI API for response generation.",
    ],
    tools: ["Python", "OpenAI API", "Streamlit", "RAG"],
    methods: [
      "Retrieval-Augmented Generation",
      "Semantic document retrieval",
      "Knowledge-base curation",
      "Prompt engineering",
      "Multimedia content indexing",
    ],
    metrics: [],
    links: {
      demo: null,
      repo: "https://github.com/leenelzoubii/manara-ai",
      docs: null,
    },
    documentation: {
      summary:
        "Setup notes, the knowledge-base structure and usage instructions live in the repository. A public product documentation page has not been published yet and will be linked here.",
      link: null,
    },
  },
  {
    slug: "acr",
    index: "03",
    title: "ACR",
    subtitle: "Ancient Civilization Reconstructor",
    category: "Freelance",
    period: null,
    tone: "cream",
    summary:
      "An interactive learning website about ancient sites and landmarks — with 3D models, embedded videos, flashcards and an AI image restorer for damaged artifacts.",
    overview: [
      "ACR — Ancient Civilization Reconstructor — is an interactive learning website about ancient sites and landmarks, built with TypeScript, HTML and CSS and deployed on Vercel.",
      "It includes 3D models for exploration, embedded YouTube videos, written reference content and flashcards for quizzing users.",
      "An AI image restorer repairs images of broken or cracked artifacts through the OpenAI API (GPT-Image-2.5 Sunburst and gpt-luna 6).",
    ],
    highlights: [
      "Built and deployed the site on Vercel using TypeScript, HTML and CSS.",
      "Added explorable 3D models of ancient sites and landmarks.",
      "Embedded YouTube videos and written reference content for each topic.",
      "Built a flashcard mode for self-quizzing.",
      "Integrated an OpenAI-powered image restorer that reconstructs damaged artifact photos.",
    ],
    tools: ["TypeScript", "HTML", "CSS", "Vercel", "OpenAI API", "3D models"],
    methods: [
      "Interactive 3D exploration",
      "Embedded media",
      "Flashcard-based learning",
      "AI image restoration",
    ],
    metrics: [],
    links: {
      demo: null,
      repo: "https://github.com/leenelzoubii/Ancient-Civilization-Reconstructor",
      docs: null,
    },
    documentation: {
      summary:
        "The CV does not list a live URL or documentation link for ACR. Build notes and the project structure are in the repository; a dedicated documentation page will be added here.",
      link: null,
    },
  },
  {
    slug: "mental-health-socioeconomic-analysis",
    index: "04",
    title: "Mental Health & Socioeconomic Factors Analysis",
    subtitle: "Survey data analysis",
    category: "Data analysis",
    period: "Nov 2025 — Jan 2026",
    tone: "ink",
    summary:
      "An exploratory study of how mental distress, resilience, income, gender and food insecurity relate to one another in survey data.",
    overview: [
      "This project analysed survey data covering mental distress, resilience, income, gender and food insecurity.",
      "I performed data preprocessing, feature engineering and exploratory data analysis in Python with Pandas, NumPy, Seaborn and Plotly, then applied non-parametric statistical tests and built interactive visualisations to identify trends across these factors.",
    ],
    highlights: [
      "Cleaned and prepared survey data, then engineered features for the analysis.",
      "Ran exploratory data analysis across mental distress, resilience, income, gender and food insecurity.",
      "Applied non-parametric statistical tests appropriate for the survey distributions.",
      "Built interactive Plotly visualisations to communicate trends.",
    ],
    tools: ["Python", "Pandas", "NumPy", "Seaborn", "Plotly"],
    methods: [
      "Data cleaning",
      "Feature engineering",
      "Exploratory data analysis",
      "Non-parametric statistical testing",
      "Interactive visualisation",
    ],
    metrics: [],
    links: { demo: null, repo: null, docs: null },
    documentation: {
      summary:
        "The CV does not list a public notebook or write-up for this analysis. A cleaned notebook and a short methodology note will be published here.",
      link: null,
    },
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getNextProject(slug: string): Project {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length];
}
