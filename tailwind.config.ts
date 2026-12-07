import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        pizarra: "#496275", // color principal
        marfil: "#F0EEE9", // fondo
        noche: "#222D35", // oscuro
        piedra: "#6B675F", // texto secundario
        borde: "#D8D4CC",
        niebla: "#DCE4EA", // claro de la marca
        // Misty Mugs (submarca de tazas): solo dentro de la ventanilla /misty-mugs
        misty: {
          azul: "#D3E4F1", // azul niebla · 60 %
          durazno: "#F0D8CC", // 15 %
          rosa: "#ECD8DC", // rosa mejilla · 10 %
          nube: "#F0EEE9", // blanco nube · 10 %
          tinta: "#231F20", // negro · 5 %, solo texto y contornos
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        // Misty Mugs: Fredoka para títulos y Nunito para textos (src/components/misty/fuentes.ts)
        redonda: ["var(--font-redonda)", "system-ui", "sans-serif"],
        suave: ["var(--font-suave)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        etiqueta: "0.08em",
      },
    },
  },
  plugins: [],
};

export default config;
