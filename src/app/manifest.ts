import type { MetadataRoute } from "next"

export const dynamic = "force-static"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Saheer Khan MK — Cybersecurity & SOC Analyst Portfolio",
    short_name: "Saheer Khan MK",
    description:
      "Portfolio of Saheer Khan MK — Entry-level SOC Analyst L1, Threat Monitoring / MDR, Incident Response, and Junior VAPT / AppSec Engineer.",
    start_url: "/",
    display: "standalone",
    background_color: "#070707",
    theme_color: "#070707",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: "/icon.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  }
}
