import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";
import BookingForm from "@/components/booking/BookingForm";
import AnimatedSection from "@/components/ui/AnimatedSection";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Book an Appointment",
  description:
    "Request a haircut or shave at Fade & Blade. Choose your barber, service, and preferred time.",
};

export default async function BookingPage() {
  const session = await getServerSession(authOptions);

  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      <AnimatedSection className="mb-10 text-center">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-brand-gold">
          Reserve Your Chair
        </p>
        <h1 className="font-display text-4xl font-bold">Book an Appointment</h1>
        <p className="mt-4 text-sm leading-relaxed text-muted">
          Fill in the form below and we&apos;ll confirm your slot within 24 hours.
        </p>
      </AnimatedSection>

      <AnimatedSection delay={0.1}>
        <div className="border border-border bg-surface p-6 sm:p-10">
          <BookingForm userName={session?.user?.name ?? undefined} />
        </div>
      </AnimatedSection>
    </div>
  );
}
