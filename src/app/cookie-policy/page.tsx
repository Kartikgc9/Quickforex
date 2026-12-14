import type { Metadata } from "next";
import { LegalPage, legalMeta } from "@/components/legal-page";

export const metadata: Metadata = legalMeta("cookie-policy");

export default function Page() {
  return <LegalPage k="cookie-policy" />;
}
