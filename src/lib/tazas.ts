import { slugTaza } from "@/lib/misty";

// Las tazas de Misty Mugs salen del POS, de la categoría "Tazas". Nunca se leen precios ni costos.
//
// 1) Primero se usa get_public_tazas() (supabase/get_public_tazas.sql): devuelve solo las tazas con stock,
//    así que cuando una se vende y su stock llega a 0, desaparece sola de la web.
// 2) Si esa función todavía no está creada en Supabase, se usa get_public_menu() (la del menú)
//    y se toman los productos de la categoría "Tazas". En ese caso una taza vendida sigue apareciendo
//    hasta que la desactives en el POS.

export type Taza = { nombre: string; slug: string };
export type Tazas = { tazas: Taza[]; enVivo: boolean };

const sinTildes = (t: string) =>
  t
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .trim();

async function llamar(url: string, clave: string, funcion: string): Promise<unknown[] | null> {
  try {
    const res = await fetch(`${url.replace(/\/+$/, "")}/rest/v1/rpc/${funcion}`, {
      method: "POST",
      headers: {
        apikey: clave,
        Authorization: `Bearer ${clave}`,
        "Content-Type": "application/json",
      },
      body: "{}",
      cache: "no-store", // siempre lo último del POS
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      console.error(`Tazas: ${funcion} respondió ${res.status}`);
      return null;
    }
    const filas = await res.json().catch(() => null);
    return Array.isArray(filas) ? filas : null;
  } catch (error) {
    console.error(`Tazas: no se pudo llamar a ${funcion} →`, error instanceof Error ? error.message : error);
    return null;
  }
}

export async function obtenerTazas(): Promise<Tazas> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const clave = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();
  if (!url || !clave) return { tazas: [], enVivo: false };

  let nombres: string[] | null = null;

  const propias = await llamar(url, clave, "get_public_tazas");
  if (propias) {
    nombres = propias.map((f) => String((f as { name?: unknown }).name ?? ""));
  } else {
    const menu = await llamar(url, clave, "get_public_menu");
    if (menu) {
      nombres = menu
        .map((f) => f as { category?: unknown; name?: unknown })
        .filter((f) => /^taza/.test(sinTildes(String(f.category ?? ""))))
        .map((f) => String(f.name ?? ""));
    }
  }

  if (!nombres) return { tazas: [], enVivo: false };

  const vistos = new Set<string>();
  const tazas: Taza[] = [];
  for (const crudo of nombres) {
    const nombre = crudo.trim();
    const slug = slugTaza(nombre);
    if (!nombre || !slug || vistos.has(slug)) continue;
    vistos.add(slug);
    tazas.push({ nombre, slug });
  }
  return { tazas, enVivo: true };
}
