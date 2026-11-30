/**
 * Wspólny wygląd maili do klientów (potwierdzenie rezerwacji, potwierdzenie formularza):
 * ciemny nagłówek z logo, biała karta, podpis, stopka. Tabele i style inline — Gmail, Outlook, Apple Mail.
 */

export const SITE = "https://ml-devworks.com";
export const PHONE = "+48 516 598 792";
export const PHONE_HREF = "tel:+48516598792";
export const LINKEDIN = "https://www.linkedin.com/in/michal-lipka-wd/";

export const C = {
  page: "#f2f4f3",
  ink: "#161a18",
  text: "#3d4541",
  muted: "#6b746f",
  line: "#e3e7e5",
  accent: "#3fd68a",
  accentDark: "#14804a",
  accentBg: "#eefaf3",
  accentLine: "#c9ecd8",
  soft: "#f6f7f6",
};

export const FONT = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

export function esc(value: string) {
  return value.replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]!);
}

export const h2 = (text: string) => `<h2 style="margin:0 0 6px 0;font:700 16px/1.4 ${FONT};color:${C.ink};">${text}</h2>`;
export const p = (text: string, mb = 26) => `<p style="margin:0 0 ${mb}px 0;font:400 15px/1.6 ${FONT};color:${C.text};">${text}</p>`;

export function button(href: string, label: string) {
  return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:22px 0 8px 0;">
              <tr>
                <td style="background:${C.accent};border-radius:10px;">
                  <a href="${href}" style="display:inline-block;padding:13px 22px;font:700 15px/1 ${FONT};color:#0a0c0b;text-decoration:none;">${label}</a>
                </td>
              </tr>
            </table>`;
}

/** Lista z zielonymi znacznikami (✓ albo numerami). */
export function list(items: string[], numbered = false) {
  const rows = items
    .map(
      (item, i) => `
              <tr>
                <td style="padding:0 12px 10px 0;vertical-align:top;font:700 15px/1.55 ${FONT};color:${C.accentDark};">${numbered ? `${i + 1}.` : "&#10003;"}</td>
                <td style="padding:0 0 10px 0;font:400 15px/1.55 ${FONT};color:${C.text};">${item}</td>
              </tr>`,
    )
    .join("");
  return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:8px 0 16px 0;">${rows}
            </table>`;
}

/** Zielona ramka z parami etykieta → wartość. */
export function factsBox(rows: [string, string][]) {
  const html = rows
    .map(
      ([label, value], i) => `
              <tr>
                <td style="padding:${i === 0 ? "0" : "12px"} 0 0 0;font:400 13px/1.4 ${FONT};color:${C.muted};width:110px;vertical-align:top;">${label}</td>
                <td style="padding:${i === 0 ? "0" : "12px"} 0 0 0;font:600 15px/1.4 ${FONT};color:${C.ink};vertical-align:top;">${esc(value)}</td>
              </tr>`,
    )
    .join("");
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${C.accentBg};border:1px solid ${C.accentLine};border-radius:12px;">
              <tr><td style="padding:22px 24px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${html}
                </table>
              </td></tr>
            </table>`;
}

export function note(html: string) {
  return `<p style="margin:0 0 28px 0;padding:16px 18px;background:${C.soft};border-radius:10px;font:400 14px/1.6 ${FONT};color:${C.text};">${html}</p>`;
}

export function phoneLink() {
  return `<a href="${PHONE_HREF}" style="color:${C.accentDark};text-decoration:none;font-weight:600;">${PHONE}</a>`;
}

function signature(lang: "pl" | "en") {
  const isPl = lang === "pl";
  return `<p style="margin:0 0 4px 0;font:400 15px/1.6 ${FONT};color:${C.text};">${isPl ? "Do usłyszenia," : "Talk soon,"}</p>
            <p style="margin:0;font:700 16px/1.5 ${FONT};color:${C.ink};">Michał Lipka</p>
            <p style="margin:0 0 10px 0;font:400 14px/1.5 ${FONT};color:${C.muted};">${isPl ? "Programista i założyciel ML DevWorks, Kraków" : "Developer and founder of ML DevWorks, Krakow"}</p>
            <p style="margin:0 0 32px 0;font:400 14px/1.7 ${FONT};color:${C.muted};">
              <a href="${PHONE_HREF}" style="color:${C.accentDark};text-decoration:none;">${PHONE}</a>&nbsp;&nbsp;·&nbsp;&nbsp;<a href="${SITE}" style="color:${C.accentDark};text-decoration:none;">ml-devworks.com</a>&nbsp;&nbsp;·&nbsp;&nbsp;<a href="${LINKEDIN}" style="color:${C.accentDark};text-decoration:none;">LinkedIn</a>
            </p>`;
}

export function signatureText(lang: "pl" | "en") {
  return [lang === "pl" ? "Do usłyszenia," : "Talk soon,", "Michał Lipka", lang === "pl" ? "Programista i założyciel ML DevWorks, Kraków" : "Developer and founder of ML DevWorks, Krakow", `${PHONE} · ${SITE} · ${LINKEDIN}`];
}

/** Cały dokument maila: nagłówek z logo, tytuł, powitanie, treść, podpis, stopka. */
export function renderEmail({
  lang,
  title,
  preheader,
  greeting,
  body,
  footer,
}: {
  lang: "pl" | "en";
  title: string;
  preheader: string;
  greeting: string;
  body: string;
  footer: string;
}) {
  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light">
<meta name="supported-color-schemes" content="light">
<title>${esc(title)}</title>
</head>
<body style="margin:0;padding:0;background:${C.page};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">${esc(preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${C.page};">
  <tr>
    <td align="center" style="padding:32px 12px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;background:#ffffff;border-radius:14px;overflow:hidden;border:1px solid ${C.line};">
        <tr>
          <td style="background:#000000;padding:22px 32px;">
            <a href="${SITE}" style="text-decoration:none;"><img src="${SITE}/email-logo3.jpg" width="200" height="50" alt="ML DevWorks" style="display:block;border:0;width:200px;height:50px;"></a>
          </td>
        </tr>
        <tr>
          <td style="padding:36px 32px 8px 32px;">
            <h1 style="margin:0 0 18px 0;font:700 24px/1.25 ${FONT};color:${C.ink};">${esc(title)}</h1>
            <p style="margin:0 0 6px 0;font:400 16px/1.6 ${FONT};color:${C.text};">${greeting}</p>
            ${body}
            ${signature(lang)}
          </td>
        </tr>
        <tr>
          <td style="padding:18px 32px 22px 32px;border-top:1px solid ${C.line};font:400 12px/1.6 ${FONT};color:${C.muted};">
            ${footer}<br>ML DevWorks · Kraków · <a href="${SITE}" style="color:${C.muted};">ml-devworks.com</a>
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>
</body>
</html>`;
}
