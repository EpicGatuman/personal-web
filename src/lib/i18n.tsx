"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type Locale = "en" | "ca" | "es";
export const LOCALES: Locale[] = ["en", "ca", "es"];
const STORAGE_KEY = "mm-locale";

type Content = (typeof content)[Locale];

const content = {
  en: {
    meta: {
      title: "Matías Mora Molina, Mathematics & Data Science",
      description:
        "Mathematician and data scientist at CFIS-UPC Barcelona, working at the seam of probability, optimization, and real systems.",
    },
    nav: {
      work: "Work",
      experience: "Experience",
      education: "Education",
      awards: "Awards",
      contact: "Contact",
      notes: "Notes",
      blog: "Blog",
    },
    hero: {
      standfirst: "Barcelona · CFIS, UPC",
      tagline:
        "Mathematician and data scientist working at the seam of probability, optimization, and real systems.",
      available: "AI Engineer intern at Prosper",
      email: "Email",
      github: "GitHub",
    },
    intro: {
      heading: "A mathematician who builds.",
      body: "I study Mathematics and Data Science in CFIS, UPC's selective interdisciplinary programme, trained in probability, analysis, differential equations, geometry, and machine learning. I like problems where careful mathematics meets systems that actually ship, from structuring messy real-world data to improving production software for healthcare voice agents. What pulls me most is mathematically grounded research: PDEs, probability, geometry, combinatorics, and the theory behind machine learning.",
    },
    work: { heading: "Selected work" },
    projects: {
      damm: "Joint route-and-load optimizer for a real beverage-distribution problem, pairing OR-Tools routing with a 3D bin-packing visualizer.",
      binefar:
        "Monte-Carlo forecast of whether CD Binéfar earns promotion: time-weighted Dixon-Coles on scraped match data, walk-forward validated.",
      liver:
        "End-to-end ML competition pipeline, preprocessing, feature selection, imbalance handling, ensembles. A soft-voting classifier took 2nd place.",
      ipc: "Univariate and multivariate forecasting of the Spanish CPI with ARIMA, ETS, and regression on exogenous variables.",
      drug: "Dimensionality reduction, clustering, and classification on psychological and demographic data, favouring interpretability over leaderboard points.",
      packing:
        "Exhaustive, greedy, and custom metaheuristic approaches to the 2D strip-packing problem.",
      tdr: "High-school research on the social impact of recommender systems, awarded by the Universitat de Lleida.",
    },
    experience: {
      heading: "Experience",
      roles: {
        prosper: "AI Engineer Intern",
        laborPt: "Data Analyst & Scientist · part-time",
        laborFt: "Data Engineer & Scientist Intern",
        ta: "Teaching Assistant & AI Education Scholar",
        tutor: "Maths & Physics Tutor",
        netsfera: "Co-founder & Developer",
      },
      desc: {
        prosper:
          "Building production software for AI voice agents in healthcare admin workflows, backend and application code, focused on reliability and safe delivery to live systems.",
        laborPt:
          "Analytical models and data workflows for decision support (lead scoring, product strategy, cohorts), plus an AI-assisted review system for Spanish income-tax returns.",
        laborFt:
          "Designed relational data models for heterogeneous multi-year fiscal datasets and built OCR and LLM-assisted ETL pipelines for unstructured documents.",
        ta: "Selected for a UPC scholarship to design and evaluate AI-assisted learning resources for an undergraduate Calculus II course, alongside teaching assistance.",
        tutor:
          "Taught maths and physics to secondary-school students, including advanced problem solving and university-entrance preparation.",
        netsfera:
          "Co-founded a student studio building web and software projects for local businesses.",
      },
    },
    education: {
      heading: "Education",
      notes: {
        cfis: "Dual degree in Mathematics and Data Science & Engineering through CFIS, UPC's selective interdisciplinary excellence programme.",
        bac: "Scientific baccalaureate. Distinction from the Generalitat in the university-access exam and top final GPA.",
        ushs: "Completed a U.S. high-school dual diploma remotely alongside the Spanish baccalaureate.",
      },
      statLabel: {
        gpa: "weighted average",
        ects: "credits completed",
        scholarship: "tuition scholarship",
        grade: "final grade",
      },
      distinctions: "Distinctions · Matrícula d'Honor",
      selected: "Selected results",
    },
    awards: {
      heading: "Awards & activities",
      items: {
        udl: {
          title: "1st prize · UdL Research Awards",
          desc: "XX edition, a prize-winning project on the societal impact of recommender systems.",
        },
        pedrera: {
          title: "Bojos per la Bioenginyeria",
          desc: "Selected by Fundació La Pedrera for a year-long bioengineering research programme (2022-2023).",
        },
        cangur: {
          title: "Mathematical distinctions",
          desc: "Multiple mentions in Catalonia-level problem-solving competitions, including Cangur.",
        },
        debate: {
          title: "Debate league · team captain",
          desc: "Xarxa Vives university debate league, regional and national competition (UdL).",
        },
        volunteer: {
          title: "Volunteer · social education",
          desc: "Two years mentoring socially at-risk children at a Lleida education centre.",
        },
      },
    },
    skills: {
      heading: "Skills & interests",
      math: "Mathematical areas",
      interests: "Research interests",
      tools: "Programming & data",
      languages: "Languages",
      level: { native: "native", professional: "professional", basic: "basic" },
    },
    contact: {
      heading: "Get in touch",
      body: "Open to research collaborations, internships, and problems where mathematics meets real systems.",
      cta: "Email me",
    },
    footer: { built: "Built in Barcelona" },
  },

  ca: {
    meta: {
      title: "Matías Mora Molina, Matemàtiques i Ciència de Dades",
      description:
        "Matemàtic i científic de dades a CFIS-UPC Barcelona, treballant a la frontera entre la probabilitat, l'optimització i els sistemes reals.",
    },
    nav: {
      work: "Projectes",
      experience: "Experiència",
      education: "Formació",
      awards: "Premis",
      contact: "Contacte",
      notes: "Apunts",
      blog: "Blog",
    },
    hero: {
      standfirst: "Barcelona · CFIS, UPC",
      tagline:
        "Matemàtic i científic de dades treballant a la frontera entre la probabilitat, l'optimització i els sistemes reals.",
      available: "AI Engineer intern a Prosper",
      email: "Correu",
      github: "GitHub",
    },
    intro: {
      heading: "Un matemàtic que construeix.",
      body: "Estudio Matemàtiques i Ciència de Dades a CFIS, el programa interdisciplinari selectiu de la UPC, amb formació en probabilitat, anàlisi, equacions diferencials, geometria i aprenentatge automàtic. M'agraden els problemes on les matemàtiques cuidades es troben amb sistemes que realment funcionen, des d'estructurar dades reals desordenades fins a millorar programari de producció per a agents de veu en salut. El que més m'atreu és la recerca amb base matemàtica: EDPs, probabilitat, geometria, combinatòria i la teoria darrere de l'aprenentatge automàtic.",
    },
    work: { heading: "Projectes seleccionats" },
    projects: {
      damm: "Optimitzador conjunt de ruta i càrrega per a un problema real de distribució de begudes, combinant routing amb OR-Tools i un visualitzador 3D de bin-packing.",
      binefar:
        "Predicció de Montecarlo de si el CD Binéfar aconsegueix l'ascens: Dixon-Coles amb pesos temporals sobre dades de partits, validat walk-forward.",
      liver:
        "Pipeline complet de competició d'ML, preprocessat, selecció de variables, desequilibri de classes i ensembles. Un classificador soft-voting va assolir el 2n lloc.",
      ipc: "Predicció univariant i multivariant de l'IPC espanyol amb ARIMA, ETS i regressió amb variables exògenes.",
      drug: "Reducció de dimensionalitat, clustering i classificació sobre dades psicològiques i demogràfiques, prioritzant la interpretabilitat.",
      packing:
        "Enfocaments exhaustiu, voraç i metaheurístic propi per al problema d'empaquetament 2D (strip packing).",
      tdr: "Recerca de batxillerat sobre l'impacte social dels sistemes de recomanació, premiada per la Universitat de Lleida.",
    },
    experience: {
      heading: "Experiència",
      roles: {
        prosper: "AI Engineer Intern",
        laborPt: "Analista i Científic de Dades · mitja jornada",
        laborFt: "Enginyer i Científic de Dades · pràctiques",
        ta: "Professor de suport i becari d'IA educativa",
        tutor: "Professor de mates i física",
        netsfera: "Cofundador i desenvolupador",
      },
      desc: {
        prosper:
          "Desenvolupament de programari de producció per a agents de veu d'IA en fluxos administratius de salut, backend i aplicació, amb èmfasi en la fiabilitat i el desplegament segur.",
        laborPt:
          "Models analítics i fluxos de dades per a suport a la decisió (lead scoring, estratègia de producte, cohorts), i un sistema de revisió assistida per IA de declaracions de renda.",
        laborFt:
          "Disseny de models de dades relacionals per a conjunts fiscals heterogenis de diversos anys i construcció de pipelines ETL amb OCR i LLM per a documents no estructurats.",
        ta: "Seleccionat per una beca de la UPC per dissenyar i avaluar recursos d'aprenentatge assistits per IA per a un curs de Càlcul II del grau de Matemàtiques, amb tasques de docència.",
        tutor:
          "Vaig ensenyar matemàtiques i física a alumnes de secundària, incloent-hi resolució de problemes avançada i preparació per a l'accés a la universitat.",
        netsfera:
          "Vaig cofundar un estudi d'estudiants que feia projectes web i de programari per a negocis locals.",
      },
    },
    education: {
      heading: "Formació",
      notes: {
        cfis: "Doble grau en Matemàtiques i Ciència i Enginyeria de Dades a través de CFIS, el programa d'excel·lència interdisciplinari selectiu de la UPC.",
        bac: "Batxillerat científic. Distinció de la Generalitat a les PAU i nota final màxima.",
        ushs: "Doble diploma de secundària dels EUA cursat a distància alhora que el batxillerat.",
      },
      statLabel: {
        gpa: "mitjana ponderada",
        ects: "crèdits superats",
        scholarship: "beca de matrícula",
        grade: "nota final",
      },
      distinctions: "Distincions · Matrícula d'Honor",
      selected: "Resultats destacats",
    },
    awards: {
      heading: "Premis i activitats",
      items: {
        udl: {
          title: "1r premi · Premis de Recerca UdL",
          desc: "XX edició, projecte premiat sobre l'impacte social dels sistemes de recomanació.",
        },
        pedrera: {
          title: "Bojos per la Bioenginyeria",
          desc: "Seleccionat per la Fundació La Pedrera per a un programa anual de recerca en bioenginyeria (2022-2023).",
        },
        cangur: {
          title: "Distincions matemàtiques",
          desc: "Diverses mencions en competicions de resolució de problemes a nivell de Catalunya, com el Cangur.",
        },
        debate: {
          title: "Lliga de debat · capità d'equip",
          desc: "Lliga de debat universitari Xarxa Vives, competició regional i estatal (UdL).",
        },
        volunteer: {
          title: "Voluntari · educació social",
          desc: "Dos anys acompanyant infants en risc social en un centre educatiu de Lleida.",
        },
      },
    },
    skills: {
      heading: "Coneixements i interessos",
      math: "Àrees matemàtiques",
      interests: "Interessos de recerca",
      tools: "Programació i dades",
      languages: "Idiomes",
      level: { native: "nadiu", professional: "professional", basic: "bàsic" },
    },
    contact: {
      heading: "Parlem",
      body: "Obert a col·laboracions de recerca, pràctiques i problemes on les matemàtiques es troben amb sistemes reals.",
      cta: "Escriu-me",
    },
    footer: { built: "Fet a Barcelona" },
  },

  es: {
    meta: {
      title: "Matías Mora Molina, Matemáticas y Ciencia de Datos",
      description:
        "Matemático y científico de datos en CFIS-UPC Barcelona, trabajando en la frontera entre la probabilidad, la optimización y los sistemas reales.",
    },
    nav: {
      work: "Proyectos",
      experience: "Experiencia",
      education: "Formación",
      awards: "Premios",
      contact: "Contacto",
      notes: "Apuntes",
      blog: "Blog",
    },
    hero: {
      standfirst: "Barcelona · CFIS, UPC",
      tagline:
        "Matemático y científico de datos trabajando en la frontera entre la probabilidad, la optimización y los sistemas reales.",
      available: "AI Engineer intern en Prosper",
      email: "Correo",
      github: "GitHub",
    },
    intro: {
      heading: "Un matemático que construye.",
      body: "Estudio Matemáticas y Ciencia de Datos en CFIS, el programa interdisciplinario selectivo de la UPC, con formación en probabilidad, análisis, ecuaciones diferenciales, geometría y aprendizaje automático. Me gustan los problemas donde las matemáticas cuidadas se encuentran con sistemas que de verdad funcionan, desde estructurar datos reales desordenados hasta mejorar software de producción para agentes de voz en salud. Lo que más me atrae es la investigación con base matemática: EDPs, probabilidad, geometría, combinatoria y la teoría detrás del aprendizaje automático.",
    },
    work: { heading: "Proyectos seleccionados" },
    projects: {
      damm: "Optimizador conjunto de ruta y carga para un problema real de distribución de bebidas, combinando routing con OR-Tools y un visualizador 3D de bin-packing.",
      binefar:
        "Predicción de Montecarlo de si el CD Binéfar logra el ascenso: Dixon-Coles con pesos temporales sobre datos de partidos, validado walk-forward.",
      liver:
        "Pipeline completo de competición de ML, preprocesado, selección de variables, desbalance de clases y ensembles. Un clasificador soft-voting alcanzó el 2º puesto.",
      ipc: "Predicción univariante y multivariante del IPC español con ARIMA, ETS y regresión con variables exógenas.",
      drug: "Reducción de dimensionalidad, clustering y clasificación sobre datos psicológicos y demográficos, priorizando la interpretabilidad.",
      packing:
        "Enfoques exhaustivo, voraz y metaheurístico propio para el problema de empaquetado 2D (strip packing).",
      tdr: "Investigación de bachillerato sobre el impacto social de los sistemas de recomendación, premiada por la Universitat de Lleida.",
    },
    experience: {
      heading: "Experiencia",
      roles: {
        prosper: "AI Engineer Intern",
        laborPt: "Analista y Científico de Datos · media jornada",
        laborFt: "Ingeniero y Científico de Datos · prácticas",
        ta: "Profesor de apoyo y becario de IA educativa",
        tutor: "Profesor de mates y física",
        netsfera: "Cofundador y desarrollador",
      },
      desc: {
        prosper:
          "Desarrollo de software de producción para agentes de voz de IA en flujos administrativos de salud, backend y aplicación, con énfasis en la fiabilidad y el despliegue seguro.",
        laborPt:
          "Modelos analíticos y flujos de datos para soporte a la decisión (lead scoring, estrategia de producto, cohortes), y un sistema de revisión asistida por IA de declaraciones de la renta.",
        laborFt:
          "Diseño de modelos de datos relacionales para conjuntos fiscales heterogéneos de varios años y construcción de pipelines ETL con OCR y LLM para documentos no estructurados.",
        ta: "Seleccionado para una beca de la UPC para diseñar y evaluar recursos de aprendizaje asistidos por IA para un curso de Cálculo II del grado de Matemáticas, con tareas de docencia.",
        tutor:
          "Enseñé matemáticas y física a alumnos de secundaria, incluyendo resolución de problemas avanzada y preparación para el acceso a la universidad.",
        netsfera:
          "Cofundé un estudio de estudiantes que hacía proyectos web y de software para negocios locales.",
      },
    },
    education: {
      heading: "Formación",
      notes: {
        cfis: "Doble grado en Matemáticas y Ciencia e Ingeniería de Datos a través de CFIS, el programa de excelencia interdisciplinario selectivo de la UPC.",
        bac: "Bachillerato científico. Distinción de la Generalitat en las PAU y nota final máxima.",
        ushs: "Doble diploma de secundaria de EE. UU. cursado a distancia junto al bachillerato.",
      },
      statLabel: {
        gpa: "media ponderada",
        ects: "créditos superados",
        scholarship: "beca de matrícula",
        grade: "nota final",
      },
      distinctions: "Distinciones · Matrícula de Honor",
      selected: "Resultados destacados",
    },
    awards: {
      heading: "Premios y actividades",
      items: {
        udl: {
          title: "1er premio · Premios de Investigación UdL",
          desc: "XX edición, proyecto premiado sobre el impacto social de los sistemas de recomendación.",
        },
        pedrera: {
          title: "Bojos per la Bioenginyeria",
          desc: "Seleccionado por la Fundació La Pedrera para un programa anual de investigación en bioingeniería (2022-2023).",
        },
        cangur: {
          title: "Distinciones matemáticas",
          desc: "Varias menciones en competiciones de resolución de problemas a nivel de Cataluña, como el Cangur.",
        },
        debate: {
          title: "Liga de debate · capitán de equipo",
          desc: "Liga de debate universitario Xarxa Vives, competición regional y estatal (UdL).",
        },
        volunteer: {
          title: "Voluntario · educación social",
          desc: "Dos años acompañando a niños en riesgo social en un centro educativo de Lleida.",
        },
      },
    },
    skills: {
      heading: "Conocimientos e intereses",
      math: "Áreas matemáticas",
      interests: "Intereses de investigación",
      tools: "Programación y datos",
      languages: "Idiomas",
      level: { native: "nativo", professional: "profesional", basic: "básico" },
    },
    contact: {
      heading: "Hablemos",
      body: "Abierto a colaboraciones de investigación, prácticas y problemas donde las matemáticas se encuentran con sistemas reales.",
      cta: "Escríbeme",
    },
    footer: { built: "Hecho en Barcelona" },
  },
} as const;

type I18nCtx = { locale: Locale; setLocale: (l: Locale) => void; t: Content };
const Ctx = createContext<I18nCtx | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY) as Locale | null;
    if (stored && LOCALES.includes(stored)) {
      setLocaleState(stored);
      document.documentElement.lang = stored;
    }
  }, []);

  const setLocale = useCallback((l: Locale) => {
    setLocaleState(l);
    localStorage.setItem(STORAGE_KEY, l);
    document.documentElement.lang = l;
  }, []);

  return (
    <Ctx.Provider value={{ locale, setLocale, t: content[locale] }}>
      {children}
    </Ctx.Provider>
  );
}

export function useI18n(): I18nCtx {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useI18n must be used within LocaleProvider");
  return ctx;
}
