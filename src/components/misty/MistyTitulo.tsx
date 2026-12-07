import type { CSSProperties } from "react";

type Props = { id: string; lineas: string[]; className?: string };

// Título de sección de la ventanilla: misma entrada que los títulos de Cabra Austral
// (cada línea sube desde abajo, ver Reveal.tsx), pero con la letra redonda de Misty Mugs.
export default function MistyTitulo({ id, lineas, className = "" }: Props) {
  return (
    <h2 id={id} className={`misty-titulo reveal-titulo ${className}`}>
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
