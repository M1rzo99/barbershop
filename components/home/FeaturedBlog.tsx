import Link from "next/link";
import AnimatedSection from "@/components/ui/AnimatedSection";

interface BlogSnippet {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readMin: number;
}

const FEATURED_POSTS: BlogSnippet[] = [
  {
    slug: "how-to-maintain-your-fade",
    title: "How to Maintain Your Fade Between Visits",
    excerpt:
      "A clean fade looks best the day you leave the chair — but a few simple habits can keep it sharp for weeks without stepping foot in the shop.",
    category: "Grooming Tips",
    date: "May 20, 2026",
    readMin: 4,
  },
  {
    slug: "straight-razor-shave-guide",
    title: "The Straight-Razor Shave: What to Expect",
    excerpt:
      "Never had a hot-towel straight-razor shave? Here's what happens in the chair, why it's closer than any cartridge razor, and how to prepare your skin.",
    category: "Services",
    date: "May 12, 2026",
    readMin: 5,
  },
  {
    slug: "beard-care-essentials",
    title: "5 Beard-Care Essentials Every Man Should Own",
    excerpt:
      "From boar-bristle brushes to premium beard balms — these five products will take your beard from wild to refined in under five minutes a morning.",
    category: "Products",
    date: "May 3, 2026",
    readMin: 3,
  },
];

function PostCard({ post, index }: { post: BlogSnippet; index: number }) {
  return (
    <AnimatedSection delay={index * 0.15}>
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

        <h3 className="mt-3 font-display text-xl font-bold leading-snug text-foreground transition-colors group-hover:text-brand-gold">
          {post.title}
        </h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted line-clamp-3">
          {post.excerpt}
        </p>

        <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
          <time className="text-[10px] text-muted">{post.date}</time>
          <span className="text-xs font-semibold text-brand-gold opacity-0 transition-opacity group-hover:opacity-100">
            Read More →
          </span>
        </div>
      </Link>
    </AnimatedSection>
  );
}

export default function FeaturedBlog() {
  return (
    <section className="bg-surface py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header */}
        <AnimatedSection className="mb-14 flex flex-col items-start gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-brand-gold">
              From the Shop
            </p>
            <h2 className="font-display text-4xl font-bold text-foreground">
              Latest Posts
            </h2>
          </div>
          <Link
            href="/blog"
            className="shrink-0 border border-brand-gold px-6 py-2.5 text-xs font-semibold uppercase tracking-widest text-brand-gold transition-all duration-200 hover:bg-brand-gold hover:text-background"
          >
            View All Posts
          </Link>
        </AnimatedSection>

        {/* Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURED_POSTS.map((post, i) => (
            <PostCard key={post.slug} post={post} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
