import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageTransition from "@/components/layout/PageTransition";
import SessionProvider from "@/components/providers/SessionProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXTAUTH_URL ?? "https://fadeandblade.vercel.app"
  ),
  title: {
    default:  "Fade & Blade Barbershop",
    template: "%s | Fade & Blade",
  },
  description:
    "Classic cuts, modern style. Book your appointment at Fade & Blade — the premier barbershop in town.",
  openGraph: {
    type:        "website",
    locale:      "en_US",
    siteName:    "Fade & Blade Barbershop",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="flex min-h-screen flex-col antialiased">
        <SessionProvider>
          <Navbar />
          <PageTransition>
            <main className="flex-1 pt-16">{children}</main>
          </PageTransition>
          <Footer />
        </SessionProvider>
      </body>
    </html>
  );
}
