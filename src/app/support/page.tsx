import type { Metadata } from "next";
import { SupportPage } from "@/components/support-page";

export const metadata: Metadata = {
  title: "Support & Grievance Redressal — Quick Forex",
  description: "Raise and track a complaint with Quick Forex. Response targets and escalation routes are confirmed from the currently approved grievance policy.",
};

export default function Page() {
  return <SupportPage />;
}
