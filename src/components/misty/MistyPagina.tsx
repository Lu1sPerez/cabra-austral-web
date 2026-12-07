import type { CSSProperties } from "react";
import Header from "../Header";
import Footer from "../Footer";
import Reveal from "../Reveal";
import EstadoAbierto from "../EstadoAbierto";
import { Cabra, TextoMarca } from "../Logo";
import MistyTitulo from "./MistyTitulo";
import Vitrina from "./Vitrina";
import { MistyDibujo, MistyPalabra } from "./MistyLogo";
import { FUENTES_MISTY } from "./fuentes";
import { LINKS, NEGOCIO } from "@/lib/negocio";
import type { Taza } from "@/lib/tazas";
import { RUTA, type Idioma } from "@/i18n/idiomas";
import { TEXTOS } from "@/i18n/textos";

// Misty Mugs: la ventanilla de tazas de Cabra Austral (página /misty-mugs y /en/misty-mugs).
// Por dentro usa la identidad de Misty Mugs (colores, letra redonda, la nube);
// el marco es el de Cabra Austral: la misma barra de arriba, las láminas que suben y el mismo pie.

const orden = (i: number) => ({ ["--i" as string]: i }) as CSSProperties;

export default function MistyPagina({ idioma, tazas }: { idioma: Idioma; tazas: Taza[] }) {
  const t = TEXTOS[idioma].misty;

  return (
    <>
      <Header idioma={idioma} pagina="misty" />
      <main id="contenido" className={`misty ${FUENTES_MISTY}`}>
        {/* Portada: 60 % azul niebla, como pide la base de marca */}
        <section id="inicio" aria-labelledby="titulo-misty" className="relative overflow-hidden bg-misty-azul pb-[calc(var(--radio-lamina)+3.5rem)] pt-28 text-misty-tinta md:pb-[calc(var(--radio-lamina)+5rem)] md:pt-36">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 md:grid-cols-[1.15fr_0.85fr] md:gap-12">
            <div>
              <p className="entra etiqueta text-misty-tinta/70" style={orden(0)}>
                {t.portada.etiqueta}
              </p>
              <h1 id="titulo-misty" className="entra mt-5" style={orden(1)}>
                <span className="sr-only">{t.nombre}</span>
                <span className="flex items-center gap-2" aria-hidden="true">
                  <Cabra className="h-8 w-auto md:h-10" />
                  <TextoMarca className="h-6 w-auto md:h-7" />
                  <span className="font-redonda text-3xl font-semibold leading-none md:text-4xl">×</span>
                </span>
                <MistyPalabra className="mt-4 block h-auto w-full max-w-[42rem]" />
              </h1>
              <p className="entra misty-frase mt-7" style={orden(2)}>
                {t.portada.frase}
              </p>
              <p className="entra misty-bajada mt-4 max-w-md" style={orden(3)}>
                {t.portada.bajada}
              </p>
              <div className="entra mt-8 flex flex-wrap gap-3" style={orden(4)}>
                <a href="#tazas" className="boton bg-misty-tinta text-misty-nube hover:bg-pizarra">
                  {t.portada.verTazas}
                </a>
                <a
                  href={LINKS.whatsapp(t.visita.mensaje)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="boton border-2 border-misty-tinta hover:bg-misty-tinta hover:text-misty-nube"
                >
                  {t.portada.whatsapp}
                </a>
              </div>
            </div>
            <div className="entra order-first md:order-last" style={orden(1)}>
              <MistyDibujo className="misty-flota mx-auto h-auto w-40 sm:w-52 md:w-full md:max-w-[24rem]" />
            </div>
          </div>
        </section>

        <Vitrina idioma={idioma} tazas={tazas} />

        {/* Cuidados: durazno */}
        <section id="cuidados" aria-labelledby="titulo-cuidados" className="lamina solape bg-misty-durazno pb-20 pt-20 text-misty-tinta md:pb-28 md:pt-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <p className="etiqueta mb-4 text-misty-tinta/70">{t.cuidados.etiqueta}</p>
            <MistyTitulo id="titulo-cuidados" lineas={t.cuidados.titulo} />
            <p className="misty-bajada reveal mt-6 max-w-xl">{t.cuidados.bajada}</p>
            <ol className="mt-10 grid gap-3 md:mt-14 md:grid-cols-3 md:gap-4">
              {t.cuidados.gestos.map((g, i) => (
                <li key={g.titulo} className="reveal rounded-[22px] bg-misty-nube p-6 md:rounded-[28px] md:p-8" style={orden(i)}>
                  <span className="misty-numero" aria-hidden="true">
                    {i + 1}
                  </span>
                  <h3 className="mt-5 font-redonda text-2xl font-semibold leading-tight">{g.titulo}</h3>
                  <p className="mt-2">{g.texto}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Dónde encontrarlas: rosa */}
        <section id="visita" aria-labelledby="titulo-visita" className="lamina solape bg-misty-rosa pb-20 pt-20 text-misty-tinta md:pb-28 md:pt-28">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 md:grid-cols-2 md:items-center md:gap-16">
            <div>
              <p className="etiqueta mb-4 text-misty-tinta/70">{t.visita.etiqueta}</p>
              <blockquote>
                <p id="titulo-visita" className="misty-titulo misty-cita reveal">
                  {t.visita.frase}
                </p>
                <footer className="mt-4 flex items-center gap-3 font-redonda text-xl font-semibold">
                  <MistyDibujo className="h-auto w-10" />
                  {t.visita.firma}
                </footer>
              </blockquote>
            </div>
            <div className="reveal rounded-[22px] bg-misty-nube p-6 md:rounded-[28px] md:p-9">
              <p className="misty-bajada">{t.visita.texto}</p>
              <address className="mt-6 not-italic">
                <span className="block font-redonda text-4xl font-semibold leading-none md:text-5xl">{NEGOCIO.direccion}</span>
                <span className="mt-2 block">
                  {NEGOCIO.localidad}, {NEGOCIO.provincia}
                </span>
              </address>
              <div className="mt-4">
                <EstadoAbierto idioma={idioma} />
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={LINKS.comoLlegar} target="_blank" rel="noopener noreferrer" className="boton bg-misty-tinta text-misty-nube hover:bg-pizarra">
                  {t.visita.comoLlegar}
                </a>
                <a
                  href={LINKS.whatsapp(t.visita.mensaje)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="boton border-2 border-misty-tinta hover:bg-misty-tinta hover:text-misty-nube"
                >
                  {t.visita.whatsapp}
                </a>
              </div>
              <a href={RUTA[idioma]} className="enlace-subrayado mt-7 inline-block text-sm font-bold">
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
