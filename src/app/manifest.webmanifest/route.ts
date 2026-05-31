import { NextResponse } from "next/server";

// Manifest PWA para que "Sotuta Reporta" se pueda instalar como app móvil.
export function GET() {
  return NextResponse.json({
    name: "Sotuta Reporta",
    short_name: "Sotuta",
    description:
      "Reportes ciudadanos del Ayuntamiento de Sotuta, Yucatán. Juntos Sigamos Avanzando.",
    start_url: "/",
    display: "standalone",
    background_color: "#F2F3F1",
    theme_color: "#0E5236",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" },
    ],
  });
}
