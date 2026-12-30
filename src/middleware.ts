import { NextResponse, type NextRequest } from "next/server";
import { COOKIE_IDIOMA, esIdioma, idiomaPreferido, type Idioma } from "@/i18n/idiomas";

// Idioma de la web: castellano en "/", "/misty-mugs" y "/sur-mates"; inglés en "/en", "/en/misty-mugs" y "/en/sur-mates".
//
// 1) El botón ES / EN agrega "?idioma=en" (o "es"): se guarda la elección en una cookie y se vuelve a la misma
//    dirección sin ese agregado. Desde ahí, la web respeta lo que la persona eligió.
// 2) Si alguien entra a una página en castellano y no eligió nada todavía, se mira el idioma de su celular
//    o computadora (Accept-Language). Si está en inglés (o en otro idioma que no sea castellano), va a la versión en inglés.
//    Google y las vistas previas de WhatsApp no mandan idioma: ven la versión en castellano.
// 3) A cada página le avisa en qué idioma está (encabezado x-idioma), para el <html lang> de src/app/layout.tsx.

const UN_ANIO = 60 * 60 * 24 * 365;

const esIngles = (ruta: string) => ruta === "/en" || ruta.startsWith("/en/");
const versionEnIngles = (ruta: string) => (ruta === "/" ? "/en" : `/en${ruta}`);

export function middleware(req: NextRequest) {
  const { pathname, searchParams } = req.nextUrl;

  // 1) Elección con el botón ES / EN
  const elegido = searchParams.get(COOKIE_IDIOMA);
  if (elegido !== null) {
    const limpia = req.nextUrl.clone();
    limpia.searchParams.delete(COOKIE_IDIOMA);
    const res = NextResponse.redirect(limpia, 307);
    if (esIdioma(elegido)) {
      res.cookies.set(COOKIE_IDIOMA, elegido, { path: "/", maxAge: UN_ANIO, sameSite: "lax" });
    }
    return res;
  }

  const ingles = esIngles(pathname);

  // 2) Primera visita a una página en castellano desde un dispositivo en otro idioma
  if (!ingles) {
    const guardado = req.cookies.get(COOKIE_IDIOMA)?.value;
    const idioma: Idioma = esIdioma(guardado) ? guardado : idiomaPreferido(req.headers.get("accept-language"));
    if (idioma === "en") {
      const destino = req.nextUrl.clone();
      destino.pathname = versionEnIngles(pathname);
      const res = NextResponse.redirect(destino, 307);
      res.headers.set("Vary", "Accept-Language, Cookie");
      return res;
    }
  }

  // 3) El idioma de la página, para el layout
  const encabezados = new Headers(req.headers);
  encabezados.set("x-idioma", ingles ? "en" : "es");
  const res = NextResponse.next({ request: { headers: encabezados } });
  res.headers.set("Vary", "Accept-Language, Cookie");
  return res;
}

// Solo las páginas que existen en los dos idiomas (no las imágenes, ni /estado-menu, ni archivos internos)
export const config = {
  matcher: ["/", "/misty-mugs", "/sur-mates", "/en", "/en/:path*"],
};
