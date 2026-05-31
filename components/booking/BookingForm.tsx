"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const schema = z.object({
  name:          z.string().min(2, "Name must be at least 2 characters"),
  phone:         z.string().min(7, "Enter a valid phone number"),
  barberName:    z.string().min(1, "Please select a barber"),
  service:       z.string().min(1, "Please select a service"),
  preferredDate: z.string().min(1, "Please choose a date"),
  preferredTime: z.string().min(1, "Please choose a time"),
  notes:         z.string().max(400).optional(),
});

type FormData = z.infer<typeof schema>;

const BARBERS = ["Marcus Reed", "Diego Varela", "Elijah Osei"];

const SERVICES = [
  "Classic Haircut",
  "Taper Fade",
  "Skin Fade",
  "Straight Razor Shave",
  "Beard Trim & Shape",
  "Hot Towel Shave",
  "Haircut + Beard",
];

const TIME_SLOTS = [
  "9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM",
  "11:00 AM", "11:30 AM", "12:00 PM", "12:30 PM",
  "1:00 PM",  "1:30 PM",  "2:00 PM",  "2:30 PM",
  "3:00 PM",  "3:30 PM",  "4:00 PM",  "4:30 PM",
  "5:00 PM",  "5:30 PM",  "6:00 PM",  "6:30 PM",
];

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-semibold uppercase tracking-widest text-muted">
        {label}
      </label>
      {children}
      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  );
}

const inputClass =
  "w-full border border-border bg-surface px-4 py-3 text-sm text-foreground placeholder:text-muted/50 focus:border-brand-gold focus:outline-none transition-colors";

export default function BookingForm({ userName }: { userName?: string }) {
  const shouldReduce = useReducedMotion();
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { name: userName ?? "" },
  });

  const onSubmit = async (data: FormData) => {
    setStatus("loading");
    try {
      const res = await fetch("/api/bookings", {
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

  const today = new Date().toISOString().split("T")[0];

  if (status === "success") {
    return (
      <motion.div
        initial={shouldReduce ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-sm border border-green-500/30 bg-green-500/5 px-8 py-12 text-center"
      >
        <p className="font-display text-2xl font-bold text-foreground">Booking Received!</p>
        <p className="mt-3 text-sm text-muted">
          We&apos;ll confirm your appointment via phone shortly. See you in the chair.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-6 border border-brand-gold px-6 py-2 text-xs font-semibold uppercase tracking-widest text-brand-gold hover:bg-brand-gold hover:text-background transition-all"
        >
          Book Another
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Full Name" error={errors.name?.message}>
          <input
            {...register("name")}
            placeholder="John Smith"
            className={inputClass}
          />
        </Field>

        <Field label="Phone Number" error={errors.phone?.message}>
          <input
            {...register("phone")}
            type="tel"
            placeholder="+1 555 000 0000"
            className={inputClass}
          />
        </Field>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Barber" error={errors.barberName?.message}>
          <select {...register("barberName")} className={inputClass}>
            <option value="">Select a barber…</option>
            {BARBERS.map((b) => (
              <option key={b} value={b}>{b}</option>
            ))}
          </select>
        </Field>

        <Field label="Service" error={errors.service?.message}>
          <select {...register("service")} className={inputClass}>
            <option value="">Select a service…</option>
            {SERVICES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </Field>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Preferred Date" error={errors.preferredDate?.message}>
          <input
            {...register("preferredDate")}
            type="date"
            min={today}
            className={inputClass}
          />
        </Field>

        <Field label="Preferred Time" error={errors.preferredTime?.message}>
          <select {...register("preferredTime")} className={inputClass}>
            <option value="">Select a time…</option>
            {TIME_SLOTS.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </Field>
      </div>

      <Field label="Notes (optional)" error={errors.notes?.message}>
        <textarea
          {...register("notes")}
          rows={3}
          placeholder="Anything we should know? (style reference, beard work, etc.)"
          className={`${inputClass} resize-none`}
        />
      </Field>

      {status === "error" && (
        <p className="text-sm text-red-400">
          Something went wrong. Please try again or call us directly.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full border border-brand-gold bg-brand-gold px-8 py-3.5 text-sm font-semibold uppercase tracking-widest text-background transition-all duration-200 hover:bg-brand-gold-light hover:shadow-[0_0_24px_rgba(201,168,76,0.3)] disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {status === "loading" ? "Sending…" : "Request Appointment"}
      </button>

      <p className="text-center text-xs text-muted">
        We&apos;ll confirm via phone within 24 hours. No payment required.
      </p>
    </form>
  );
}
