#!/usr/bin/env node
/**
 * Lighthouse: po N przebiegów (domyślnie 3) dla telefonu i komputera, mediany wyników i metryk.
 * Lokalny build produkcyjny, tylko odczyt. Lighthouse to pomiar laboratoryjny: nie potwierdza terenowego INP.
 *
 * Użycie: CHROME_PATH="C:/Program Files/Google/Chrome/Application/chrome.exe" \
 *         node scripts/lighthouse-runs.mjs http://localhost:3100 reports/lighthouse-before 3
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";

const BASE = (process.argv[2] || "http://localhost:3100").replace(/\/$/, "");
const OUT = process.argv[3] || "reports/lighthouse";
const RUNS = Number(process.argv[4] || 3);
const PAGES = ["/", "/uslugi/automatyzacja-i-ai", "/kontakt", "/realizacje/panel-terminow-szkolen-bhp"];
const median = (xs) => {
  const s = [...xs].sort((a, b) => a - b);
  return s.length % 2 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2;
};

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "lh-"));
const results = {};
for (const p of PAGES) {
  for (const form of ["mobile", "desktop"]) {
    const runs = [];
    for (let i = 0; i < RUNS; i++) {
      const file = path.join(tmp, `r.json`);
      const args = [
        "-y",
        "lighthouse@12.2.1",
        BASE + p,
        "--quiet",
        "--output=json",
        `--output-path=${file}`,
        "--only-categories=performance,accessibility,best-practices,seo",
        "--chrome-flags=--headless=new --no-sandbox",
        ...(form === "desktop" ? ["--preset=desktop"] : []),
      ];
      execFileSync(process.platform === "win32" ? "npx.cmd" : "npx", args, { stdio: "ignore", shell: process.platform === "win32" });
      const r = JSON.parse(fs.readFileSync(file, "utf8"));
      runs.push({
        perf: r.categories.performance.score * 100,
        a11y: r.categories.accessibility.score * 100,
        bp: r.categories["best-practices"].score * 100,
        seo: r.categories.seo.score * 100,
        lcp: r.audits["largest-contentful-paint"].numericValue,
        cls: r.audits["cumulative-layout-shift"].numericValue,
        tbt: r.audits["total-blocking-time"].numericValue,
        fcp: r.audits["first-contentful-paint"].numericValue,
        bytes: r.audits["total-byte-weight"].numericValue,
        lcpEl: r.audits["largest-contentful-paint-element"]?.details?.items?.[0]?.items?.[0]?.node?.snippet?.slice(0, 120) ?? "",
      });
    }
    const m = (k) => median(runs.map((x) => x[k]));
    results[`${p} ${form}`] = {
      perf: m("perf"),
      a11y: m("a11y"),
      bp: m("bp"),
      seo: m("seo"),
      lcp_s: +(m("lcp") / 1000).toFixed(2),
      cls: +m("cls").toFixed(3),
      tbt_ms: Math.round(m("tbt")),
      fcp_s: +(m("fcp") / 1000).toFixed(2),
      kb: Math.round(m("bytes") / 1024),
      lcpElement: runs[0].lcpEl,
      runs: runs.map((x) => x.perf),
    };
    console.log(p, form, JSON.stringify(results[`${p} ${form}`]));
  }
}
fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(`${OUT}.json`, JSON.stringify({ base: BASE, runs: RUNS, results }, null, 2));
