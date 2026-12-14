import type { Ccy } from "./rates";

/* ------------------------------ Branches ------------------------------ */
export type Branch = { no: string; state: string; name: string; address: string };
export const branches: Branch[] = [
  { no: "01", state: "Delhi", name: "New Delhi — Karol Bagh", address: "3507/6, Kirti Sadan Building, Pyare Lal Road, Bank Street, Karol Bagh, New Delhi - 110005" },
  { no: "02", state: "West Bengal", name: "Kolkata", address: "Vasundhara Building, Unit No. 2A, 5th Floor, 2/7, Sarat Bose Road, P.S. – Ballygunge, Kolkata - 700020" },
  { no: "03", state: "Punjab", name: "Ludhiana", address: "B 20 - 2692, First Floor, Gurdev Nagar, Ferozpur Road, Above Goyal Hyundai Showroom, Ludhiana, Punjab - 141002" },
  { no: "04", state: "Gujarat", name: "Ahmedabad", address: "Shop No. 315, Third Floor, Super Mall Complex, Near Lal Bangalow, C.G Road, Ahmedabad – 380009" },
  { no: "05", state: "Gujarat", name: "Baroda (Vadodara)", address: "G-6, Race Course Tower, Baroda, Gujarat - 390007" },
  { no: "06", state: "Punjab", name: "Jalandhar", address: "101, Lower Ground Floor, Pam Rose, World Trade Centre, Near Bus Stand, Jalandhar - 144001" },
  { no: "07", state: "Delhi", name: "New Delhi — Connaught Place", address: "Flat No. 104, 104A and 110, First Floor, Arunachal Building, 19 - Barakhamba Road, New Delhi - 110001" },
  { no: "08", state: "Gujarat", name: "Surat", address: "Space No. G-211, Ground Floor, Shiv Shakti Shopping Centre, Ram Chowk, Ghod-Dhod Road, Surat, Gujarat – 395007" },
  { no: "11", state: "Tamil Nadu", name: "Chennai", address: "Door No. 52, Pantheon Road, Egmore, Chennai – 600008" },
  { no: "12", state: "Uttar Pradesh", name: "Noida", address: "Office No. 406, 4th Floor, Chokhani Square, P-4, Sector 18, Noida, Gautam Budh Nagar, Uttar Pradesh - 201301" },
];

/* ------------------------------ Cities ------------------------------ */
export type City = { slug: string; name: string; state: string; spots: string[] };
export const cities: City[] = [
  { slug: "new-delhi", name: "New Delhi", state: "Delhi", spots: ["Connaught Place (Arunachal Building, Barakhamba Road)", "Karol Bagh (Kirti Sadan, Pyare Lal Road)"] },
  { slug: "kolkata", name: "Kolkata", state: "West Bengal", spots: ["Sarat Bose Road, Ballygunge (Vasundhara Building, Unit 2A, 5th Floor)"] },
  { slug: "ludhiana", name: "Ludhiana", state: "Punjab", spots: ["Gurdev Nagar, Ferozpur Road (B 20-2692, First Floor — above Goyal Hyundai)"] },
  { slug: "ahmedabad", name: "Ahmedabad", state: "Gujarat", spots: ["C.G. Road (Super Mall Complex, Third Floor, Shop 315 — near Lal Bangalow)"] },
  { slug: "vadodara", name: "Vadodara", state: "Gujarat", spots: ["Race Course (G-6, Race Course Tower)"] },
  { slug: "jalandhar", name: "Jalandhar", state: "Punjab", spots: ["World Trade Centre, Near Bus Stand (101, Lower Ground, Pam Rose)"] },
  { slug: "surat", name: "Surat", state: "Gujarat", spots: ["Ghod-Dhod Road, Ram Chowk (Shiv Shakti Shopping Centre, Ground Floor, G-211)"] },
  { slug: "chennai", name: "Chennai", state: "Tamil Nadu", spots: ["Pantheon Road, Egmore (Door No. 52)"] },
  { slug: "noida", name: "Noida", state: "Uttar Pradesh", spots: ["Sector 18 (Chokhani Square, P-4, Office 406, 4th Floor)"] },
];

/* ------------------------------ Purpose codes ------------------------------ */
export const purposeCodes: [string, string][] = [
  ["S1012", "Distribution Services"], ["S1013", "Environmental Services"], ["S1019", "Other Business Services"],
  ["S0402", "Courier Services"], ["S0401", "Postal Services"], ["S0404", "Satellite Services"],
  ["S0403", "Telecommunication Services"], ["S1401", "Employee Compensation"], ["S0501", "Construction Services"],
  ["S1304", "Donations"], ["S0305", "Travel for Education"], ["S1307", "Emigration"], ["S0911", "Employment Abroad"],
  ["S0701", "Bank Charges / LC Charges"], ["S0703", "Custodial / Depository Fees"], ["S0702", "Investment Banking Fees"],
  ["S1302", "Gift Remittance"], ["S0806", "Information Subscriptions"], ["S0805", "News Agency Services"],
  ["S0602", "Freight Insurance"], ["S0603", "General Insurance Premium"], ["S0605", "Insurance Auxiliary"],
  ["S0606", "Insurance Claims Settlement"], ["S0601", "Life Insurance Premium"], ["S0604", "Reinsurance Premium"],
  ["S1403", "Interest on Loans (Non-resident)"], ["S0202", "Investment Abroad (LRS)"], ["S0901", "Franchise / IP Fees"],
  ["S0902", "Licence Fees for Originals"], ["S0804", "Computer / Software Repair"], ["S0803", "Database / Data Processing"],
  ["S0801", "Hardware Consultancy"], ["S1003", "Operational Leasing / Charter"], ["S1301", "Maintenance of Close Relatives"],
  ["S1109", "Health Services (Other)"], ["S1108", "Medical Treatment Abroad"], ["S0802", "Software Consultancy"],
  ["S1101", "Audio-Visual & Films"], ["S1102", "Education / Cultural / Sports"], ["S1005", "Accounting / Audit / Tax"],
  ["S1007", "Advertising / Market Research"], ["S1010", "Agricultural / Mining Services"], ["S1009", "Architectural / Engineering"],
  ["S1006", "Business / Management Consultancy"], ["S1004", "Legal Services"], ["S1008", "R&D Services"],
  ["S1002", "Trade-related Commission"], ["S0301", "Business Travel"], ["S0306", "Other Travel / Tour Operator"],
  ["S0302", "Private Travel (BTQ)"], ["S0304", "Travel for Medical Treatment"], ["S0303", "Travel for Pilgrimage"],
];

/* ------------------------------ Countries ------------------------------ */
const PC: Record<string, string> = {
  S0305: "Studies Abroad — tuition, living expenses",
  S1301: "Maintenance of Close Relatives",
  S0304: "Medical Treatment Travel",
  S0306: "Other Travel / Tour Operator",
  S0301: "Business Travel",
  S0911: "Employment Abroad",
  S0202: "Investment Abroad (LRS)",
  S1304: "Donations",
  S0802: "Purpose confirmed during transaction review",
};
export type Country = { slug: string; name: string; flag: string; ccy: Ccy; purposes: string; unis: string[]; codes: { code: string; label: string }[] };
const c = (slug: string, name: string, flag: string, ccy: Ccy, purposes: string, unis: string[], codes: string[]): Country => ({
  slug, name, flag, ccy, purposes, unis, codes: codes.map((code) => ({ code, label: PC[code] })),
});
export const countries: Country[] = [
  c("usa", "United States", "us", "USD", "Studies abroad · Family maintenance · Business travel", ["MIT", "Stanford", "Harvard", "CMU", "UC Berkeley"], ["S0305", "S1301", "S0304"]),
  c("uk", "United Kingdom", "gb", "GBP", "Studies abroad · Family support · Property maintenance", ["Oxford", "Cambridge", "Imperial College", "LSE", "UCL"], ["S0305", "S1301"]),
  c("canada", "Canada", "ca", "CAD", "Studies abroad · PR maintenance · Family support", ["University of Toronto", "UBC", "McGill", "Waterloo"], ["S0305", "S1301", "S0306"]),
  c("australia", "Australia", "au", "AUD", "Studies abroad · Family support · Business travel", ["Melbourne", "ANU", "Sydney", "Monash", "UNSW"], ["S0305", "S1301"]),
  c("germany", "Germany", "de", "EUR", "Studies abroad · Blocked accounts · Research stipends", ["TU Munich", "RWTH Aachen", "Heidelberg", "TU Berlin"], ["S0305", "S0911"]),
  c("singapore", "Singapore", "sg", "SGD", "Business travel · Investment · Family support", ["NUS", "NTU", "SMU"], ["S0304", "S0202", "S1301"]),
  c("uae", "United Arab Emirates", "ae", "AED", "Family maintenance · Business · Employment", ["UAE University", "AUS", "NYU Abu Dhabi"], ["S1301", "S0911"]),
  c("france", "France", "fr", "EUR", "Studies abroad · Tourism · Business", ["Sorbonne", "HEC Paris", "ENS", "Sciences Po"], ["S0305", "S0301"]),
  c("netherlands", "Netherlands", "nl", "EUR", "Studies abroad · Research", ["TU Delft", "Amsterdam", "Erasmus Rotterdam"], ["S0305"]),
  c("new-zealand", "New Zealand", "nz", "NZD", "Studies abroad · Work visa · Family support", ["Auckland", "Otago", "Victoria Wellington"], ["S0305", "S0911", "S1301"]),
  c("japan", "Japan", "jp", "JPY", "Employment · Studies · Business", ["Tokyo University", "Kyoto University", "Osaka University"], ["S0911", "S0305", "S0304"]),
  c("switzerland", "Switzerland", "ch", "CHF", "Studies · Business · Medical treatment", ["ETH Zurich", "EPFL", "University of Zurich"], ["S0305", "S0304", "S0802"]),
  c("ireland", "Ireland", "ie", "EUR", "Studies · Employment", ["Trinity College", "UCD", "UCC", "NUI Galway"], ["S0305", "S0911"]),
  c("hong-kong", "Hong Kong", "hk", "HKD", "Business · Investment · Employment", ["HKU", "HKUST", "CUHK"], ["S0304", "S0202", "S0911"]),
  c("sweden", "Sweden", "se", "EUR", "Studies · Employment", ["KTH Royal Institute", "Lund", "Uppsala"], ["S0305", "S0911"]),
  c("spain", "Spain", "es", "EUR", "Tourism · Studies · Business", ["IE Business School", "ESADE", "IESE"], ["S0301", "S0305"]),
  c("italy", "Italy", "it", "EUR", "Tourism · Studies", ["Bocconi", "Politecnico di Milano", "Sapienza"], ["S0301", "S0305"]),
  c("saudi-arabia", "Saudi Arabia", "sa", "SAR", "Family maintenance · Employment · Pilgrimage", ["KFUPM", "King Saud University"], ["S1301", "S0911", "S1304"]),
  c("thailand", "Thailand", "th", "THB", "Tourism · Medical treatment", ["Chulalongkorn", "Mahidol"], ["S0301", "S0802"]),
  c("south-africa", "South Africa", "za", "USD", "Business · Tourism", ["UCT", "Witwatersrand"], ["S0304", "S0301"]),
];

/* ------------------------------ Card types ------------------------------ */
export type CardType = { slug: string; title: string; lower: string; docs: string[]; code: string; label: string };
export const cardTypes: CardType[] = [
  { slug: "student", title: "Forex Card for Students", lower: "forex card for students", docs: ["PAN", "Passport", "Student Visa", "Admission Letter"], code: "S0305", label: "Students" },
  { slug: "travel", title: "Forex Card for International Travel", lower: "forex card for international travel", docs: ["PAN", "Passport", "Visa (for destination)"], code: "S0301", label: "Travel" },
  { slug: "business", title: "Forex Card for Business Travel", lower: "forex card for business travel", docs: ["Company PAN", "Board Resolution", "Traveller Passport", "Visa"], code: "S0304", label: "Business" },
  { slug: "medical", title: "Forex Card for Medical Treatment Abroad", lower: "forex card for medical treatment abroad", docs: ["PAN", "Passport", "Visa", "Medical Invoice / Hospital Estimate"], code: "S0802", label: "Medical" },
];

/* ------------------------------ Travel packs ------------------------------ */
export type Pack = { slug: string; name: string; short: string; flag: string; ccys: Ccy[]; highlights: string[] };
export const packs: Pack[] = [
  { slug: "europe", name: "Europe", short: "Europe", flag: "eu", ccys: ["EUR", "CHF", "GBP"], highlights: ["Confirm currency availability", "Compare issuer-specific card terms", "Request insurer-provided cover information"] },
  { slug: "usa", name: "USA", short: "USA", flag: "us", ccys: ["USD"], highlights: ["Request student or travel options", "Review the customer quote before confirming", "Confirm purpose-specific documents"] },
  { slug: "thailand", name: "Thailand", short: "Thailand", flag: "th", ccys: ["THB"], highlights: ["Confirm THB availability", "Compare issuer-specific card terms", "Request destination-cover information"] },
  { slug: "dubai", name: "Dubai / UAE", short: "UAE", flag: "ae", ccys: ["AED"], highlights: ["Confirm AED availability", "Compare issuer-specific card terms", "Request destination-cover information"] },
];

/* ------------------------------ Shared FAQs ------------------------------ */
export const sharedFaqs = [
  { q: "How is service availability confirmed?", a: "Product, location, authorisation scope and provider availability are confirmed for the selected service before a booking is accepted." },
  { q: "What is the Liberalised Remittance Scheme (LRS) limit?", a: "Under LRS, every Indian resident (including minors) can remit up to USD 250,000 per financial year for permitted current & capital account transactions like education, travel, medical, family maintenance, investment, and more." },
  { q: "How long does a SWIFT wire transfer take?", a: "Settlement timing depends on completed checks, cleared funds, destination banks and cut-offs. The confirmed timing is provided for the specific transaction; no same-day or corridor-wide SLA is implied." },
  { q: "What documents do I need?", a: "At minimum: PAN Card, Passport, and a valid Visa (if applicable). Additional documents depend on the purpose code — admission letters for students, fee invoices, medical estimates, etc." },
  { q: "How are your rates calculated?", a: "The customer booking rate, available reference rate, fees, GST and applicable TCS are identified separately before confirmation." },
];

export const mainFaqs = [
  { q: "How do I buy foreign currency from Quick Forex?", a: "Buying foreign currency is simple. Contact us via phone, WhatsApp, or our website contact form. Share your requirements (currency, amount, travel date), and our team will share the live rate and guide you through the minimal documentation process. Once documents are verified, you can pick up your currency or arrange for delivery as per availability." },
  { q: "How quickly is my forex delivered?", a: "Delivery and branch-pickup options depend on currency, location, completed checks and current availability. The team confirms the method, charges and timing for your specific booking." },
  { q: "How long does an international money transfer take?", a: "Timing depends on completed checks, cleared funds, destination banks and applicable cut-offs. The team confirms the expected timing for your transfer before execution." },
  { q: "Can I cancel my Quick Forex order?", a: "Yes, with clear rules aligned with our published Refund Policy. (1) Before payment — a locked rate can be cancelled at any time at no cost; the lock simply expires after 10 minutes if payment is not made. (2) Within 1 hour of payment (before disbursal) — email support@quickforex.in with your order ID. Approval is subject to whether the transaction has entered the banking-partner pipeline; a processing fee of ₹250 (or 0.5% of the transaction, whichever is higher) applies, and FX rate-difference losses may be deducted. (3) After execution — once forex is disbursed to the beneficiary, issued as cash currency notes, or loaded onto a forex card, the transaction is non-refundable per RBI FEMA guidelines." },
  { q: "What is your refund process and how long do refunds take?", a: "To request a refund: (1) Email support@quickforex.in with your order ID, reason for refund, and any supporting documents. (2) Our team responds within 24 working hours. (3) Approved refunds are credited to the original payment instrument within 5–7 working days. For transactions that fail due to beneficiary-bank rejection, correspondent-bank compliance hold, or a technical failure on our side, we refund 100% of the transaction amount within 7 working days (correspondent-bank fees may be deducted where applicable). For KYC/compliance-rejection cases post-payment, the full amount is refunded within 7 working days." },
  { q: "What documents are required for forex transactions?", a: "The documents required depend on the type of transaction. For currency purchase: Valid Passport, Visa, Air Ticket, PAN Card, and a valid photo ID. For international transfers (LRS): Passport, PAN Card, Aadhaar, purpose-specific proof (university invoice, medical bills, etc.), and bank statement. Our team will provide a complete checklist based on your specific requirement." },
  { q: "How does the Quick Forex Prepaid Card work?", a: "Quick Forex accepts enquiries for prepaid forex-card options. Issuer, programme, supported currencies, acceptance, reloads, controls, exchange rates and charges depend on the selected card and are confirmed before application." },
  { q: "Can I track my international money transfer?", a: "Yes. Once your transfer is initiated, our team will provide you with a transaction reference number. You can contact our support team at any time to get a real-time status update on your transfer." },
  { q: "What exchange rate will I get for my transaction?", a: "Our exchange rates are competitive and updated in real-time based on market conditions. The rate you see on our website is indicative. The final rate is confirmed at the time of booking." },
  { q: "Are my transactions secure with Quick Forex?", a: "Your purpose, identity, documents and eligibility are checked before a transaction is accepted. Ask the team for the current authorisation scope and the controls that apply to your selected service." },
  { q: "What is the maximum amount I can send abroad?", a: "Under RBI's Liberalised Remittance Scheme (LRS), Indian residents can remit up to USD 2,50,000 per financial year for permitted purposes such as education, medical treatment, travel, and investments." },
];

export const notesDenoms: Partial<Record<Ccy, { d: string[]; amt: number }>> = {
  USD: { d: ["$100", "$50", "$20"], amt: 1000 }, EUR: { d: ["€100", "€50", "€20"], amt: 1000 },
  GBP: { d: ["£50", "£20", "£10"], amt: 800 }, AUD: { d: ["A$100", "A$50", "A$20"], amt: 1500 },
  CAD: { d: ["C$100", "C$50", "C$20"], amt: 1500 }, SGD: { d: ["S$100", "S$50", "S$10"], amt: 1500 },
  AED: { d: ["د.إ500", "د.إ100", "د.إ50"], amt: 3500 }, JPY: { d: ["¥10,000", "¥5,000", "¥1,000"], amt: 150000 },
  CHF: { d: ["Fr100", "Fr50", "Fr20"], amt: 900 }, NZD: { d: ["NZ$100", "NZ$50", "NZ$20"], amt: 1500 },
  HKD: { d: ["HK$500", "HK$100", "HK$50"], amt: 8000 }, THB: { d: ["฿1,000", "฿500", "฿100"], amt: 35000 },
  SAR: { d: ["﷼500", "﷼100", "﷼50"], amt: 3500 },
};
