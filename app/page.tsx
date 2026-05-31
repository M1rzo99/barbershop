import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import BarbersPreview from "@/components/home/BarbersPreview";
import FeaturedBlog from "@/components/home/FeaturedBlog";
import { SEED_BARBERS } from "@/models/Barber";

export const metadata: Metadata = {
  title: "Fade & Blade Barbershop — Classic Cuts, Modern Style",
  description:
    "Premier barbershop offering expert fades, straight-razor shaves, and beard grooming. Book your appointment online today.",
  openGraph: {
    title:       "Fade & Blade Barbershop",
    description: "Classic cuts, modern style. Book your appointment at Fade & Blade.",
    images:      [{ url: "/images/og-home.jpg", width: 1200, height: 630 }],
  },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <BarbersPreview barbers={SEED_BARBERS} />
      <FeaturedBlog />
    </>
  );
}
