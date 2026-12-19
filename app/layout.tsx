import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import Navbar from "./layout/navbar";
import Breadcrumb from "./layout/breadcrumb";
import Footer from "./layout/footer";
import SmoothAnchorScroll from "./components/smooth-anchor-scroll";
import { profile } from "./data/profile";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

const fullName = `${profile.firstName} ${profile.lastName}`;
const title = `${fullName} — ${profile.role} à ${profile.city}`;
const description =
  "Développement d’applications web, mobiles et de logiciels métier sur mesure, partout en Algérie. Devis gratuit, réponse sous 24 h.";

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  alternates: { canonical: "/" },
  title: {
    default: title,
    template: `%s · ${fullName}`,
  },
  description,
  authors: [{ name: fullName, url: profile.linkedin }],
  openGraph: {
    type: "website",
    locale: "fr_DZ",
    url: "/",
    siteName: fullName,
    title,
    description,
  },
};

/* Fiche lisible par les moteurs de recherche : qui, quoi, où. */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: title,
  description,
  url: profile.siteUrl,
  email: profile.email,
  areaServed: { "@type": "Country", name: "Algérie" },
  address: { "@type": "PostalAddress", addressLocality: profile.city, addressCountry: "DZ" },
  founder: {
    "@type": "Person",
    name: fullName,
    jobTitle: profile.role,
    sameAs: [profile.linkedin, profile.github],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={inter.variable} suppressHydrationWarning>
      <body className="relative min-h-screen">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <Providers>
          <div className="absolute inset-0 -z-10 bg-background" aria-hidden>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,rgba(120,119,198,0.15),transparent)] dark:bg-[radial-gradient(circle_at_50%_-20%,rgba(120,119,198,0.2),transparent)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_100%_100%,rgba(120,119,198,0.05),transparent)] dark:bg-[radial-gradient(circle_at_100%_100%,rgba(120,119,198,0.1),transparent)]" />
          </div>

          <SmoothAnchorScroll />
          <Navbar />
          <Breadcrumb />
          {children}
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
