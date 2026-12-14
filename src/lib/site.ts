export const site = {
  name: "Quick Forex",
  legalName: "Quick Forex Limited",
  tagline: "Foreign exchange support",
  url: "https://www.quickforex.in",
  phone: "+91 98916 64241",
  phoneHref: "tel:+919891664241",
  phoneAlt: "+91-74280-99006",
  whatsapp: "https://wa.me/919891664241",
  whatsappDesk: "https://wa.me/919066609966",
  email: "support@quickforex.in",
  complianceEmail: "compliance@quickforex.in",
  grievanceEmail: "companysecretary@quickforex.in",
  hours: "Mon – Sat: 9:00 AM – 6:00 PM",
  address: "Flat 110, 1st Floor, Arunachal Building, 19 Barakhamba Road, Connaught Place, New Delhi – 110 001",
  addressShort: "19 Barakhamba Road, Connaught Place, New Delhi 110001",
  description:
    "Foreign exchange and outward remittance support, with product eligibility and current operational readiness confirmed before booking.",
  social: {
    instagram: "https://www.instagram.com/quickforex/",
    linkedin: "https://www.linkedin.com/company/quick-forex",
    youtube: "https://www.youtube.com/@QuickForexLimited/featured",
  },
};

export const wa = (text: string, num = site.whatsapp) => `${num}?text=${encodeURIComponent(text)}`;

export type MenuItem = { name: string; href: string; desc: string; isNew?: boolean };
export const solutions: { label: string; items: MenuItem[] }[] = [
  {
    label: "For travellers",
    items: [
      { name: "Buy Foreign Currency", href: "/buy-forex", desc: "Travel cash at live rates" },
      { name: "Sell Foreign Currency", href: "/sell-currency", desc: "Branch-assisted sell-back · 1.5% below mid", isNew: true },
      { name: "Send Money Abroad", href: "/send-money", desc: "Fast international transfers" },
      { name: "Forex Card", href: "/forex-card", desc: "Prepaid travel card" },
      { name: "Travel Packs", href: "/travel-packs", desc: "Currency + card + insurance bundles", isNew: true },
      { name: "Travel Insurance", href: "/insurance", desc: "Insurance enquiry · provider confirmed before purchase", isNew: true },
    ],
  },
  {
    label: "For students",
    items: [
      { name: "Student Forex", href: "/student-forex", desc: "Tuition · GIC · Sperrkonto" },
      { name: "Education Consultants", href: "/for/education-consultants", desc: "For agencies sending students abroad", isNew: true },
    ],
  },
  {
    label: "For businesses",
    items: [
      { name: "Corporate Forex", href: "/corporate-forex", desc: "Business forex & payouts" },
      { name: "Business Suite", href: "/business", desc: "Volume · approvals · treasury desk", isNew: true },
      { name: "Partner Portal", href: "/partner/dashboard", desc: "Travel agents · consultants · commissions", isNew: true },
      { name: "Online Travel Agencies", href: "/for/ota", desc: "Supplier-payout eligibility enquiry" },
      { name: "Fintechs · API", href: "/for/fintech", desc: "White-label remittance rail" },
      { name: "Importers of Goods", href: "/for/importers", desc: "BoE matching · Tally / SAP sync" },
    ],
  },
];

export const mainNav = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Partner With Us", href: "/partner" },
  { name: "FAQ", href: "/faq" },
  { name: "Contact", href: "/contact" },
];

export const footer = {
  quick: [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Partner With Us", href: "/partner" },
    { name: "10 Branch Locations", href: "/locations" },
    { name: "FAQs", href: "/faq" },
    { name: "Contact Us", href: "/contact" },
    { name: "Work With Us", href: "/partner" },
  ],
  services: [
    { name: "Buy Foreign Currency", href: "/buy-forex" },
    { name: "Sell Foreign Currency", href: "/sell-currency" },
    { name: "Send Money Abroad", href: "/send-money" },
    { name: "Forex Card", href: "/forex-card" },
    { name: "Student Forex", href: "/student-forex" },
    { name: "Corporate Forex", href: "/corporate-forex" },
  ],
  business: [
    { name: "For OTAs", href: "/for/ota" },
    { name: "For Fintechs · API", href: "/for/fintech" },
    { name: "For Education Consultants", href: "/for/education-consultants" },
    { name: "For Importers", href: "/for/importers" },
  ],
  legal: [
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Terms of Service", href: "/terms" },
    { name: "Cookie Policy", href: "/cookie-policy" },
    { name: "Your Data Rights", href: "/data-rights" },
    { name: "Refund Policy", href: "/refund" },
    { name: "Cancellation Policy", href: "/cancellation-policy" },
    { name: "Complaints / Grievance", href: "/grievance" },
    { name: "Trust Center", href: "/trust" },
    { name: "Support", href: "/support" },
  ],
};
