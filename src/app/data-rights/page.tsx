import type { Metadata } from "next";
import { LegalPage, legalMeta } from "@/components/legal-page";

export const metadata: Metadata = legalMeta("data-rights");

export default function Page() {
  return <LegalPage k="data-rights" />;
}
