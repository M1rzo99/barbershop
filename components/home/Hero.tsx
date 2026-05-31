"use client";

import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";

const containerVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15, delayChildren: 0.1 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] } },
};

const lineVariants: Variants = {
  hidden: { scaleY: 0, originY: "0%" },
  show:   { scaleY: 1, transition: { duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.2 } },
};

export default function Hero() {
  const shouldReduce = useReducedMotion();
  const animate = shouldReduce ? "show" : undefined;

  return (
    <section className="relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden">
      {/* Dark textured background */}
      <div
        aria-hidden
        className="absolute inset-0 bg-[url('/images/hero-bg.jpg')] bg-cover bg-center bg-no-repeat"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background"
      />

      {/* Decorative gold line */}
      <motion.div
        aria-hidden
        className="absolute left-0 top-0 h-full w-0.5 bg-gradient-to-b from-transparent via-brand-gold/60 to-transparent"
        variants={lineVariants}
        initial={shouldReduce ? false : "hidden"}
        animate="show"
      />

      <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6 py-24">
        <motion.div
          variants={containerVariants}
          initial={shouldReduce ? false : "hidden"}
          animate="show"
        >
          <motion.p
            variants={itemVariants}
            animate={animate}
            className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-brand-gold"
          >
            Classic Cuts · Modern Style
          </motion.p>

          <motion.h1
            variants={itemVariants}
            animate={animate}
            className="font-display text-5xl font-bold leading-tight text-foreground sm:text-6xl lg:text-7xl"
          >
            The&nbsp;Art of the&nbsp;
            <span className="text-brand-gold">Perfect&nbsp;Cut</span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            animate={animate}
            className="mt-6 max-w-xl text-lg leading-relaxed text-muted"
          >
            Step into Fade &amp; Blade — where tradition meets precision. Expert
            barbers, hand-crafted cuts, and a chair that&apos;s always ready for you.
          </motion.p>

          <motion.div
            variants={itemVariants}
            animate={animate}
            className="mt-10 flex flex-wrap gap-4"
          >
            <Link
              href="/booking"
              className="inline-flex items-center gap-2 bg-brand-gold px-8 py-3 text-sm font-semibold uppercase tracking-widest text-background transition-all duration-200 hover:bg-brand-gold-light hover:shadow-[0_0_24px_rgba(201,168,76,0.4)]"
            >
              Book Your Chair
            </Link>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 border border-foreground/20 px-8 py-3 text-sm font-semibold uppercase tracking-widest text-foreground/80 transition-all duration-200 hover:border-brand-gold hover:text-brand-gold"
            >
              Read the Blog
            </Link>
          </motion.div>

          {/* Stat row */}
          <motion.div
            variants={itemVariants}
            animate={animate}
            className="mt-16 flex flex-wrap gap-10"
          >
            {[
              { value: "3",    label: "Master Barbers"    },
              { value: "10+",  label: "Years in Business" },
              { value: "5★",   label: "Client Rating"     },
            ].map(({ value, label }) => (
              <div key={label}>
                <p className="font-display text-3xl font-bold text-brand-gold">{value}</p>
                <p className="mt-1 text-xs uppercase tracking-widest text-muted">{label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
