export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** Prefix a /public asset with the static-mirror base path when needed. */
export function asset(path: string) {
  return `${basePath}${path}`;
}

/** Tiny className joiner (no dependency needed for a site this size). */
export function cn(...values: Array<string | false | null | undefined>) {
  return values.filter(Boolean).join(" ");
}

export function formatMoney(value: number) {
  return new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(value);
}

export function formatBudget(min: number, max: number, currency: string) {
  return `${currency} ${formatMoney(min)} – ${formatMoney(max)}`;
}
