"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const schema = z.object({
  name:    z.string().min(2, "Name must be at least 2 characters"),
  email:   z.string().email("Enter a valid email address"),
  message: z.string().min(10, "Message must be at least 10 characters").max(2000),
});
type FormData = z.infer<typeof schema>;

const inputClass =
  "w-full border border-border bg-surface px-4 py-3 text-sm text-foreground placeholder:text-muted/50 focus:border-brand-gold focus:outline-none transition-colors";

export default function ContactForm() {
  const shouldReduce = useReducedMotion();
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <motion.div
        initial={shouldReduce ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-sm border border-green-500/30 bg-green-500/5 px-8 py-12 text-center"
      >
        <p className="font-display text-2xl font-bold">Message Sent!</p>
        <p className="mt-2 text-sm text-muted">We&apos;ll get back to you as soon as possible.</p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-5 border border-brand-gold px-5 py-2 text-xs font-semibold uppercase tracking-widest text-brand-gold hover:bg-brand-gold hover:text-background transition-all"
        >
          Send Another
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold uppercase tracking-widest text-muted">Name</label>
          <input {...register("name")} placeholder="John Smith" className={inputClass} />
          {errors.name && <p className="text-xs text-red-400">{errors.name.message}</p>}
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold uppercase tracking-widest text-muted">Email</label>
          <input {...register("email")} type="email" placeholder="john@example.com" className={inputClass} />
          {errors.email && <p className="text-xs text-red-400">{errors.email.message}</p>}
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-semibold uppercase tracking-widest text-muted">Message</label>
        <textarea
          {...register("message")}
          rows={5}
          placeholder="How can we help you?"
          className={`${inputClass} resize-none`}
        />
        {errors.message && <p className="text-xs text-red-400">{errors.message.message}</p>}
      </div>

      {status === "error" && (
        <p className="text-sm text-red-400">Something went wrong. Please try again.</p>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full border border-brand-gold bg-brand-gold px-8 py-3 text-sm font-semibold uppercase tracking-widest text-background hover:bg-brand-gold-light transition-all disabled:opacity-50"
      >
        {status === "loading" ? "Sending…" : "Send Message"}
      </button>
    </form>
  );
}
