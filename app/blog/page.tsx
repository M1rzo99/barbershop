import Link from "next/link";
import { connectDB } from "@/lib/db";
import Post from "@/models/Post";
import type { IPost } from "@/models/Post";
import AnimatedSection from "@/components/ui/AnimatedSection";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Grooming tips, service guides, and barbershop news from Fade & Blade.",
};

export const revalidate = 60;

async function getPosts(): Promise<Omit<IPost, "content">[]> {
  try {
    await connectDB();
    return await Post.find()
      .sort({ publishedAt: -1 })
      .select("-content")
      .lean() as Omit<IPost, "content">[];
  } catch {
    return [];
  }
}

function PostCard({ post, index }: { post: Omit<IPost, "content">; index: number }) {
  const date = new Date(post.publishedAt).toLocaleDateString("en-US", {
    month: "long", day: "numeric", year: "numeric",
  });

  return (
    <AnimatedSection delay={index * 0.1}>
      <Link
        href={`/blog/${post.slug}`}
        className="group flex flex-col border border-border bg-surface p-6 transition-all duration-300 hover:border-brand-gold/50 hover:shadow-[0_4px_32px_rgba(201,168,76,0.06)]"
      >
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-semibold uppercase tracking-widest text-brand-gold">
            {post.category}
          </span>
          <span className="text-[10px] text-muted">{post.readMin} min read</span>
        </div>

        <h2 className="mt-3 font-display text-xl font-bold leading-snug text-foreground transition-colors group-hover:text-brand-gold">
          {post.title}
        </h2>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted line-clamp-3">
          {post.excerpt}
        </p>

        <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
          <time className="text-[10px] text-muted">{date}</time>
          <span className="text-xs font-semibold text-brand-gold opacity-0 transition-opacity group-hover:opacity-100">
            Read More →
          </span>
        </div>
      </Link>
    </AnimatedSection>
  );
}

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <AnimatedSection className="mb-14">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-brand-gold">
          From the Shop
        </p>
        <h1 className="font-display text-4xl font-bold">The Blog</h1>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
          Grooming tips, service deep-dives, and stories from behind the chair.
        </p>
      </AnimatedSection>

      {posts.length === 0 ? (
        <p className="text-muted">No posts yet. Check back soon.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, i) => (
            <PostCard key={String(post._id)} post={post} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
