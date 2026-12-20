import fs from "node:fs";
import path from "node:path";

/**
 * Adresy plików czcionek do <link rel="preload">: nagłówki (Schibsted Grotesk, element LCP) i tekst 400 (IBM Plex Sans).
 *
 * Dlaczego ręcznie: next/font oznacza pliki do preloadu (*.p.woff2), ale w tym projekcie nie dodaje linków do HTML
 * (pusty next-font-manifest, także na Vercelu), przez co przeglądarka odkrywa czcionkę dopiero po CSS i nagłówek
 * przerysowuje się później (gorszy LCP). Adresy czytamy z gotowego CSS przy generowaniu stron, więc same się
 * aktualizują, gdy zmienią się hashe plików. Brak CSS (np. w trybie dev) = brak preloadu, bez błędu.
 */
let cached: string[] | null = null;

export function criticalFontUrls(): string[] {
  if (cached) return cached;
  const urls = new Set<string>();
  try {
    const dir = path.join(process.cwd(), ".next", "static", "css");
    for (const file of fs.readdirSync(dir).filter((f) => f.endsWith(".css"))) {
      const css = fs.readFileSync(path.join(dir, file), "utf8");
      for (const block of css.match(/@font-face\{[^}]*\}/g) ?? []) {
        const family = block.match(/font-family:\s*([^;]+)/)?.[1] ?? "";
        const weight = block.match(/font-weight:\s*(\d+)/)?.[1] ?? "";
        const src = block.match(/url\((\/_next\/static\/media\/[^)]+\.p\.woff2)\)/)?.[1];
        if (!src) continue;
        if (/Schibsted Grotesk$/.test(family.trim()) || (/IBM Plex Sans$/.test(family.trim()) && weight === "400")) urls.add(src);
      }
    }
  } catch {
    // brak katalogu z CSS (dev / testy) — bez preloadu
  }
  cached = [...urls].slice(0, 4);
  return cached;
}
