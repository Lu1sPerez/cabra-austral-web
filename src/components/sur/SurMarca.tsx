import { Cabra, TextoMarca } from "../Logo";
import { BOMBILLA_SVG, BOMBILLA_VIEWBOX, MATE_SVG, MATE_VIEWBOX, SELLO_SVG, SELLO_VIEWBOX } from "@/lib/sur-svg";

// Piezas de la marca Sur Mates: el sello, el mate solo, la guarda de hojas y la firma compartida.

/** El sello completo. Con "titulo" se lee como imagen; sin él, es solo dibujo. */
export function SurSello({ className = "", titulo }: { className?: string; titulo?: string }) {
  return (
    <svg
      viewBox={SELLO_VIEWBOX}
      className={className}
      focusable="false"
      role={titulo ? "img" : undefined}
      aria-label={titulo}
      aria-hidden={titulo ? undefined : true}
      dangerouslySetInnerHTML={{ __html: SELLO_SVG }}
    />
  );
}

/**
 * El mate solo y la bombilla sola, para las piezas que todavía no tienen foto. Se dibujan una vez por página
 * (SurMoldes) y cada recuadro los reutiliza (SurDibujo), así la página no repite el dibujo veinte veces.
 */
const DIBUJOS = {
  mate: { id: "sur-mate", viewBox: MATE_VIEWBOX, svg: MATE_SVG },
  bombilla: { id: "sur-bombilla", viewBox: BOMBILLA_VIEWBOX, svg: BOMBILLA_SVG },
};
export type Dibujo = keyof typeof DIBUJOS;

export function SurMoldes() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
      {Object.values(DIBUJOS).map((d) => (
        <symbol key={d.id} id={d.id} viewBox={d.viewBox} dangerouslySetInnerHTML={{ __html: d.svg }} />
      ))}
    </svg>
  );
}

// El molde ya ubica el dibujo: acá alcanza con el ancho y el alto del recorte, desde 0
const tamano = (viewBox: string) => {
  const [, , ancho, alto] = viewBox.split(" ");
  return `0 0 ${ancho} ${alto}`;
};

export function SurDibujo({ dibujo = "mate", className = "" }: { dibujo?: Dibujo; className?: string }) {
  const d = DIBUJOS[dibujo];
  return (
    <svg viewBox={tamano(d.viewBox)} className={className} aria-hidden="true" focusable="false">
      <use href={`#${d.id}`} />
    </svg>
  );
}

/** La guarda de hojas (tomada de la virola): va siempre de lado a lado. "noche" sobre azul, "crema" sobre papel. */
export function SurGuarda({ tono = "noche", className = "" }: { tono?: "noche" | "crema"; className?: string }) {
  return <div aria-hidden="true" className={`sur-guarda sur-guarda-${tono} ${className}`} />;
}

/**
 * La firma compartida: "Cabra Austral × Sur Mates". El texto para lectores de pantalla va aparte.
 * Es un <span> para poder ir dentro de un título.
 */
export function SurFirma({ nombre, className = "" }: { nombre: string; className?: string }) {
  return (
    <span className={`flex flex-wrap items-center gap-x-3 gap-y-2 ${className}`}>
      <span className="sr-only">{nombre}</span>
      <span className="flex items-center gap-1.5" aria-hidden="true">
        <Cabra className="h-[1.35em] w-auto" />
        <TextoMarca className="h-[1.05em] w-auto" />
      </span>
      <span className="font-sello text-[1.05em] leading-none" aria-hidden="true">
        ×
      </span>
      <span className="font-sello text-[1.15em] uppercase leading-none tracking-[0.02em]" aria-hidden="true">
        Sur Mates
      </span>
    </span>
  );
}
