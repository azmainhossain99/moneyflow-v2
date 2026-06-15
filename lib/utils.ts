export function fmt(v: number): string {
  return "৳" + Math.abs(v).toLocaleString("en-IN", { maximumFractionDigits: 0 });
}

export function fmtDate(s: string): string {
  return new Date(s + "T00:00:00").toLocaleDateString("en-GB", {
    day: "numeric", month: "short",
  });
}

export function cn(...classes: (string | undefined | false | null)[]): string {
  return classes.filter(Boolean).join(" ");
}
