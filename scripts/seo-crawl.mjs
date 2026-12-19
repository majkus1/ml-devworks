#!/usr/bin/env node
/**
 * Raport SEO wszystkich publicznych adresów lokalnego builda produkcyjnego (tylko odczyt).
 * Źródła adresów: sitemap.xml + linki wewnętrzne ze stron. Pomija /api i formularze.
 *
 * Użycie:  npm run build && npx next start -p 3100
 *          node scripts/seo-crawl.mjs http://localhost:3100 reports/seo-before
 * Wynik:   <out>.csv, <out>.json oraz podsumowanie w konsoli.
 */
import fs from "node:fs";
import path from "node:path";

const BASE = (process.argv[2] || "http://localhost:3100").replace(/\/$/, "");
const OUT = process.argv[3] || "reports/seo-crawl";
const PROD = "https://ml-devworks.com";

const decode = (s) =>
  s
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ");
const strip = (s) => decode(s.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();

function attr(tag, name) {
  const m = tag.match(new RegExp(`\\s${name}=("([^"]*)"|'([^']*)')`, "i"));
  return m ? decode(m[2] ?? m[3] ?? "") : null;
}

function toLocal(href) {
  if (!href) return null;
  if (href.startsWith(PROD)) return href.slice(PROD.length) || "/";
  if (href.startsWith("/") && !href.startsWith("//")) return href;
  return null;
}

async function fetchPage(p) {
  const res = await fetch(BASE + p, { redirect: "manual" });
  let finalPath = p;
  let status = res.status;
  let body = "";
  let hops = 0;
  let r = res;
  while ([301, 302, 307, 308].includes(r.status) && hops < 5) {
    const loc = r.headers.get("location");
    finalPath = toLocal(loc) ?? loc;
    hops++;
    r = await fetch(BASE + finalPath, { redirect: "manual" });
  }
  if (r.headers.get("content-type")?.includes("text/html")) body = await r.text();
  return { status, finalStatus: r.status, finalPath, body, hops };
}

function analyse(html) {
  // Metadane z całego dokumentu (Google widzi je po wyrenderowaniu), a osobno: czy są w <head> surowego HTML
  // (boty bez JS, np. GPTBot, ClaudeBot, PerplexityBot, czytają tylko to).
  const rawHead = html.split("</head>")[0] ?? "";
  const head = html;
  const title = strip(head.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? "");
  const metas = head.match(/<meta[^>]+>/gi) ?? [];
  const links = head.match(/<link[^>]+>/gi) ?? [];
  const meta = (n) => {
    const t = metas.find((m) => (attr(m, "name") ?? attr(m, "property"))?.toLowerCase() === n);
    return t ? attr(t, "content") : null;
  };
  const canonical = attr(links.find((l) => attr(l, "rel") === "canonical") ?? "", "href");
  const hreflang = links
    .filter((l) => attr(l, "rel") === "alternate" && attr(l, "hreflang"))
    .map((l) => `${attr(l, "hreflang")}=${toLocal(attr(l, "href")) ?? attr(l, "href")}`);
  const lang = attr(html.match(/<html[^>]*>/i)?.[0] ?? "", "lang");
  const h1s = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)].map((m) => strip(m[1]));
  const ld = [...html.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)];
  const types = new Set();
  const collect = (node) => {
    if (Array.isArray(node)) return node.forEach(collect);
    if (node && typeof node === "object") {
      if (node["@type"]) [].concat(node["@type"]).forEach((t) => types.add(t));
      Object.values(node).forEach(collect);
    }
  };
  let ldErrors = 0;
  for (const m of ld) {
    try {
      collect(JSON.parse(m[1]));
    } catch {
      ldErrors++;
    }
  }
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  const hrefs = [...html.matchAll(/<a\s[^>]*href="([^"]+)"/gi)].map((m) => decode(m[1]));
  const wordCount = strip((html.split("<body")[1] ?? "").replace(/<script[\s\S]*?<\/script>/gi, " ")).split(" ").length;
  const metaInHead = /rel="canonical"/i.test(rawHead) && /name="description"/i.test(rawHead);
  return {
    title,
    description: meta("description"),
    robots: meta("robots"),
    ogImage: meta("og:image"),
    canonical: toLocal(canonical) ?? canonical,
    hreflang,
    lang,
    h1: h1s.join(" | "),
    h1Count: h1s.length,
    ldTypes: [...types].sort(),
    ldErrors,
    ids,
    hrefs,
    wordCount,
    metaInHead,
  };
}

const sitemapXml = await (await fetch(BASE + "/sitemap.xml")).text();
const sitemap = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => toLocal(m[1].trim()));
const lastmods = Object.fromEntries(
  [...sitemapXml.matchAll(/<url>[\s\S]*?<loc>([^<]+)<\/loc>[\s\S]*?(?:<lastmod>([^<]+)<\/lastmod>)?[\s\S]*?<\/url>/g)].map((m) => [toLocal(m[1].trim()), m[2] ?? ""]),
);

const queue = [...new Set(sitemap)];
const seen = new Set(queue);
const pages = new Map();
const inbound = new Map();
const anchorRefs = [];

while (queue.length) {
  const p = queue.shift();
  const res = await fetchPage(p);
  const a = res.body ? analyse(res.body) : null;
  pages.set(p, { ...res, a });
  if (!a) continue;
  for (const href of a.hrefs) {
    const local = toLocal(href);
    if (!local || local.startsWith("/api") || /\.(png|jpe?g|webp|pdf|xml|txt|ico|svg)(\?|#|$)/.test(local)) continue;
    const [pathPart, hash] = local.split("#");
    const target = pathPart.split("?")[0] || p.split("#")[0];
    if (target !== p) inbound.set(target, (inbound.get(target) ?? new Set()).add(p));
    if (hash) anchorRefs.push({ from: p, target, hash });
    if (!seen.has(target)) {
      seen.add(target);
      queue.push(target);
    }
  }
}

const rows = [];
for (const [p, r] of pages) {
  const a = r.a;
  rows.push({
    url: p,
    inSitemap: sitemap.includes(p) ? "tak" : "nie",
    lastmod: lastmods[p] ?? "",
    status: r.status,
    finalUrl: r.finalPath,
    finalStatus: r.finalStatus,
    title: a?.title ?? "",
    titleLen: a?.title.length ?? 0,
    h1: a?.h1 ?? "",
    h1Count: a?.h1Count ?? 0,
    description: a?.description ?? "",
    descLen: a?.description?.length ?? 0,
    canonical: a?.canonical ?? "",
    canonicalSelf: a ? (a.canonical === r.finalPath ? "tak" : "NIE") : "",
    robots: a?.robots ?? "",
    lang: a?.lang ?? "",
    hreflang: a?.hreflang.join(" ") ?? "",
    ldTypes: a?.ldTypes.join(" ") ?? "",
    ldErrors: a?.ldErrors ?? 0,
    ogImage: a?.ogImage ? "tak" : "nie",
    inbound: inbound.get(p)?.size ?? 0,
    words: a?.wordCount ?? 0,
    metaInRawHead: a ? (a.metaInHead ? "tak" : "NIE") : "",
  });
}

const broken = anchorRefs.filter((x) => {
  const t = pages.get(x.target);
  return t?.a && !t.a.ids.has(x.hash);
});
const brokenUnique = [...new Map(broken.map((b) => [`${b.target}#${b.hash}`, b])).values()];

fs.mkdirSync(path.dirname(OUT), { recursive: true });
const cols = Object.keys(rows[0]);
const csv = [cols.join(";"), ...rows.map((r) => cols.map((c) => `"${String(r[c]).replace(/"/g, '""')}"`).join(";"))].join("\n");
fs.writeFileSync(`${OUT}.csv`, "\uFEFF" + csv);
fs.writeFileSync(`${OUT}.json`, JSON.stringify({ base: BASE, rows, brokenAnchors: brokenUnique }, null, 2));

const errors = rows.filter((r) => r.finalStatus >= 400);
const redirects = rows.filter((r) => r.status >= 300 && r.status < 400);
const orphans = rows.filter((r) => r.inSitemap === "tak" && r.inbound === 0 && r.url !== "/" && r.url !== "/en");
const notInSitemap = rows.filter((r) => r.inSitemap === "nie" && r.finalStatus === 200 && !r.robots?.includes("noindex"));
const badCanonical = rows.filter((r) => r.finalStatus === 200 && r.canonicalSelf === "NIE");
const longTitles = rows.filter((r) => r.titleLen > 65);
const longDesc = rows.filter((r) => r.descLen > 160 || (r.finalStatus === 200 && r.descLen === 0));
const multiH1 = rows.filter((r) => r.finalStatus === 200 && r.h1Count !== 1);
const noHreflang = rows.filter((r) => r.finalStatus === 200 && !r.hreflang);
console.log(
  JSON.stringify(
    {
      pages: rows.length,
      sitemap: sitemap.length,
      errors: errors.map((r) => `${r.url} ${r.finalStatus}`),
      redirects: redirects.map((r) => `${r.url} -> ${r.finalUrl}`),
      orphansInSitemap: orphans.map((r) => r.url),
      linkedButNotInSitemap: notInSitemap.map((r) => r.url),
      canonicalNotSelf: badCanonical.map((r) => `${r.url} -> ${r.canonical}`),
      titlesOver65: longTitles.map((r) => `${r.titleLen} ${r.url}`),
      descriptionMissingOrOver160: longDesc.map((r) => `${r.descLen} ${r.url}`),
      h1NotExactlyOne: multiH1.map((r) => `${r.h1Count} ${r.url}`),
      noHreflang: noHreflang.map((r) => r.url),
      metaNotInRawHead: rows.filter((r) => r.metaInRawHead === "NIE").length,
      ldParseErrors: rows.filter((r) => r.ldErrors).map((r) => r.url),
      brokenAnchors: brokenUnique.map((b) => `${b.from} -> ${b.target}#${b.hash}`),
    },
    null,
    1,
  ),
);
