// Minimal types for the vendored @kovapdf/bijoy-unicode build (only what the site uses).
export function toUnicode(text: string, options?: { keepEnglish?: boolean }): string;
export function toBijoy(text: string, options?: { flavour?: "modern" | "classic" }): string;
export const ATTRIBUTION: string;
