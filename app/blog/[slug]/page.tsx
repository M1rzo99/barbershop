import { notFound } from "next/navigation";
import Link from "next/link";
import { connectDB } from "@/lib/db";
import Post from "@/models/Post";
import type { Metadata } from "next";

export const revalidate = 60;

async function getPost(slug: string) {
  try {
    await connectDB();
    return await Post.findOne({ slug }).lean();
  } catch {
    return null;
  }
}

export async function generateMetadata(
  { params }: { params: { slug: string } }
): Promise<Metadata> {
  const post = await getPost(params.slug);
  if (!post) return { title: "Post Not Found" };
  return {
    title:       post.title,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: { slug: string };
}) {
  const post = await getPost(params.slug);
  if (!post) notFound();

  const date = new Date(post.publishedAt).toLocaleDateString("en-US", {
    month: "long", day: "numeric", year: "numeric",
  });

  return (
    <article className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      {/* Back link */}
      <Link
        href="/blog"
        className="mb-8 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-muted hover:text-brand-gold transition-colors"
      >
        ← All Posts
      </Link>

      {/* Header */}
      <header className="mb-10 border-b border-border pb-8">
        <div className="flex items-center gap-4 mb-4">
          <span className="text-[10px] font-semibold uppercase tracking-widest text-brand-gold">
            {post.category}
          </span>
          <span className="text-[10px] text-muted">{post.readMin} min read</span>
        </div>
        <h1 className="font-display text-4xl font-bold leading-tight">
          {post.title}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted">{post.excerpt}</p>
        <div className="mt-6 flex items-center gap-3 text-xs text-muted">
          <span>By <strong className="text-foreground">{post.author}</strong></span>
          <span>·</span>
          <time>{date}</time>
        </div>
      </header>

      {/* Body — HTML from DB */}
      <div
        className="prose-barbershop"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />

      {/* Footer CTA */}
      <div className="mt-16 border-t border-border pt-10 text-center">
        <p className="text-sm text-muted">Ready for a fresh cut?</p>
        <Link
          href="/booking"
          className="mt-4 inline-block border border-brand-gold px-8 py-3 text-sm font-semibold uppercase tracking-widest text-brand-gold hover:bg-brand-gold hover:text-background transition-all"
        >
          Book Now
        </Link>
      </div>
    </article>
  );
}
