// GST on currency conversion — CGST Rule 32(2)(b) deemed value, taxed at 18%.
export function gstOnConversion(inrAmount: number) {
  let value: number;
  if (inrAmount <= 100000) value = Math.max(250, inrAmount * 0.01);
  else if (inrAmount <= 1000000) value = 1000 + (inrAmount - 100000) * 0.005;
  else value = Math.min(60000, 5500 + (inrAmount - 1000000) * 0.001);
  return Math.round(value * 0.18);
}

export type TcsPurpose = "general" | "education_self" | "education_loan" | "medical";
export const TCS_PURPOSES: { value: TcsPurpose; label: string }[] = [
  { value: "general", label: "General / family maintenance" },
  { value: "education_self", label: "Education — self-funded" },
  { value: "education_loan", label: "Education — via education loan" },
  { value: "medical", label: "Medical treatment" },
];

/** TCS under Section 206C(1G), assuming first LRS remittance of the financial year. */
export function tcs(inrAmount: number, purpose: TcsPurpose) {
  const threshold = 1000000;
  const above = Math.max(0, inrAmount - threshold);
  const rate = purpose === "education_loan" ? 0 : purpose === "general" ? 0.2 : 0.05;
  return Math.round(above * rate);
}
