import Image from "next/image";
import MistyTitulo from "./MistyTitulo";
import { MistyDibujo } from "./MistyLogo";
import { DAMERO, MISTY_COLORES } from "@/lib/misty";
import { foto } from "@/lib/fotos";
import { LINKS } from "@/lib/negocio";
import type { Taza } from "@/lib/tazas";
import type { Idioma } from "@/i18n/idiomas";
import { TEXTOS } from "@/i18n/textos";

// "Las tazas": la grilla de la ventanilla, en damero de colores como el Instagram de Misty Mugs.
// Las tazas salen de la categoría "Tazas" del POS (ver src/lib/tazas.ts). Sin precios.
// Si la taza tiene foto en public/fotos/misty-mugs/<nombre>.jpg se muestra la foto;
// si no, una taza dibujada sobre su color.

export default function Vitrina({ idioma, tazas }: { idioma: Idioma; tazas: Taza[] }) {
  const t = TEXTOS[idioma].misty.tazas;

  return (
    <section id="tazas" aria-labelledby="titulo-tazas" className="lamina solape scroll-mt-4 bg-papel pb-20 pt-20 md:pb-28 md:pt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-6 md:grid-cols-[1fr_minmax(0,24rem)] md:items-end md:gap-16">
          <div>
            <p className="etiqueta mb-4 text-piedra">{t.etiqueta}</p>
            <MistyTitulo id="titulo-tazas" lineas={t.titulo} />
          </div>
          <p className="misty-bajada reveal md:pb-3">{t.bajada}</p>
        </div>

        {tazas.length > 0 ? (
          <ul className="mt-10 grid grid-cols-2 gap-x-3 gap-y-9 md:mt-14 md:grid-cols-3 md:gap-x-5 md:gap-y-12">
            {tazas.map((taza, i) => {
              const colores = DAMERO[i % DAMERO.length];
              // La nube aparece cada tanto, nunca sobre el fondo blanco nube (se perdería)
              const conNube = i % 3 === 1 && colores.fondo !== MISTY_COLORES.nube;
              const src = foto(`misty-mugs/${taza.slug}`);
              return (
                <li key={taza.slug}>
                  <figure>
                    <div className="misty-tarjeta" style={{ backgroundColor: colores.fondo }}>
                      {src ? (
                        <Image
                          src={src}
                          alt={t.foto(taza.nombre)}
                          fill
                          sizes="(min-width: 768px) 33vw, 50vw"
                          className="object-cover"
                        />
                      ) : (
                        <div role="img" aria-label={t.dibujo(taza.nombre)} className="absolute inset-0">
                          <MistyDibujo
                            relleno={colores.taza}
                            nube={conNube}
                            className={`absolute left-1/2 top-1/2 h-auto -translate-x-1/2 -translate-y-1/2 ${
                              conNube ? "w-[52%]" : "w-[58%]"
                            }`}
                          />
                        </div>
                      )}
                    </div>
                    <figcaption className="mt-3 md:mt-4">
                      <span className="block font-redonda text-lg font-semibold leading-tight md:text-2xl">{taza.nombre}</span>
                      <a
                        href={LINKS.whatsapp(t.mensaje(taza.nombre))}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="enlace-subrayado mt-1.5 inline-block text-sm font-bold"
                      >
                        {t.consultar}
                        <span className="sr-only">{t.consultarPor(taza.nombre)}</span>
                      </a>
                    </figcaption>
                  </figure>
                </li>
              );
            })}
          </ul>
        ) : (
          // Sin tazas a la venta (o sin conexión con el POS): la nube avisa, sin dejar la sección vacía
          <div className="mt-10 flex flex-col items-start gap-6 rounded-[28px] bg-misty-azul p-8 md:mt-14 md:flex-row md:items-center md:gap-10 md:p-12">
            <MistyDibujo className="misty-flota h-auto w-28 shrink-0 md:w-36" />
            <div>
              <p className="font-redonda text-2xl font-semibold leading-tight md:text-4xl">{t.vacia}</p>
              <p className="mt-2 text-base">{t.vaciaTexto}</p>
              <a
                href={LINKS.whatsapp(t.vaciaMensaje)}
                target="_blank"
                rel="noopener noreferrer"
                className="boton mt-5 bg-misty-tinta text-misty-nube hover:bg-pizarra"
              >
                WhatsApp
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
