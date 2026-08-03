export type ClassValue = string | false | null | undefined;

/** Minimal class joiner — no dependency, no merge magic. */
export function cn(...classes: ClassValue[]): string {
  return classes.filter(Boolean).join(" ");
}
