import { Cabra, TextoMarca } from "../Logo";
import { MistyPalabra } from "./MistyLogo";

// La firma compartida: "Cabra Austral × Misty Mugs", cada nombre con su propio logo.
// El texto para lectores de pantalla va aparte (los logos son solo dibujo).
export default function Firma({ nombre, className = "" }: { nombre: string; className?: string }) {
  return (
    <p className={`flex flex-wrap items-center gap-x-3 gap-y-2 text-misty-tinta ${className}`}>
      <span className="sr-only">{nombre}</span>
      <span className="flex items-center gap-1.5" aria-hidden="true">
        <Cabra className="h-[1.35em] w-auto" />
        <TextoMarca className="h-[1.05em] w-auto" />
      </span>
      <span className="font-redonda text-[1.1em] font-semibold leading-none" aria-hidden="true">
        ×
      </span>
      <MistyPalabra className="h-[0.9em] w-auto" />
    </p>
  );
}
