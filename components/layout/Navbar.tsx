"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { signIn, signOut, useSession } from "next-auth/react";

const NAV_LINKS = [
  { href: "/",        label: "Home"    },
  { href: "/blog",    label: "Blog"    },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname            = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { data: session }   = useSession();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || menuOpen
          ? "bg-background/95 backdrop-blur-md border-b border-border"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Logo */}
        <Link
          href="/"
          className="font-display text-xl font-bold tracking-widest text-foreground hover:text-brand-gold transition-colors"
        >
          FADE <span className="text-brand-gold">&</span> BLADE
        </Link>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className={`text-sm tracking-wide transition-colors hover:text-brand-gold ${
                  pathname === href ? "text-brand-gold" : "text-muted"
                }`}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop right: Book + auth */}
        <div className="hidden md:flex items-center gap-4">
          <Link
            href="/booking"
            className="inline-flex items-center rounded-none border border-brand-gold px-5 py-2 text-sm font-semibold tracking-widest text-brand-gold transition-all duration-200 hover:bg-brand-gold hover:text-background"
          >
            BOOK NOW
          </Link>

          {session ? (
            <div className="flex items-center gap-3">
              <Link href="/profile" className="flex items-center gap-2 group">
                {session.user?.image ? (
                  <Image
                    src={session.user.image}
                    alt={session.user.name ?? "Profile"}
                    width={32}
                    height={32}
                    className="rounded-full border border-border group-hover:border-brand-gold transition-colors"
                  />
                ) : (
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-gold/20 text-xs font-semibold text-brand-gold">
                    {(session.user?.name ?? "U")[0].toUpperCase()}
                  </span>
                )}
              </Link>
              <button
                onClick={() => signOut()}
                className="text-xs text-muted hover:text-foreground transition-colors tracking-wide"
              >
                Sign out
              </button>
            </div>
          ) : (
            <button
              onClick={() => signIn("google")}
              className="text-sm tracking-wide text-muted hover:text-brand-gold transition-colors"
            >
              Sign in
            </button>
          )}
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          <span className={`block h-0.5 w-6 bg-foreground transition-all duration-300 ${menuOpen ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`block h-0.5 w-6 bg-foreground transition-opacity duration-300 ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block h-0.5 w-6 bg-foreground transition-all duration-300 ${menuOpen ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
      </nav>

      {/* Mobile dropdown */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden md:hidden border-b border-border bg-background/95 backdrop-blur-md"
          >
            <ul className="flex flex-col px-6 pb-6 pt-2 gap-5">
              {NAV_LINKS.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className={`block text-base tracking-wide transition-colors hover:text-brand-gold ${
                      pathname === href ? "text-brand-gold" : "text-foreground"
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/booking"
                  className="inline-flex w-full items-center justify-center border border-brand-gold px-5 py-2.5 text-sm font-semibold tracking-widest text-brand-gold hover:bg-brand-gold hover:text-background transition-all duration-200"
                >
                  BOOK NOW
                </Link>
              </li>
              <li>
                {session ? (
                  <div className="flex items-center justify-between">
                    <Link href="/profile" className="text-sm text-muted hover:text-brand-gold transition-colors">
                      {session.user?.name ?? "Profile"}
                    </Link>
                    <button
                      onClick={() => signOut()}
                      className="text-xs text-muted hover:text-foreground transition-colors"
                    >
                      Sign out
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => signIn("google")}
                    className="w-full text-left text-sm tracking-wide text-muted hover:text-brand-gold transition-colors"
                  >
                    Sign in with Google
                  </button>
                )}
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
