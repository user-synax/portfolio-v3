import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { ImageResponse } from "next/og";

import QRCode from "qrcode";

import { loadOgFonts } from "@/lib/og-fonts";

/**
 * Share-profile card — a server-rendered 1080×1350 PNG (portrait, for
 * feeds/stories/WhatsApp) built with the same tokens as design.md:
 * warm near-black `#0c0a09`, hairline borders, Fraunces display +
 * Geist body/mono, amber as a seasoning. No gradients, glass, or shadows.
 *
 * Fonts: Geist ships TTFs in node_modules; Fraunces is fetched once from
 * Google Fonts (a legacy UA gets a plain .ttf, which Satori requires) and
 * cached for the process. Any font failure falls back to Satori's default.
 * `?download=1` adds Content-Disposition so the dialog's Download button
 * saves the file instead of navigating to it.
 */

const SITE_URL = "https://synax.me";

// design.md tokens, as literal hex (Satori can't resolve CSS vars).
const BG = "#0c0a09";
const SURFACE = "#131110";
const FG = "#e7e5e4";
const MUTED = "#a8a29e";
const FAINT = "#78716c";
const ACCENT = "#e8b34b";
const BORDER = "rgba(231,229,228,0.14)";

async function avatarDataUri(): Promise<string | null> {
  try {
    const buf = await readFile(join(process.cwd(), "public", "avatar.jpg"));
    return `data:image/jpeg;base64,${buf.toString("base64")}`;
  } catch {
    return null;
  }
}

const ROWS: Array<[string, string, string]> = [
  ["01", "NOW SHIPPING", "CampusZen · Kivo · Codingo"],
  ["02", "STACK", "Next.js · TypeScript · PostgreSQL"],
  ["03", "BASED IN", "New Delhi, India"],
];

export async function GET(request: Request) {
  const download = new URL(request.url).searchParams.has("download");
  const [fonts, avatar, qr] = await Promise.all([
    loadOgFonts(),
    avatarDataUri(),
    QRCode.toDataURL(SITE_URL, {
      width: 512,
      margin: 0,
      color: { dark: SURFACE, light: FG },
    }).catch(() => null),
  ]);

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
        {/* Hairline frame — the exported equivalent of the site's 1px card border. */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            border: `1px solid ${BORDER}`,
            borderRadius: "24px",
            backgroundColor: SURFACE,
            padding: "64px",
          }}
        >
          {/* Top block: eyebrows, rule, avatar, name, rows */}
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div style={{ display: "flex", flexDirection: "row", alignItems: "center" }}>
                <div style={{ width: "10px", height: "10px", backgroundColor: ACCENT, marginRight: "16px" }} />
                <div style={{ fontFamily: "Geist Mono", fontSize: "24px", letterSpacing: "4px", color: MUTED }}>
                  SYNAX.ME
                </div>
              </div>
              <div style={{ fontFamily: "Geist Mono", fontSize: "24px", letterSpacing: "4px", color: FAINT }}>
                PORTFOLIO
              </div>
            </div>

            <div style={{ borderTop: `1px dashed ${BORDER}`, marginTop: "36px" }} />

            <div style={{ display: "flex", marginTop: "36px" }}>
              {avatar ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={avatar}
                  alt=""
                  width={144}
                  height={144}
                  style={{ borderRadius: "999px", border: `6px solid ${BG}` }}
                />
              ) : (
                <div
                  style={{
                    width: "144px",
                    height: "144px",
                    borderRadius: "999px",
                    backgroundColor: "#1c1917",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "Fraunces",
                    fontSize: "72px",
                    color: MUTED,
                  }}
                >
                  A
                </div>
              )}
            </div>

            <div
              style={{
                fontFamily: "Fraunces",
                fontWeight: 500,
                fontSize: "92px",
                lineHeight: 1.02,
                color: FG,
                marginTop: "28px",
              }}
            >
              Ayush Choudhary
            </div>
            <div style={{ fontSize: "36px", lineHeight: 1.3, color: MUTED, marginTop: "14px", maxWidth: "780px" }}>
              Full-stack web &amp; Android developer — building secure apps from the first rough idea to things people open every day.
            </div>

            <div style={{ display: "flex", flexDirection: "column", marginTop: "40px" }}>
              {ROWS.map(([index, label, value]) => (
                <div
                  key={label}
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "center",
                    borderTop: `1px dashed ${BORDER}`,
                    paddingTop: "18px",
                    paddingBottom: "18px",
                  }}
                >
                  <div style={{ fontFamily: "Geist Mono", fontSize: "24px", color: FAINT, width: "64px" }}>
                    {index}
                  </div>
                  <div
                    style={{
                      fontFamily: "Geist Mono",
                      fontSize: "24px",
                      letterSpacing: "3px",
                      color: MUTED,
                      width: "260px",
                    }}
                  >
                    {label}
                  </div>
                  <div
                    style={{
                      fontSize: "30px",
                      fontWeight: 500,
                      color: FG,
                      textAlign: "right",
                      flex: 1,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {value}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom block: wordmark + QR */}
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "flex-end",
              borderTop: `1px dashed ${BORDER}`,
              paddingTop: "32px",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ fontFamily: "Fraunces", fontWeight: 500, fontSize: "52px", color: FG }}>
                synax.me
              </div>
              <div
                style={{
                  fontFamily: "Geist Mono",
                  fontSize: "22px",
                  letterSpacing: "3px",
                  color: FAINT,
                  marginTop: "14px",
                }}
              >
                @USER-SYNAX — EVERYWHERE
              </div>
            </div>
            {qr && (
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                <div style={{ display: "flex", backgroundColor: FG, padding: "16px", borderRadius: "16px" }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={qr} alt="" width={160} height={160} />
                </div>
                <div
                  style={{
                    fontFamily: "Geist Mono",
                    fontSize: "20px",
                    letterSpacing: "3px",
                    color: FAINT,
                    marginTop: "16px",
                  }}
                >
                  SCAN TO VISIT
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    ),
    {
      width: 1080,
      height: 1350,
      fonts,
      headers: {
        "Cache-Control": "public, max-age=86400, immutable",
        ...(download
          ? { "Content-Disposition": 'attachment; filename="ayush-profile-card.png"' }
          : {}),
      },
    },
  );
}
