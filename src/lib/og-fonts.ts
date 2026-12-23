import { readFile } from "node:fs/promises";
import { join } from "node:path";

export type OgFont = {
  name: string;
  data: ArrayBuffer;
  weight: 400 | 500;
  style: "normal";
};

let fontsPromise: Promise<OgFont[]> | undefined;

/** Loads Geist locally + Fraunces from Google Fonts once per process for `next/og` routes. */
export function loadOgFonts(): Promise<OgFont[]> {
  fontsPromise ??= (async () => {
    const faces: OgFont[] = [];
    const local: Array<[string, string, 400 | 500]> = [
      ["Geist Sans", "geist-sans/Geist-Regular.ttf", 400],
      ["Geist Sans", "geist-sans/Geist-Medium.ttf", 500],
      ["Geist Mono", "geist-mono/GeistMono-Medium.ttf", 500],
    ];
    for (const [name, rel, weight] of local) {
      try {
        const buf = await readFile(join(process.cwd(), "node_modules/geist/dist/fonts", rel));
        faces.push({
          name,
          data: buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength) as ArrayBuffer,
          weight,
          style: "normal",
        });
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
        faces.push({
          name: "Fraunces",
          data: buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength) as ArrayBuffer,
          weight: 500,
          style: "normal",
        });
      }
    } catch {
      // shortcut: offline build/server → display falls back to Geist Sans.
    }
    return faces;
  })();
  return fontsPromise;
}
