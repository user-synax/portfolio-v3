import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

import QRCode from "qrcode";

import { profile } from "@/lib/profile";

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

type FontFace = { name: string; data: ArrayBuffer; weight: 400 | 500; style: "normal" };

let fontsPromise: Promise<FontFace[]> | undefined;

function loadFonts(): Promise<FontFace[]> {
  fontsPromise ??= (async () => {
    const faces: FontFace[] = [];
    const geist = join(process.cwd(), "node_modules/geist/dist/fonts");
    const local: Array<[string, string, 400 | 500]> = [
      ["Geist Sans", `${geist}/geist-sans/Geist-Regular.ttf`, 400],
      ["Geist Sans", `${geist}/geist-sans/Geist-Medium.ttf`, 500],
      ["Geist Mono", `${geist}/geist-mono/GeistMono-Medium.ttf`, 500],
    ];
    for (const [name, path, weight] of local) {
      try {
        const buf = await readFile(path);
        faces.push({ name, data: buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength) as ArrayBuffer, weight, style: "normal" });
      } catch {
        // shortcut: missing font file → Satori default for that face.
      }
    }
    try {
      const css = await (
        await fetch(
          "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500&display=swap",
          { headers: { "User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/534.30" } },
        )
      ).text();
      const url = css.match(/url\((https:[^)]+)\)/)?.[1];
      if (url) {
        const buf = Buffer.from(await (await fetch(url)).arrayBuffer());
        faces.push({ name: "Fraunces", data: buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength) as ArrayBuffer, weight: 500, style: "normal" });
      }
    } catch {
      // shortcut: offline build/server → name falls back to Geist Sans.
    }
    return faces;
  })();
  return fontsPromise;
}

async function avatarDataUri(): Promise<string | null> {
  if (!profile.avatarUrl) return null;
  try {
    const res = await fetch(profile.avatarUrl);
    if (!res.ok) return null;
    const buf = Buffer.from(await res.arrayBuffer());
    const type = res.headers.get("content-type") ?? "image/png";
    return `data:${type};base64,${buf.toString("base64")}`;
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
    loadFonts(),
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
                fontSize: "120px",
                lineHeight: 1.02,
                color: FG,
                marginTop: "28px",
              }}
            >
              Ayush
            </div>
            <div style={{ fontSize: "36px", lineHeight: 1.3, color: MUTED, marginTop: "14px", maxWidth: "780px" }}>
              Full-stack developer — from the first rough idea to things real people open every day.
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
