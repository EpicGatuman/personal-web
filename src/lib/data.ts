export const profile = {
  name: "Matías",
  handle: "matias",
  location: "Barcelona, ES",
  timezone: "Europe/Madrid",
  email: "hi@matias.dev",
  github: "EpicGatuman",
  telegram: "@matzz",
};

export const manifesto = `I build things that turn data into decisions. Most days that means stitching optimization, ML, and unglamorous infrastructure into something that actually ships.`;

export const heroTagline = {
  text: "Data scientist and mathematician working at the seam of optimization, forecasting, and the messy real world.",
};

export type Honour = {
  rank: string;
  title: string;
  arena: string;
  year: string;
  opponents: string;
  result: string;
  status: "won" | "in-progress" | "filed";
};

export const honours: Honour[] = [
  {
    rank: "S",
    title: "AA1 · Kaggle Liver",
    arena: "UPC Barcelona",
    year: "2025",
    opponents: "30+ cohort teams",
    result: "2nd place",
    status: "won",
  },
  {
    rank: "A",
    title: "TDR Recommenders",
    arena: "Universitat de Lleida",
    year: "2022",
    opponents: "All-Catalonia high-school cohort",
    result: "UdL award",
    status: "won",
  },
  {
    rank: "??",
    title: "Damm Smart Truck",
    arena: "Interhack BCN, DDI Mollet",
    year: "2026",
    opponents: "Industry teams",
    result: "In play",
    status: "in-progress",
  },
];

export const education = [
  {
    period: "2023 — now",
    degree: "Dual Bachelor in Data Science Engineering and Mathematics",
    school: "Universitat Politècnica de Catalunya (UPC) and FME Barcelona",
    note: "CFIS-style dual track. Probability, optimization, and statistical learning by day, software by night.",
  },
  {
    period: "2021 — 2023",
    degree: "Batxillerat Científic and TDR",
    school: "Institut, Catalonia",
    note: "Research project on recommendation engines awarded by the Universitat de Lleida.",
  },
];

export type Project = {
  index: string;
  title: string;
  year: string;
  role: string;
  href?: string;
  blurb: string;
  tags: string[];
  accent?: boolean;
  award?: string;
};

export const projects: Project[] = [
  {
    index: "01",
    title: "Damm Smart Truck",
    year: "2026",
    role: "Interhack BCN, reto Damm / DDI Mollet",
    href: "https://github.com/EpicGatuman/damm-smart-truck",
    blurb:
      "Joint route plus truck-loading optimizer for a real beverage distribution problem. Pairs OR-tools routing with a 3D bin-packing visualizer over Next.js, deck.gl, and three.js.",
    tags: ["Next.js", "deck.gl", "three.js", "OR-tools"],
    accent: true,
  },
  {
    index: "02",
    title: "ML Pipeline · Liver Disease",
    year: "2025",
    role: "AA1 Kaggle · UPC",
    href: "https://github.com/EpicGatuman/ML_Pipeline_for_Liver_Disease_Prediction",
    blurb:
      "End-to-end ML competition pipeline: preprocessing, feature selection, imbalance handling, ensembles. Soft-voting classifier landed 2nd place against the cohort.",
    tags: ["Python", "scikit-learn", "ensembles", "Kaggle"],
    award: "2nd place",
  },
  {
    index: "03",
    title: "IPC Spain · Time Series",
    year: "2025",
    role: "Forecasting the Spanish CPI",
    href: "https://github.com/EpicGatuman/Time_Series_Forecasting_IPC_Spain",
    blurb:
      "Univariate and multivariate forecasting of the Spanish Consumer Price Index using ARIMA, ETS, and regression with exogenous variables. Built with Marc Cascant.",
    tags: ["R", "ARIMA", "ETS", "regression"],
  },
  {
    index: "04",
    title: "Drug Consumption · MVA",
    year: "2025",
    role: "Multivariate analysis · UPC",
    href: "https://github.com/EpicGatuman/Drug_Consumption_Multivariate_Analysis",
    blurb:
      "Dimensionality reduction, clustering, and classification on psychological and demographic data. Focus on interpretability and real-world insight over leaderboard points.",
    tags: ["Python", "PCA", "clustering", "classification"],
  },
  {
    index: "05",
    title: "2D Strip Packing",
    year: "2024",
    role: "Metaheuristics · UPC",
    href: "https://github.com/EpicGatuman/PracticaAP3",
    blurb:
      "Exhaustive, greedy, and custom metaheuristic approaches to the 2D strip-packing problem. The conceptual prequel to Damm Smart Truck's 3D loading puzzle.",
    tags: ["C++", "metaheuristics", "OR"],
  },
  {
    index: "06",
    title: "tdrmotorsrecomanacio",
    year: "2022",
    role: "Recommendation engines · TDR",
    href: "https://github.com/EpicGatuman/tdrmotorsrecomanacio",
    blurb:
      "High-school research on the social impact of recommendation engines. Awarded by the Universitat de Lleida.",
    tags: ["research", "recommenders"],
    award: "UdL award",
  },
];

export const stack = [
  "Python",
  "R",
  "TypeScript",
  "C++",
  "scikit-learn",
  "PyTorch",
  "NumPy",
  "Pandas",
  "ARIMA",
  "OR-Tools",
  "Next.js",
  "React",
  "Tailwind",
  "deck.gl",
  "Three.js",
  "Motion",
  "PostgreSQL",
  "Docker",
  "Linux",
  "Git",
  "LaTeX",
  "Quarto",
  "Claude Code",
  "MCP",
];

export const nowItems = [
  {
    label: "Building",
    value:
      "the Damm Smart Truck demo for Interhack BCN 2026, two days out from the deadline",
  },
  {
    label: "Studying",
    value:
      "applied optimization and probabilistic forecasting at UPC Barcelona",
  },
  {
    label: "Reading",
    value: "anything on durable workflows and small-team operating manuals",
  },
  {
    label: "Location",
    value: "Barcelona, between Sant Cugat and Mollet",
  },
];
