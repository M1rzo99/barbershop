import Link from "next/link";

const QUICK_LINKS = [
  { href: "/",        label: "Home"    },
  { href: "/booking", label: "Booking" },
  { href: "/blog",    label: "Blog"    },
  { href: "/contact", label: "Contact" },
];

const HOURS = [
  { day: "Mon – Fri", hours: "9:00 AM – 7:00 PM" },
  { day: "Saturday",  hours: "9:00 AM – 6:00 PM" },
  { day: "Sunday",    hours: "10:00 AM – 4:00 PM" },
];

export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {/* Brand */}
          <div>
            <p className="font-display text-2xl font-bold tracking-widest text-foreground">
              FADE <span className="text-brand-gold">&</span> BLADE
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
              Classic cuts, modern style. Walk in looking good, walk out looking
              sharp.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-brand-gold">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {QUICK_LINKS.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-muted transition-colors hover:text-brand-gold"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours & contact */}
          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-brand-gold">
              Hours
            </h3>
            <ul className="space-y-2">
              {HOURS.map(({ day, hours }) => (
                <li key={day} className="flex justify-between gap-4 text-sm text-muted">
                  <span>{day}</span>
                  <span className="text-foreground">{hours}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-muted">
              📍 123 Barber St, Your City
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="divider-gold mt-10 pt-6 flex flex-col items-center justify-between gap-2 sm:flex-row">
          <p className="text-xs text-muted">
            © {new Date().getFullYear()} Fade &amp; Blade. All rights reserved.
          </p>
          <p className="text-xs text-muted">
            Built with{" "}
            <span className="text-brand-gold">♥</span>{" "}
            using Next.js
          </p>
        </div>
      </div>
    </footer>
  );
}
