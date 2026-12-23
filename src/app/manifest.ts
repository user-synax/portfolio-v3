import type { MetadataRoute } from "next";

/**
 * Web app manifest — reuses the site identity/theme colors from
 * globals.css. Icon points at the existing src/app/icon.svg (served by
 * Next as the favicon); no new icon artwork is generated here.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Ayush Choudhary — Full-stack web & Android developer",
    short_name: "Ayush",
    description:
      "Portfolio of Ayush Choudhary — full-stack web and Android developer in New Delhi building CampusZen, Kivo and Codingo.",
    start_url: "/",
    display: "standalone",
    background_color: "#0c0a09",
    theme_color: "#0c0a09",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
