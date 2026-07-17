"use client";

import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { useI18n } from "@/lib/i18n";

const page = {
  en: {
    heading: "Course notes",
    blurb: "Notes from my courses.",
    contents: "Contents",
    view: "View PDF",
    download: "Download",
  },
  ca: {
    heading: "Apunts",
    blurb: "Apunts de les meves assignatures.",
    contents: "Contingut",
    view: "Veure PDF",
    download: "Descarregar",
  },
  es: {
    heading: "Apuntes",
    blurb: "Apuntes de mis asignaturas.",
    contents: "Contenido",
    view: "Ver PDF",
    download: "Descargar",
  },
};

type Course = {
  id: string;
  title: string;
  subtitle: string;
  meta: string;
  pdf: string;
  topics: string[];
};

const courses: Course[] = [
  {
    id: "fvc",
    title: "Funcions de Variable Complexa",
    subtitle: "Anàlisi complexa · CFIS-UPC",
    meta: "72 pàgines · català · PDF",
    pdf: "/notes/fvc-apunts.pdf",
    topics: [
      "Funcions de variable complexa",
      "Derivació. Funcions holomorfes",
      "Integració. Teorema de Cauchy",
      "La fórmula de Cauchy i aplicacions",
      "Funcions meromorfes. Teorema dels residus",
      "Transformacions conformes. Teorema de Riemann",
    ],
  },
  {
    id: "edp",
    title: "Equacions en Derivades Parcials",
    subtitle: "EDPs clàssiques · CFIS-UPC",
    meta: "54 pàgines · català · PDF",
    pdf: "/notes/edp-apunts.pdf",
    topics: [
      "L'equació del transport",
      "L'equació d'ones",
      "L'equació de difusió",
      "Les equacions de Laplace i de Poisson",
    ],
  },
  {
    id: "gd",
    title: "Geometria Diferencial",
    subtitle: "Corbes i superfícies · CFIS-UPC",
    meta: "55 pàgines · català · PDF",
    pdf: "/notes/gd-apunts.pdf",
    topics: [
      "Preliminars: subvarietats i espais tangents",
      "Corbes",
      "Superfícies",
      "Curvatura de superfícies",
      "Geodèsiques",
      "El teorema de Gauss-Bonnet i el pla hiperbòlic",
    ],
  },
  {
    id: "cn",
    title: "Càlcul Numèric",
    subtitle: "Anàlisi numèrica · CFIS-UPC",
    meta: "62 pàgines · català · PDF",
    pdf: "/notes/cn-apunts.pdf",
    topics: [
      "Zeros de funcions",
      "Sistemes d'equacions no lineals",
      "Aproximació de funcions",
      "Derivació i integració numèriques",
      "Equacions diferencials ordinàries",
      "Equacions en derivades parcials: diferències finites",
    ],
  },
];

export default function Notes() {
  const { locale } = useI18n();
  const p = page[locale];

  return (
    <>
      <Nav />
      <main className="mx-auto max-w-[1400px] px-6 sm:px-10 pt-32 pb-24 min-h-[100dvh]">
        <h1 className="display text-5xl sm:text-6xl text-fg">{p.heading}</h1>
        <p className="mt-6 max-w-[62ch] text-lg text-fg-dim leading-relaxed">
          {p.blurb}
        </p>

        <div className="mt-16 space-y-16">
          {courses.map((c) => (
            <article
              key={c.id}
              className="border-t border-line pt-8 grid grid-cols-1 lg:grid-cols-12 gap-8"
            >
              <div className="lg:col-span-5">
                <h2 className="display text-3xl text-fg leading-tight">
                  {c.title}
                </h2>
                <p className="mt-2 font-mono text-[12px] uppercase tracking-[0.1em] text-mute">
                  {c.subtitle}
                </p>
                <p className="mt-1 font-mono text-[12px] text-mute">{c.meta}</p>

                <div className="mt-6 flex flex-wrap gap-3 font-mono text-[13px]">
                  <a
                    href={c.pdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-accent text-bg px-4 py-2 transition-transform active:scale-[0.98]"
                  >
                    {p.view} ↗
                  </a>
                  <a
                    href={c.pdf}
                    download
                    className="inline-flex items-center gap-2 border border-line px-4 py-2 text-fg-dim hover:text-fg hover:border-fg-dim transition-colors"
                  >
                    {p.download} ↓
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6 lg:col-start-7">
                <h3 className="font-mono text-[12px] uppercase tracking-[0.14em] text-mute mb-4">
                  {p.contents}
                </h3>
                <ol className="divide-y divide-line border-t border-line">
                  {c.topics.map((tp, i) => (
                    <li
                      key={tp}
                      className="flex items-baseline gap-4 py-3 text-fg-dim"
                    >
                      <span className="font-mono text-[12px] text-mute">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span>{tp}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </article>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
