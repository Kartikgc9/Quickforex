import type { Metadata } from "next";
import { LegalPage, legalMeta } from "@/components/legal-page";

export const metadata: Metadata = legalMeta("terms");

export default function Page() {
  return <LegalPage k="terms" />;
}
