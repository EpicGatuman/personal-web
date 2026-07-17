import Link from "next/link";
import { notFound } from "next/navigation";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { posts, getPost } from "@/lib/blog";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <>
      <Nav />
      <main className="mx-auto max-w-[760px] px-6 sm:px-10 pt-32 pb-24 min-h-[100dvh]">
        <Link
          href="/blog"
          className="font-mono text-[12px] text-mute hover:text-fg-dim link-underline"
        >
          ← blog
        </Link>

        <p className="mt-8 font-mono text-[12px] uppercase tracking-[0.12em] text-mute">
          {post.area} · {post.date}
        </p>
        <h1 className="mt-3 display text-4xl sm:text-5xl text-fg leading-[1.05]">
          {post.title}
        </h1>

        <div className="mt-6 border-l-0 border-t border-line pt-4 text-fg-dim">
          <p className="text-sm">
            On <span className="italic serif-italic">{post.paper.title}</span>
          </p>
          <p className="mt-1 font-mono text-[12px] text-mute">
            {post.paper.authors} · {post.paper.year}
            {post.paper.venue ? ` · ${post.paper.venue}` : ""}
          </p>
        </div>

        <article className="mt-10 space-y-8">
          {post.body.map((section, i) => (
            <section key={i} className="space-y-4">
              {section.h && (
                <h2 className="display text-2xl text-fg pt-2">{section.h}</h2>
              )}
              {section.p.map((para, j) => (
                <p
                  key={j}
                  className="text-[17px] leading-[1.75] text-fg-dim"
                >
                  {para}
                </p>
              ))}
            </section>
          ))}
        </article>
      </main>
      <Footer />
    </>
  );
}
