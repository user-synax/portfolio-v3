import { ImageResponse } from "next/og";

import { loadOgFonts } from "@/lib/og-fonts";

/**
 * Per-page social card — 1200×630, built from design.md tokens: warm
 * near-black ground, `--surface` hairline frame, dashed rules, Fraunces
 * title, Geist body + mono meta, a single amber square as seasoning.
 * Query: title, subtitle, optional eyebrow. Long text is clamped so a
 * crafted URL can't blow up the layout.
 */

const BG = "#0c0a09";
const SURFACE = "#131110";
const FG = "#e7e5e4";
const MUTED = "#a8a29e";
const FAINT = "#78716c";
const ACCENT = "#e8b34b";
const BORDER = "rgba(231,229,228,0.14)";

function clean(value: string | null, fallback: string, max: number): string {
  const text = (value ?? "").replace(/\s+/g, " ").trim().slice(0, max);
  return text || fallback;
}

function titleSize(title: string): number {
  if (title.length > 52) return 54;
  if (title.length > 30) return 68;
  return 84;
}

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const title = clean(params.get("title"), "Ayush Choudhary", 90);
  const subtitle = clean(
    params.get("subtitle"),
    "Full-stack web & Android developer in New Delhi.",
    180,
  );
  const eyebrow = clean(params.get("eyebrow"), "SYNAX.ME", 48).toUpperCase();
  const fonts = await loadOgFonts();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          backgroundColor: BG,
          padding: "56px",
          fontFamily: "Geist Sans",
        }}
      >
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            border: `1px solid ${BORDER}`,
            borderRadius: "24px",
            backgroundColor: SURFACE,
            padding: "52px 56px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              paddingBottom: "26px",
              borderBottom: `1px dashed ${BORDER}`,
            }}
          >
            <div style={{ display: "flex", flexDirection: "row", alignItems: "center" }}>
              <div
                style={{
                  width: "10px",
                  height: "10px",
                  backgroundColor: ACCENT,
                  marginRight: "16px",
                }}
              />
              <div
                style={{
                  fontFamily: "Geist Mono",
                  fontSize: "22px",
                  letterSpacing: "4px",
                  color: MUTED,
                }}
              >
                SYNAX.ME
              </div>
            </div>
            <div
              style={{
                fontFamily: "Geist Mono",
                fontSize: "20px",
                letterSpacing: "3px",
                color: FAINT,
              }}
            >
              {eyebrow}
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", padding: "34px 0" }}>
            <div
              style={{
                fontFamily: "Fraunces",
                fontWeight: 500,
                fontSize: `${titleSize(title)}px`,
                lineHeight: 1.1,
                color: FG,
                maxWidth: "940px",
              }}
            >
              {title}
            </div>
            <div
              style={{
                fontSize: "30px",
                lineHeight: 1.4,
                color: MUTED,
                marginTop: "22px",
                maxWidth: "900px",
              }}
            >
              {subtitle}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "flex-end",
              paddingTop: "24px",
              borderTop: `1px dashed ${BORDER}`,
            }}
          >
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div
                style={{
                  fontFamily: "Geist Mono",
                  fontSize: "20px",
                  letterSpacing: "3px",
                  color: FG,
                }}
              >
                AYUSH CHOUDHARY
              </div>
              <div
                style={{
                  fontFamily: "Geist Mono",
                  fontSize: "18px",
                  letterSpacing: "2px",
                  color: FAINT,
                  marginTop: "10px",
                }}
              >
                FULL-STACK WEB &amp; ANDROID DEVELOPER
              </div>
            </div>
            <div
              style={{
                fontFamily: "Fraunces",
                fontWeight: 500,
                fontSize: "40px",
                color: FG,
              }}
            >
              synax.me
            </div>
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts,
      headers: {
        "Cache-Control":
          "public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400",
      },
    },
  );
}
