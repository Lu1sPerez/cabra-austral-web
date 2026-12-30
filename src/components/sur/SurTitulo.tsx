import type { CSSProperties } from "react";

type Props = { id: string; lineas: string[]; className?: string };

// Título de sección de la matera: misma entrada que los títulos de Cabra Austral
// (cada línea sube desde abajo, ver Reveal.tsx), pero con la letra del sello de Sur Mates.
export default function SurTitulo({ id, lineas, className = "" }: Props) {
  return (
    <h2 id={id} className={`sur-titulo reveal-titulo ${className}`}>
      {lineas.map((linea, i) => (
        <span key={linea} className="linea">
          <span style={{ ["--i" as string]: i } as CSSProperties}>
            {linea}
            {i < lineas.length - 1 ? " " : ""}
          </span>
        </span>
      ))}
    </h2>
  );
}
