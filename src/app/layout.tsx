import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import { Manrope, Inter } from "next/font/google";
import "./globals.css";
import { getRates } from "@/lib/rates";
import { RatesProvider } from "@/components/rates-provider";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { CookieBanner } from "@/components/cookie-banner";
import { WhatsAppFab } from "@/components/whatsapp-fab";
import { site } from "@/lib/site";

const display = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const sans = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Quick Forex — Foreign Exchange & Outward Remittance Quotes", template: "%s" },
  description:
    "Foreign exchange and outward remittance quote tools for students, travellers and global payments. Eligibility, authorisation scope and operational readiness are confirmed before booking.",
  icons: { icon: "/brand/qf-logo-128.webp", apple: "/brand/qf-logo-128.webp" },
  openGraph: { siteName: site.legalName, type: "website", images: ["/brand/qf-logo.png"] },
};

export const viewport: Viewport = { themeColor: "#fafaf9", width: "device-width", initialScale: 1, viewportFit: "cover" };

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: site.legalName,
      url: "https://quickforex.in",
      logo: "https://quickforex.in/qf-logo.webp",
      sameAs: Object.values(site.social),
      address: { "@type": "PostalAddress", streetAddress: "Flat 110, 1st Floor, Arunachal Building, 19 Barakhamba Road, Connaught Place", addressLocality: "New Delhi", postalCode: "110001", addressCountry: "IN" },
      contactPoint: { "@type": "ContactPoint", telephone: site.phoneAlt, contactType: "customer service", areaServed: "IN", availableLanguage: ["en", "hi"] },
    },
  ],
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // Reading the request headers renders each page per request, so every response gets a
  // fresh CSP nonce (see src/middleware.ts).
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  const rates = await getRates();
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body className="min-h-dvh flex flex-col">
        <script type="application/ld+json" nonce={nonce} dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] btn btn-ink btn-sm">Skip to content</a>
        <RatesProvider value={rates}>
          <Header />
          <main id="main" className="flex-1">{children}</main>
          <Footer />
          <CookieBanner />
          <WhatsAppFab />
        </RatesProvider>
      </body>
    </html>
  );
}
