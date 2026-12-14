"use client";
import { createContext, useContext } from "react";
import type { Rates } from "@/lib/rates";

const Ctx = createContext<Rates | null>(null);

export function RatesProvider({ value, children }: { value: Rates; children: React.ReactNode }) {
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useRates() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useRates must be used inside RatesProvider");
  return v;
}
