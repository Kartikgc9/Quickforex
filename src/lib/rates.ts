// Mid-market reference rates (INR per 1 unit of foreign currency).
// Fetched hourly from the ECB reference feed (Frankfurter). AED and SAR are USD-pegged.
// Falls back to the snapshot below if the feed is unreachable.

export const CURRENCIES = {
  USD: { name: "US Dollar", flag: "us", symbol: "$" },
  EUR: { name: "Euro", flag: "eu", symbol: "€" },
  GBP: { name: "British Pound", flag: "gb", symbol: "£" },
  AUD: { name: "Australian Dollar", flag: "au", symbol: "A$" },
  CAD: { name: "Canadian Dollar", flag: "ca", symbol: "C$" },
  SGD: { name: "Singapore Dollar", flag: "sg", symbol: "S$" },
  AED: { name: "UAE Dirham", flag: "ae", symbol: "د.إ" },
  JPY: { name: "Japanese Yen", flag: "jp", symbol: "¥" },
  CHF: { name: "Swiss Franc", flag: "ch", symbol: "Fr" },
  NZD: { name: "NZ Dollar", flag: "nz", symbol: "NZ$" },
  HKD: { name: "Hong Kong Dollar", flag: "hk", symbol: "HK$" },
  THB: { name: "Thai Baht", flag: "th", symbol: "฿" },
  SAR: { name: "Saudi Riyal", flag: "sa", symbol: "﷼" },
} as const;

export type Ccy = keyof typeof CURRENCIES;
export const CCY_LIST = Object.keys(CURRENCIES) as Ccy[];
export const TICKER: Ccy[] = ["USD", "EUR", "GBP", "AUD", "CAD", "SGD", "AED", "JPY", "CHF", "NZD", "HKD"];

export type Rates = { mid: Record<Ccy, number>; updated: string; live: boolean };

const SNAPSHOT: Record<Ccy, number> = {
  USD: 92.42, EUR: 99.57, GBP: 119.18, AUD: 60.1, CAD: 64.26, SGD: 71.2, AED: 25.17,
  JPY: 0.5714, CHF: 106.99, NZD: 49.66, HKD: 11.8, THB: 2.709, SAR: 24.65,
};

/** Dealer margin on buy side (customer buys foreign currency). */
export const BUY_MARGIN = 0.015;
/** Sell-back is quoted 1.5% below mid. */
export const SELL_MARGIN = 0.015;

export const buyRate = (mid: number) => mid * (1 + BUY_MARGIN);
export const sellRate = (mid: number) => mid * (1 - SELL_MARGIN);

export async function getRates(): Promise<Rates> {
  try {
    const res = await fetch("https://api.frankfurter.app/latest?from=INR", {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) throw new Error(String(res.status));
    const data: { rates: Record<string, number>; date: string } = await res.json();
    const mid = { ...SNAPSHOT };
    for (const c of CCY_LIST) {
      const r = data.rates[c];
      if (r) mid[c] = 1 / r;
    }
    mid.AED = mid.USD / 3.6725;
    mid.SAR = mid.USD / 3.75;
    return { mid, updated: new Date().toISOString(), live: true };
  } catch {
    return { mid: SNAPSHOT, updated: new Date().toISOString(), live: false };
  }
}

export const inr = (n: number, digits = 2) =>
  "₹" + n.toLocaleString("en-IN", { minimumFractionDigits: digits, maximumFractionDigits: digits });
export const num = (n: number, digits = 2) =>
  n.toLocaleString("en-IN", { minimumFractionDigits: digits, maximumFractionDigits: digits });
