import type { Metadata } from "next";
import { LegalPage, legalMeta } from "@/components/legal-page";

export const metadata: Metadata = legalMeta("cancellation-policy");

export default function Page() {
  return <LegalPage k="cancellation-policy" />;
}
