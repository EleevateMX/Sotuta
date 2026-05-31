import type { Config } from "tailwindcss";

/**
 * Sistema de marca — Ayuntamiento de Sotuta 2024-2027
 * Colores extraídos del logotipo y la línea gráfica oficial.
 */
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Verde institucional (texto "SOTUTA")
        verde: {
          DEFAULT: "#0E5236",
          50: "#e9f3ee",
          100: "#cfe4d8",
          600: "#0E5236",
          700: "#0b4129",
          800: "#08301f",
          900: "#062418",
        },
        // Verde brillante del eslogan "Juntos Sigamos Avanzando"
        lima: {
          DEFAULT: "#2E9D4E",
          400: "#52b873",
          500: "#2E9D4E",
          600: "#26823f",
        },
        // Naranja / ámbar del arco
        ambar: {
          DEFAULT: "#F49C1B",
          400: "#f7b34c",
          500: "#F49C1B",
          600: "#d9820a",
          700: "#b8690a",
        },
        // Tono ladrillo del arco (sombras)
        ladrillo: "#C2762A",
        // Vino del pie de los flyers
        vino: "#7C1E2C",
        // Fondo gris claro institucional
        hueso: "#F2F3F1",
      },
      fontFamily: {
        sans: ["var(--font-poppins)", "system-ui", "sans-serif"],
        display: ["var(--font-poppins)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 4px 20px -6px rgba(14, 82, 54, 0.18)",
        soft: "0 2px 12px -4px rgba(0, 0, 0, 0.12)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
    },
  },
  plugins: [],
};

export default config;
