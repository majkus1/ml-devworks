import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

/**
 * Obrazki podglądu linku (Open Graph) dla wpisów i case studies.
 * Czcionki z assets/fonts (Google Fonts, licencja OFL) mają polskie znaki — domyślna czcionka next/og ich nie ma.
 */
export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

const C = {
  bg: "#0a0c0b",
  surface: "#101412",
  ink: "#eceeeb",
  muted: "#9aa19d",
  line: "rgba(236,238,235,0.14)",
  primary: "#3fd68a",
};

async function loadFonts() {
  const dir = join(process.cwd(), "assets/fonts");
  const [display, sans] = await Promise.all([
    readFile(join(dir, "SchibstedGrotesk-Bold.ttf")),
    readFile(join(dir, "IBMPlexSans-Regular.ttf")),
  ]);
  return [
    { name: "Display", data: display, weight: 700 as const, style: "normal" as const },
    { name: "Sans", data: sans, weight: 400 as const, style: "normal" as const },
  ];
}

/** Polski skład: jednoliterowe słowa (i, w, z, a, o, u) nie zostają na końcu linii. */
function noOrphans(text: string) {
  return text.replace(/(^|\s)([aiouwzAIOUWZ])\s+/g, "$1$2 ");
}

function titleSize(title: string, hasStat: boolean) {
  const n = title.length;
  if (hasStat) return n > 70 ? 46 : n > 50 ? 52 : 58;
  return n > 90 ? 54 : n > 65 ? 62 : n > 40 ? 70 : 78;
}

export async function renderOgImage({
  kicker,
  title,
  stat,
  lang,
}: {
  kicker: string;
  title: string;
  stat?: { value: string; label: string };
  lang: "pl" | "en";
}) {
  const fonts = await loadFonts();
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: C.bg,
          padding: "64px 72px",
          fontFamily: "Sans",
          color: C.ink,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ width: 18, height: 18, borderRadius: 4, background: C.primary }} />
            <div style={{ fontFamily: "Display", fontSize: 30, letterSpacing: -0.5 }}>ML DevWorks</div>
          </div>
          <div style={{ fontSize: 26, color: C.primary }}>{kicker}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          {stat && (
            <div style={{ display: "flex", alignItems: "baseline", gap: 22 }}>
              <div style={{ fontFamily: "Display", fontSize: 84, lineHeight: 1, color: C.primary }}>{stat.value}</div>
              <div style={{ fontSize: 26, color: C.muted, maxWidth: 620, lineHeight: 1.3 }}>{noOrphans(stat.label)}</div>
            </div>
          )}
          <div
            style={{
              fontFamily: "Display",
              fontSize: titleSize(title, Boolean(stat)),
              lineHeight: 1.08,
              letterSpacing: -1.5,
              maxWidth: 1040,
            }}
          >
            {noOrphans(title)}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: `1px solid ${C.line}`,
            paddingTop: 24,
            fontSize: 24,
            color: C.muted,
          }}
        >
          <div>{lang === "pl" ? "Michał Lipka · programista, Kraków" : "Michał Lipka · developer, Krakow"}</div>
          <div style={{ color: C.ink }}>ml-devworks.com</div>
        </div>
      </div>
    ),
    { ...OG_SIZE, fonts },
  );
}
