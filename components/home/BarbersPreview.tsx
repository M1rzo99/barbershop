import Link from "next/link";
import { IBarber } from "@/models/Barber";
import AnimatedSection from "@/components/ui/AnimatedSection";

interface Props {
  barbers: IBarber[];
}

function BarberCard({ barber, index }: { barber: IBarber; index: number }) {
  return (
    <AnimatedSection delay={index * 0.15}>
      <div className="group relative flex flex-col overflow-hidden border border-border bg-surface transition-all duration-300 hover:border-brand-gold/50 hover:shadow-[0_4px_32px_rgba(201,168,76,0.08)]">
        {/* Photo placeholder */}
        <div className="relative aspect-[3/4] w-full overflow-hidden bg-surface-raised">
          {barber.photoUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={barber.photoUrl}
              alt={barber.name}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center">
              <svg
                className="h-24 w-24 text-border"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden
              >
                <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
              </svg>
            </div>
          )}
          {/* Gold top accent */}
          <div
            aria-hidden
            className="absolute left-0 top-0 h-0.5 w-0 bg-brand-gold transition-all duration-500 group-hover:w-full"
          />
        </div>

        {/* Info */}
        <div className="flex flex-1 flex-col p-5">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand-gold">
            {barber.title}
          </p>
          <h3 className="mt-1 font-display text-xl font-bold text-foreground">
            {barber.name}
          </h3>
          <p className="mt-2 text-xs text-muted">
            {barber.yearsExperience} yrs experience
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted line-clamp-3">
            {barber.bio}
          </p>

          {/* Specialties */}
          <ul className="mt-4 flex flex-wrap gap-2">
            {barber.specialties.map((s) => (
              <li
                key={s}
                className="border border-brand-gold/30 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-brand-gold/80"
              >
                {s}
              </li>
            ))}
          </ul>

          {/* Book link */}
          <div className="mt-5 pt-4 border-t border-border">
            <Link
              href="/booking"
              className="text-xs font-semibold uppercase tracking-widest text-brand-gold transition-colors hover:text-brand-gold-light"
            >
              Book with {barber.name.split(" ")[0]} →
            </Link>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}

export default function BarbersPreview({ barbers }: Props) {
  return (
    <section className="bg-background py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section header */}
        <AnimatedSection className="mb-14 flex flex-col items-start gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-brand-gold">
              Meet the Team
            </p>
            <h2 className="font-display text-4xl font-bold text-foreground">
              Our Barbers
            </h2>
          </div>
          <Link
            href="/booking"
            className="shrink-0 border border-brand-gold px-6 py-2.5 text-xs font-semibold uppercase tracking-widest text-brand-gold transition-all duration-200 hover:bg-brand-gold hover:text-background"
          >
            Book an Appointment
          </Link>
        </AnimatedSection>

        {/* Cards grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {barbers.map((barber, i) => (
            <BarberCard key={barber._id} barber={barber} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
