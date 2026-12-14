import type { MetadataRoute } from "next";
import { cities, countries, cardTypes, packs } from "@/lib/data";

const base = "https://www.quickforex.in";
const staticPaths = [
  "", "/services", "/buy-forex", "/buy-forex/currency-notes", "/send-money", "/forex-card", "/student-forex", "/corporate-forex",
  "/sell-currency", "/insurance", "/travel-packs", "/about", "/contact", "/faq", "/locations", "/partner", "/trust", "/support",
  "/for/business", "/for/ota", "/for/fintech", "/for/education-consultants", "/for/importers",
  "/lrs-guide", "/tcs-calculator", "/purpose-codes", "/quote",
  "/privacy", "/terms", "/refund", "/cookie-policy", "/data-rights", "/cancellation-policy", "/grievance",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    ...staticPaths.map((p) => ({ url: base + p, lastModified: now, priority: p === "" ? 1 : 0.8 })),
    ...countries.map((c) => ({ url: `${base}/send-money-to/${c.slug}`, lastModified: now, priority: 0.85 })),
    ...cities.map((c) => ({ url: `${base}/buy-forex/${c.slug}`, lastModified: now, priority: 0.7 })),
    ...cardTypes.map((c) => ({ url: `${base}/forex-card-for/${c.slug}`, lastModified: now, priority: 0.7 })),
    ...packs.map((p) => ({ url: `${base}/travel-packs/${p.slug}`, lastModified: now, priority: 0.6 })),
  ];
}
