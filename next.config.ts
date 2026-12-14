import type { NextConfig } from "next";

const alias = (source: string, destination: string) => ({ source, destination, permanent: true });

const nextConfig: NextConfig = {
  images: { remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }] },
  async redirects() {
    return [
      alias("/privacy-policy", "/privacy"),
      alias("/terms-of-service", "/terms"),
      alias("/refund-policy", "/refund"),
      alias("/cancellation", "/cancellation-policy"),
      alias("/cookies", "/cookie-policy"),
      alias("/dpdp", "/data-rights"),
      alias("/trust-center", "/trust"),
      alias("/complaint", "/grievance"),
      alias("/sell-forex", "/sell-currency"),
      alias("/travel-insurance", "/insurance"),
      alias("/tcs-gst-calculator", "/tcs-calculator"),
      alias("/purpose-code-guide", "/purpose-codes"),
      alias("/partners", "/partner"),
      alias("/business-associate", "/partner"),
      alias("/for/businesses", "/for/business"),
      alias("/for/fintechs", "/for/fintech"),
      alias("/for/online-travel-agencies", "/for/ota"),
      alias("/for/student-consultants", "/for/education-consultants"),
      alias("/for/importers-of-goods-and-services", "/for/importers"),
      alias("/send-money/:slug", "/send-money-to/:slug"),
      alias("/forex-card/:slug", "/forex-card-for/:slug"),
      alias("/flow", "/start"),
      alias("/lock-rate", "/quote"),
      { source: "/business", destination: "/login?next=/business", permanent: false },
      { source: "/partner/dashboard", destination: "/login?next=/partner/dashboard", permanent: false },
      { source: "/dashboard", destination: "/login?next=/dashboard", permanent: false },
    ];
  },
};

export default nextConfig;
