import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center px-4 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-gold">404</p>
      <h1 className="mt-4 font-display text-5xl font-bold">Page Not Found</h1>
      <p className="mt-4 max-w-sm text-sm text-muted">
        This page doesn&apos;t exist or was moved. Head back to the homepage.
      </p>
      <Link
        href="/"
        className="mt-8 border border-brand-gold px-8 py-3 text-sm font-semibold uppercase tracking-widest text-brand-gold hover:bg-brand-gold hover:text-background transition-all"
      >
        Back to Home
      </Link>
    </div>
  );
}
