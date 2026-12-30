import Image from "next/image";
import SurTitulo from "./SurTitulo";
import { SurDibujo } from "./SurMarca";
import { DAMERO_SUR } from "@/lib/sur";
import { foto } from "@/lib/fotos";
import { LINKS } from "@/lib/negocio";
import type { Grupo } from "@/lib/mates";
import type { Idioma } from "@/i18n/idiomas";
import { TEXTOS } from "@/i18n/textos";

// "Los mates": la grilla de la matera, sobre papel crema. Sale de las categorías "Mate" y "Bombillas"
// del POS (ver src/lib/mates.ts), cada una en su bloque. Sin precios.
// Si la pieza tiene foto en public/fotos/sur-mates/<nombre>.jpg se muestra la foto;
// si no, el mate del sello (o su bombilla, en las bombillas) sobre un color de la marca.

export default function SurVitrina({ idioma, grupos }: { idioma: Idioma; grupos: Grupo[] }) {
  const t = TEXTOS[idioma].sur.mates;

  return (
    <section id="mates" aria-labelledby="titulo-mates" className="lamina solape scroll-mt-4 bg-sur-crema pb-20 pt-20 text-sur-noche md:pb-28 md:pt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-6 md:grid-cols-[1fr_minmax(0,24rem)] md:items-end md:gap-16">
          <div>
            <p className="etiqueta mb-4 text-sur-noche/70">{t.etiqueta}</p>
            <SurTitulo id="titulo-mates" lineas={t.titulo} />
          </div>
          <p className="sur-bajada reveal md:pb-3">{t.bajada}</p>
        </div>

        {grupos.length > 0 ? (
          grupos.map((grupo) => (
            <div key={grupo.tipo} className="mt-12 md:mt-16">
              <h3 className="sur-grupo border-t-[3px] border-sur-noche pt-3">
                {t.grupos[grupo.tipo]}
                <span className="ml-2 text-sur-noche/50" aria-hidden="true">
                  {grupo.piezas.length}
                </span>
              </h3>
              <ul className="mt-6 grid grid-cols-2 gap-x-3 gap-y-8 md:mt-8 md:grid-cols-3 md:gap-x-5 md:gap-y-11 lg:grid-cols-4">
                {grupo.piezas.map((pieza, i) => {
                  const fondo = DAMERO_SUR[i % DAMERO_SUR.length];
                  const src = foto(`sur-mates/${pieza.slug}`);
                  return (
                    <li key={pieza.slug}>
                      <figure>
                        <div className="sur-tarjeta" style={{ backgroundColor: fondo }}>
                          {src ? (
                            <Image
                              src={src}
                              alt={t.foto(pieza.nombre)}
                              fill
                              sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                              className="object-cover"
                            />
                          ) : (
                            <div role="img" aria-label={t.dibujo(pieza.nombre)} className="absolute inset-0">
                              <SurDibujo
                                dibujo={grupo.tipo === "bombillas" ? "bombilla" : "mate"}
                                className="absolute left-1/2 top-1/2 h-[66%] w-auto -translate-x-1/2 -translate-y-1/2"
                              />
                            </div>
                          )}
                        </div>
                        <figcaption className="mt-3">
                          <span className="sur-nombre block">{pieza.nombre}</span>
                          <a
                            href={LINKS.whatsapp(t.mensaje(pieza.nombre))}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="enlace-subrayado mt-1.5 inline-block text-sm font-bold"
                          >
                            {t.consultar}
                            <span className="sr-only">{t.consultarPor(pieza.nombre)}</span>
                          </a>
                        </figcaption>
                      </figure>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))
        ) : (
          // Sin nada a la venta (o sin conexión con el POS): el mate avisa, sin dejar la sección vacía
          <div className="mt-10 flex flex-col items-start gap-6 rounded-md bg-sur-celeste p-8 md:mt-14 md:flex-row md:items-center md:gap-10 md:p-12">
            <SurDibujo className="h-36 w-auto shrink-0 md:h-44" />
            <div>
              <p className="sur-titulo sur-titulo-chico">{t.vacia}</p>
              <p className="mt-3">{t.vaciaTexto}</p>
              <a
                href={LINKS.whatsapp(t.vaciaMensaje)}
                target="_blank"
                rel="noopener noreferrer"
                className="boton mt-5 bg-sur-noche text-sur-crema hover:bg-sur-medio"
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
