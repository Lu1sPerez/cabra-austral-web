import Firma from "./Firma";
import { MistyDibujo } from "./MistyLogo";
import { FUENTES_MISTY } from "./fuentes";
import { DAMERO, RUTA_MISTY } from "@/lib/misty";
import type { Idioma } from "@/i18n/idiomas";
import { TEXTOS } from "@/i18n/textos";

// La puerta a la ventanilla: una lámina azul niebla en el inicio que lleva a /misty-mugs.
export default function MistyTeaser({ idioma }: { idioma: Idioma }) {
  const t = TEXTOS[idioma].misty;

  return (
    <section
      id="misty-mugs"
      aria-labelledby="titulo-misty-teaser"
      className={`misty lamina solape scroll-mt-4 bg-misty-azul pb-20 pt-20 text-misty-tinta md:pb-28 md:pt-28 ${FUENTES_MISTY}`}
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 md:grid-cols-[1.1fr_0.9fr] md:gap-16">
        <div>
          <p className="etiqueta mb-5 text-misty-tinta/70">{t.teaser.etiqueta}</p>
          <h2 id="titulo-misty-teaser">
            <Firma nombre={t.nombre} className="text-[22px] min-[400px]:text-[26px] md:text-[34px]" />
          </h2>
          <p className="misty-frase reveal mt-7">{t.teaser.frase}</p>
          <p className="misty-bajada reveal mt-4 max-w-md">{t.teaser.texto}</p>
          <a href={RUTA_MISTY[idioma]} className="boton mt-8 bg-misty-tinta text-misty-nube hover:bg-pizarra">
            {t.teaser.entrar} <span aria-hidden="true">&nbsp;→</span>
          </a>
        </div>

        {/* Tres tazas en damero y la nube que las mira desde arriba */}
        <a href={RUTA_MISTY[idioma]} tabIndex={-1} aria-hidden="true" className="reveal grid grid-cols-3 gap-2 md:gap-3">
          {[DAMERO[3], DAMERO[1], DAMERO[2]].map((c, i) => (
            <span key={i} className="misty-tarjeta" style={{ backgroundColor: c.fondo }}>
              <MistyDibujo
                relleno={c.taza}
                nube={i === 1}
                className={`absolute left-1/2 top-1/2 h-auto -translate-x-1/2 -translate-y-1/2 ${i === 1 ? "misty-flota w-[62%]" : "w-[66%]"}`}
              />
            </span>
          ))}
        </a>
      </div>
    </section>
  );
}
