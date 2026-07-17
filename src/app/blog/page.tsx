"use client";

import Link from "next/link";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { useI18n } from "@/lib/i18n";
import { posts } from "@/lib/blog";

const page = {
  en: {
    heading: "Blog",
    blurb:
      "Short reviews of mathematics papers I find interesting, each checked for correctness before it goes up.",
    read: "Read",
  },
  ca: {
    heading: "Blog",
    blurb:
      "Ressenyes curtes de papers de matemàtiques que trobo interessants, cadascuna revisada abans de publicar-se.",
    read: "Llegir",
  },
  es: {
    heading: "Blog",
    blurb:
      "Reseñas cortas de papers de matemáticas que me parecen interesantes, cada una revisada antes de publicarse.",
    read: "Leer",
  },
};

export default function Blog() {
  const { locale } = useI18n();
  const p = page[locale];

  return (
    <>
      <Nav />
      <main className="mx-auto max-w-[1400px] px-6 sm:px-10 pt-32 pb-24 min-h-[100dvh]">
        <h1 className="display text-5xl sm:text-6xl text-fg">{p.heading}</h1>
        <p className="mt-6 max-w-[60ch] text-lg text-fg-dim leading-relaxed">
          {p.blurb}
        </p>

        <ul className="mt-16 border-t border-line">
          {posts.map((post) => (
            <li key={post.slug} className="border-b border-line">
              <Link
                href={`/blog/${post.slug}`}
                className="group grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 py-8 items-baseline"
              >
                <div className="md:col-span-3 font-mono text-[12px] text-mute">
                  <div className="text-fg-dim">{post.area}</div>
                  <div className="mt-1">{post.date}</div>
                </div>
                <div className="md:col-span-9">
                  <h2 className="display text-2xl sm:text-3xl text-fg leading-tight group-hover:text-accent transition-colors">
                    {post.title}
                  </h2>
                  <p className="mt-3 text-fg-dim leading-relaxed max-w-[70ch]">
                    {post.blurb}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </main>
      <Footer />
    </>
  );
}
