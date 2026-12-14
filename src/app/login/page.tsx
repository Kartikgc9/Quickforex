import type { Metadata } from "next";
import { AuthCard } from "@/components/auth";

export const metadata: Metadata = {
  title: "Sign in to Quick Forex",
  description: "Sign in or create a Quick Forex account. Product access remains subject to current eligibility, authorisation scope and operational readiness.",
  robots: { index: false },
};

export default function Login() {
  return <AuthCard mode="login" />;
}
