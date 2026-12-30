import { SurFirma, SurGuarda, SurSello } from "./SurMarca";
import { FUENTES_SUR } from "./fuentes";
import { RUTA_SUR } from "@/lib/sur";
import type { Idioma } from "@/i18n/idiomas";
import { TEXTOS } from "@/i18n/textos";

// La puerta a la matera: una lámina celeste en el inicio que lleva a /sur-mates.
// Va justo antes de la de Misty Mugs: entre las dos son los "Mates y tazas" de la barra de arriba.
export default function SurTeaser({ idioma }: { idioma: Idioma }) {
  const t = TEXTOS[idioma].sur;

  return (
    <section
      id="sur-mates"
      aria-labelledby="titulo-sur-teaser"
      className={`sur lamina solape sur-solape-noche scroll-mt-4 bg-sur-celeste pt-20 text-sur-noche md:pt-28 ${FUENTES_SUR}`}
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 pb-16 sm:px-6 md:grid-cols-[1.15fr_0.85fr] md:gap-16 md:pb-24">
        <div>
          <p className="etiqueta mb-5 text-sur-noche/70">{t.teaser.etiqueta}</p>
          <h2 id="titulo-sur-teaser">
            <SurFirma nombre={t.nombre} className="text-[20px] min-[400px]:text-[24px] md:text-[30px]" />
          </h2>
          <p className="sur-frase reveal mt-7">
            {t.teaser.frase.map((linea, i) => (
              <span key={linea} className="block">
                {linea}
                {i < t.teaser.frase.length - 1 ? " " : ""}
              </span>
            ))}
          </p>
          <p className="sur-bajada reveal mt-4 max-w-md">{t.teaser.texto}</p>
          <a href={RUTA_SUR[idioma]} className="boton mt-8 bg-sur-noche text-sur-crema hover:bg-sur-medio">
            {t.teaser.entrar} <span aria-hidden="true">&nbsp;→</span>
          </a>
        </div>
        <a href={RUTA_SUR[idioma]} tabIndex={-1} aria-hidden="true" className="reveal block">
          <SurSello className="mx-auto h-auto w-56 sm:w-64 md:w-full md:max-w-[26rem]" />
        </a>
      </div>
      <div className="bg-sur-noche py-4 md:py-6">
        <SurGuarda tono="noche" />
      </div>
    </section>
  );
}
