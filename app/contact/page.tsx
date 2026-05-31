import AnimatedSection from "@/components/ui/AnimatedSection";
import ContactForm from "@/components/contact/ContactForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Fade & Blade. Find our address, phone number, hours, and send us a message.",
};

const INFO = [
  {
    label: "Address",
    value: "123 Barber Street, Your City, ST 00000",
    icon: (
      <svg className="h-5 w-5 shrink-0 text-brand-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
      </svg>
    ),
  },
  {
    label: "Phone",
    value: "+1 (555) 000-0000",
    href:  "tel:+15550000000",
    icon: (
      <svg className="h-5 w-5 shrink-0 text-brand-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
      </svg>
    ),
  },
  {
    label: "Email",
    value: "hello@fadeandblade.com",
    href:  "mailto:hello@fadeandblade.com",
    icon: (
      <svg className="h-5 w-5 shrink-0 text-brand-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
      </svg>
    ),
  },
];

const HOURS = [
  { day: "Monday – Friday", hours: "9:00 AM – 7:00 PM" },
  { day: "Saturday",        hours: "9:00 AM – 6:00 PM" },
  { day: "Sunday",          hours: "10:00 AM – 4:00 PM" },
];

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <AnimatedSection className="mb-14">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-brand-gold">
          Get in Touch
        </p>
        <h1 className="font-display text-4xl font-bold">Contact Us</h1>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
          Questions, directions, or just want to say hello — we&apos;d love to hear from you.
        </p>
      </AnimatedSection>

      <div className="grid gap-12 lg:grid-cols-2">
        {/* Left: info + map */}
        <div className="space-y-10">
          {/* Contact info */}
          <AnimatedSection>
            <div className="space-y-5">
              {INFO.map(({ label, value, href, icon }) => (
                <div key={label} className="flex items-start gap-4">
                  {icon}
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-muted">{label}</p>
                    {href ? (
                      <a href={href} className="mt-0.5 text-sm text-foreground hover:text-brand-gold transition-colors">
                        {value}
                      </a>
                    ) : (
                      <p className="mt-0.5 text-sm text-foreground">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </AnimatedSection>

          {/* Hours */}
          <AnimatedSection delay={0.1}>
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-widest text-brand-gold">
              Working Hours
            </h2>
            <ul className="space-y-2.5">
              {HOURS.map(({ day, hours }) => (
                <li key={day} className="flex items-center justify-between gap-4 text-sm">
                  <span className="text-muted">{day}</span>
                  <span className="font-medium text-foreground">{hours}</span>
                </li>
              ))}
            </ul>
          </AnimatedSection>

          {/* Google Maps embed */}
          <AnimatedSection delay={0.15}>
            <div className="aspect-video w-full overflow-hidden border border-border">
              <iframe
                title="Fade & Blade location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.215573291865!2d-73.98823492404069!3d40.75889397138546!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25855c6480299%3A0x55194ec5a1ae072e!2sTimes%20Square!5e0!3m2!1sen!2sus!4v1716800000000!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <p className="mt-2 text-xs text-muted">
              Replace the Maps embed URL with your real location.
            </p>
          </AnimatedSection>
        </div>

        {/* Right: contact form */}
        <AnimatedSection delay={0.2}>
          <div className="border border-border bg-surface p-6 sm:p-8">
            <h2 className="mb-6 font-display text-2xl font-bold">Send a Message</h2>
            <ContactForm />
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
}
