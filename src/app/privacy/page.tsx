import type { Metadata } from "next";
import { LegalPage, legalMeta } from "@/components/legal-page";

export const metadata: Metadata = legalMeta("privacy");

export default function Page() {
  return <LegalPage k="privacy" />;
}
