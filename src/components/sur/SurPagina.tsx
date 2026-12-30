import type { CSSProperties } from "react";
import Header from "../Header";
import Footer from "../Footer";
import Reveal from "../Reveal";
import EstadoAbierto from "../EstadoAbierto";
import SurTitulo from "./SurTitulo";
import SurVitrina from "./SurVitrina";
import { SurFirma, SurGuarda, SurMoldes, SurSello } from "./SurMarca";
import { FUENTES_SUR } from "./fuentes";
import { LINKS, NEGOCIO } from "@/lib/negocio";
import { INSTAGRAM_SUR, LINK_INSTAGRAM_SUR } from "@/lib/sur";
import type { Grupo } from "@/lib/mates";
import { RUTA, type Idioma } from "@/i18n/idiomas";
import { TEXTOS } from "@/i18n/textos";

// Sur Mates: la matera de Cabra Austral (página /sur-mates y /en/sur-mates).
// Por dentro usa la identidad de Sur Mates (azul noche, crema y celeste, la letra del sello, la guarda de hojas);
// el marco es el de Cabra Austral: la misma barra de arriba, las láminas que suben y el mismo pie.

const orden = (i: number) => ({ ["--i" as string]: i }) as CSSProperties;

export default function SurPagina({ idioma, grupos }: { idioma: Idioma; grupos: Grupo[] }) {
  const t = TEXTOS[idioma].sur;

  return (
    <>
      <Header idioma={idioma} pagina="sur" />
      <main id="contenido" className={`sur ${FUENTES_SUR}`}>
        <SurMoldes />

        {/* Portada: celeste, como los posteos, con el sello y la guarda de hojas abajo */}
        <section id="inicio" aria-labelledby="titulo-sur" className="relative overflow-hidden bg-sur-celeste pt-24 text-sur-noche md:pt-32">
          <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 pb-12 sm:px-6 md:grid-cols-[1.2fr_0.8fr] md:gap-12 md:pb-20">
            <div>
              <div className="entra" style={orden(0)}>
                <SurFirma nombre={t.nombre} className="text-[19px] min-[400px]:text-[22px] md:text-[26px]" />
              </div>
              <h1 id="titulo-sur" className="sur-portada mt-6 md:mt-8">
                <span className="sr-only">Sur Mates: </span>
                {t.portada.titulo.map((linea, i) => (
                  <span key={linea} className="entra block" style={orden(i + 1)}>
                    {linea}
                    {i < t.portada.titulo.length - 1 ? " " : ""}
                  </span>
                ))}
              </h1>
              <p className="entra sur-rubro mt-6" style={orden(3)}>
                {t.portada.rubro}
              </p>
              <p className="entra sur-bajada mt-3 max-w-md" style={orden(4)}>
                {t.portada.bajada}
              </p>
              <div className="entra mt-8 flex flex-wrap gap-3" style={orden(5)}>
                <a href="#mates" className="boton bg-sur-noche text-sur-crema hover:bg-sur-medio">
                  {t.portada.verMates}
                </a>
                <a
                  href={LINKS.whatsapp(t.visita.mensaje)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="boton border-2 border-sur-noche hover:bg-sur-noche hover:text-sur-crema"
                >
                  {t.portada.whatsapp}
                </a>
              </div>
            </div>
            <div className="order-first md:order-last">
              <SurSello titulo={t.sello} className="sur-estampa mx-auto h-auto w-48 sm:w-60 md:w-full md:max-w-[30rem]" />
            </div>
          </div>
          {/* La franja sigue por debajo de la lámina que sube, así sus puntas redondeadas asoman sobre azul */}
          <div className="bg-sur-noche pb-[calc(var(--radio-lamina)+1rem)] pt-4 md:pb-[calc(var(--radio-lamina)+1.5rem)] md:pt-6">
            <SurGuarda tono="noche" />
          </div>
        </section>

        <SurVitrina idioma={idioma} grupos={grupos} />

        {/* Cuidados: azul noche, con los pasos de curado de cada material */}
        <section id="cuidados" aria-labelledby="titulo-cuidados" className="lamina solape bg-sur-noche pt-20 text-sur-crema md:pt-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <p className="etiqueta mb-4 text-sur-celeste">{t.cuidados.etiqueta}</p>
            <SurTitulo id="titulo-cuidados" lineas={t.cuidados.titulo} />
            <p className="sur-bajada reveal mt-6 max-w-xl text-sur-crema/85">{t.cuidados.bajada}</p>

            <div className="mt-12 grid gap-12 md:mt-16 md:grid-cols-2 md:gap-14">
              {t.cuidados.curados.map((curado) => (
                <div key={curado.material} className="reveal border-t-[3px] border-sur-celeste pt-5">
                  <h3 className="sur-material">{curado.material}</h3>
                  <ol className="mt-6 space-y-5">
                    {curado.pasos.map((paso, i) => (
                      <li key={paso} className="flex items-start gap-4">
                        <span className="sur-numero" aria-hidden="true">
                          {i + 1}
                        </span>
                        <span className="pt-1.5 text-[17px] leading-relaxed md:text-lg">{paso}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>

            <div className="reveal mt-14 md:mt-20">
              <h3 className="sur-grupo text-sur-celeste">{t.cuidados.diario.titulo}</h3>
              <ul className="mt-5 grid gap-4 md:grid-cols-3 md:gap-8">
                {t.cuidados.diario.gestos.map((gesto) => (
                  <li key={gesto} className="flex items-start gap-3 text-[17px] leading-snug md:text-lg">
                    <span className="sur-rombo" aria-hidden="true" />
                    {gesto}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-16 pb-8 md:mt-24 md:pb-10">
            <SurGuarda tono="noche" />
          </div>
        </section>

        {/* Dónde encontrarlos: celeste, con la dirección sobre papel crema */}
        <section id="visita" aria-labelledby="titulo-visita" className="lamina solape bg-sur-celeste pb-20 pt-20 text-sur-noche md:pb-28 md:pt-28">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 md:grid-cols-2 md:items-center md:gap-16">
            <div>
              <p className="etiqueta mb-4 text-sur-noche/70">{t.visita.etiqueta}</p>
              <SurTitulo id="titulo-visita" lineas={t.visita.titulo} className="sur-titulo-medio" />
              <p className="sur-bajada reveal mt-6 max-w-md">{t.visita.texto}</p>
            </div>
            <div className="reveal rounded-md bg-sur-crema p-6 md:p-9">
              <address className="not-italic">
                <span className="block font-sello text-4xl leading-none md:text-5xl">{NEGOCIO.direccion}</span>
                <span className="mt-2 block">
                  {NEGOCIO.localidad}, {NEGOCIO.provincia}
                </span>
              </address>
              <div className="mt-4">
                <EstadoAbierto idioma={idioma} />
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={LINKS.comoLlegar} target="_blank" rel="noopener noreferrer" className="boton bg-sur-noche text-sur-crema hover:bg-sur-medio">
                  {t.visita.comoLlegar}
                </a>
                <a
                  href={LINKS.whatsapp(t.visita.mensaje)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="boton border-2 border-sur-noche hover:bg-sur-noche hover:text-sur-crema"
                >
                  {t.visita.whatsapp}
                </a>
              </div>
              <a href={LINK_INSTAGRAM_SUR} target="_blank" rel="noopener noreferrer" className="enlace-subrayado mt-6 inline-block font-bold">
                {t.visita.instagram} · @{INSTAGRAM_SUR}
              </a>
              <a href={RUTA[idioma]} className="enlace-subrayado mt-4 block w-fit text-sm font-bold">
                ← {t.visita.volver}
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer idioma={idioma} />
      <Reveal />
    </>
  );
}
