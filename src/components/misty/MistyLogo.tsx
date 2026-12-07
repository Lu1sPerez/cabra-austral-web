import { MISTY_PALABRA_PATH, MISTY_PALABRA_VIEWBOX } from "@/lib/misty-paths";
import { MISTY_COLORES } from "@/lib/misty";

// Piezas del logo de Misty Mugs: el nombre y el dibujo (la nube sobre la taza).

/** "MISTY MUGS", en el color del texto que lo rodea */
export function MistyPalabra({ className = "" }: { className?: string }) {
  return (
    <svg viewBox={MISTY_PALABRA_VIEWBOX} className={className} fill="currentColor" aria-hidden="true" focusable="false">
      <path fillRule="evenodd" d={MISTY_PALABRA_PATH} />
    </svg>
  );
}

type DibujoProps = {
  className?: string;
  /** Color de la taza (por defecto, durazno como en el logo) */
  relleno?: string;
  /** Con la nube arriba (el logo completo) o solo la taza */
  nube?: boolean;
};

/** La nube sonriente sobre la taza. Con nube={false} queda solo la taza, como en la grilla de Instagram. */
export function MistyDibujo({ className = "", relleno = MISTY_COLORES.durazno, nube = true }: DibujoProps) {
  return (
    <svg
      viewBox={nube ? "55 45 570 700" : "55 385 570 360"}
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {nube && (
        <g className="misty-nube">
          <g fill={MISTY_COLORES.nube}>
            <circle cx="285" cy="168" r="118" />
            <circle cx="168" cy="252" r="108" />
            <circle cx="405" cy="258" r="100" />
            <rect x="68" y="240" width="437" height="122" rx="48" />
          </g>
          <g fill={MISTY_COLORES.tinta}>
            <circle cx="237" cy="252" r="17" />
            <circle cx="347" cy="252" r="17" />
          </g>
          <path d="M265 291 Q292 318 320 291" fill="none" stroke={MISTY_COLORES.tinta} strokeWidth="14" strokeLinecap="round" />
          <g fill={MISTY_COLORES.rosa}>
            <ellipse cx="191" cy="294" rx="27" ry="15" />
            <ellipse cx="393" cy="294" rx="27" ry="15" />
          </g>
        </g>
      )}
      <g stroke={MISTY_COLORES.tinta} strokeWidth="24" strokeLinejoin="round">
        <path d="M498 464 H540 A60 60 0 0 1 600 524 V560 A60 60 0 0 1 540 620 H498" fill="none" />
        <path d="M78 410 H498 V600 A120 120 0 0 1 378 720 H198 A120 120 0 0 1 78 600 Z" fill={relleno} />
      </g>
    </svg>
  );
}
