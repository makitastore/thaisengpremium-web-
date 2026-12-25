import { terms } from "./config";
import type { CartLine, Totals } from "./types";

export function money(value: number) {
  return (
    terms.currencyPrefix +
    value.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
  );
}

export function computeTotals(lines: CartLine[]): Totals {
  const subtotal = lines.reduce((s, l) => s + l.cartonPrice * l.qty, 0);
  const handlingFee =
    lines.length > 0 && subtotal < terms.handlingFeeThreshold
      ? terms.handlingFee
      : 0;
  return {
    subtotal,
    handlingFee,
    total: subtotal + handlingFee,
    weightKg: lines.reduce((s, l) => s + (l.weightKg ?? 0) * l.qty, 0),
    cbm: lines.reduce((s, l) => s + (l.cbm ?? 0) * l.qty, 0),
    cartons: lines.reduce((s, l) => s + l.qty, 0),
  };
}

export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

/** "US $" and "390.00" separately, for the two-tone price on product pages. */
export function splitMoney(value: number): [string, string] {
  const full = money(value);
  const i = full.indexOf("$");
  return [full.slice(0, i).trim(), full.slice(i)];
}
