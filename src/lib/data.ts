// Language-neutral facts. Localized copy (blurbs, notes, descriptions) lives in i18n.tsx, keyed by id.

export const profile = {
  name: "Matías Mora Molina",
  short: "Matías Mora",
  email: "matiasmoramolina17@gmail.com",
  github: "matiasmoram",
  githubUrl: "https://github.com/matiasmoram",
  linkedin: "https://www.linkedin.com/in/matiasmoramolina/",
};

export type Project = {
  id: string;
  title: string;
  year: string;
  tags: string[];
  href: string;
  award?: boolean;
};

export const projects: Project[] = [
  {
    id: "damm",
    title: "Damm Smart Truck",
    year: "2026",
    tags: ["Next.js", "deck.gl", "three.js", "OR-Tools"],
    href: "https://github.com/matiasmoram/damm-smart-truck",
  },
  {
    id: "binefar",
    title: "CD Binéfar Promotion Predictor",
    year: "2026",
    tags: ["Python", "Monte-Carlo", "Dixon-Coles"],
    href: "https://github.com/matiasmoram/binefar-promotion-predictor",
  },
  {
    id: "liver",
    title: "Liver Disease ML Pipeline",
    year: "2025",
    tags: ["Python", "scikit-learn", "ensembles"],
    href: "https://github.com/matiasmoram/ML_Pipeline_for_Liver_Disease_Prediction",
    award: true,
  },
  {
    id: "ipc",
    title: "Spanish CPI Forecasting",
    year: "2025",
    tags: ["R", "ARIMA", "ETS"],
    href: "https://github.com/matiasmoram/Time_Series_Forecasting_IPC_Spain",
  },
  {
    id: "drug",
    title: "Drug Consumption · Multivariate Analysis",
    year: "2025",
    tags: ["Python", "PCA", "clustering"],
    href: "https://github.com/matiasmoram/Drug_Consumption_Multivariate_Analysis",
  },
  {
    id: "packing",
    title: "2D Strip Packing",
    year: "2024",
    tags: ["C++", "metaheuristics", "OR"],
    href: "https://github.com/matiasmoram/PracticaAP3",
  },
  {
    id: "tdr",
    title: "Recommender Systems · Research",
    year: "2022",
    tags: ["research", "recommenders"],
    href: "https://github.com/matiasmoram/tdrmotorsrecomanacio",
    award: true,
  },
];

export type Role = {
  id: string;
  org: string;
  location: string;
  period: string;
};

export const experience: Role[] = [
  { id: "prosper", org: "Prosper AI", location: "Barcelona", period: "Jun 2026 - Present" },
  { id: "laborPt", org: "LaborAI", location: "Remote", period: "Sep 2025 - Jan 2026" },
  { id: "laborFt", org: "LaborAI", location: "Madrid", period: "Jun 2025 - Sep 2025" },
  { id: "ta", org: "UPC · Calculus II", location: "Barcelona", period: "2026 - 2027" },
  { id: "tutor", org: "Maths & Physics tutoring", location: "Lleida", period: "2020 - 2023" },
  { id: "netsfera", org: "Netsfera", location: "Lleida", period: "2022 - 2024" },
];

export type Edu = {
  id: string;
  school: string;
  period: string;
  stats?: { value: string; kind: "gpa" | "ects" | "scholarship" | "grade" }[];
};

export const education: Edu[] = [
  {
    id: "cfis",
    school: "Universitat Politècnica de Catalunya · CFIS",
    period: "2023 - Present",
    stats: [
      { value: "8.69 / 10", kind: "gpa" },
      { value: "230.5 ECTS", kind: "ects" },
      { value: "50%", kind: "scholarship" },
    ],
  },
  {
    id: "bac",
    school: "Col·legi Claver · Jesuïtes Lleida",
    period: "2021 - 2023",
    stats: [
      { value: "13.8 / 14", kind: "grade" },
      { value: "10 / 10", kind: "gpa" },
    ],
  },
  {
    id: "ushs",
    school: "U.S. High School Dual Diploma · Florida",
    period: "2020 - 2023",
  },
];

// Matrícula d'Honor distinctions (top ~10% of the cohort), from the CFIS transcript.
export const distinctions: string[] = [
  "Databases",
  "Algorithmics & Programming I",
  "Computer Architecture I",
  "Information Theory",
  "Topology",
  "Ordinary Differential Equations",
  "Probability Theory",
  "Partial Differential Equations",
  "Quantum Computing",
];

export const awards: string[] = ["udl", "pedrera", "cangur", "debate", "volunteer"];

export const skills = {
  math: [
    "Analysis",
    "Probability",
    "Differential equations",
    "Differential geometry",
    "Combinatorics",
    "Numerical methods",
  ],
  interests: [
    "PDEs",
    "Probability theory",
    "Mathematical machine learning",
    "Geometry",
    "Combinatorial structures",
  ],
  tools: [
    "Python",
    "R",
    "C++",
    "SQL",
    "TypeScript",
    "NumPy",
    "pandas",
    "scikit-learn",
    "Git",
    "Docker",
    "LaTeX",
  ],
};

export const languages: { name: string; levelKey: string }[] = [
  { name: "Català", levelKey: "native" },
  { name: "Español", levelKey: "native" },
  { name: "English", levelKey: "professional" },
  { name: "Deutsch", levelKey: "basic" },
];
