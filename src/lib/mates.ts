import { slugPieza } from "@/lib/sur";

// Los mates, bombillas y accesorios de Sur Mates salen del POS, de las categorías "Mate" y "Bombillas".
// Nunca se leen precios, costos ni stock.
//
// 1) Primero se usa get_public_mates() (supabase/get_public_mates.sql, ya creada en Supabase):
//    devuelve solo lo que tiene stock, así que cuando algo se vende y su stock llega a 0, desaparece solo de la web.
// 2) Si esa función no respondiera, se usa get_public_menu() (la del menú) y se toman los productos
//    de esas dos categorías. En ese caso algo vendido sigue apareciendo hasta que lo desactives en el POS.

export type Pieza = { nombre: string; slug: string };
/** "mates" es la categoría Mate del POS (mates, yerberas, canastas…); "bombillas", la de Bombillas */
export type TipoGrupo = "mates" | "bombillas";
export type Grupo = { tipo: TipoGrupo; piezas: Pieza[] };
export type Mates = { grupos: Grupo[]; enVivo: boolean };

type Fila = { category?: unknown; name?: unknown };

const sinTildes = (t: string) =>
  t
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();

/** De qué grupo es una categoría del POS, o null si no es de Sur Mates */
function tipoDe(categoria: string): TipoGrupo | null {
  const c = sinTildes(categoria);
  if (c.startsWith("bombill")) return "bombillas";
  if (c.startsWith("mate")) return "mates";
  return null;
}

/** En el POS hay nombres en minúscula ("torpedo cuero avejentado"): se muestra la primera en mayúscula */
const prolijo = (nombre: string) => nombre.charAt(0).toLocaleUpperCase("es") + nombre.slice(1);

async function llamar(url: string, clave: string, funcion: string): Promise<Fila[] | null> {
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
      console.error(`Mates: ${funcion} respondió ${res.status}`);
      return null;
    }
    const filas: unknown = await res.json().catch(() => null);
    return Array.isArray(filas) ? (filas as Fila[]) : null;
  } catch (error) {
    console.error(`Mates: no se pudo llamar a ${funcion} →`, error instanceof Error ? error.message : error);
    return null;
  }
}

export async function obtenerMates(): Promise<Mates> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const clave = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();
  if (!url || !clave) return { grupos: [], enVivo: false };

  const filas = (await llamar(url, clave, "get_public_mates")) ?? (await llamar(url, clave, "get_public_menu"));
  if (!filas) return { grupos: [], enVivo: false };

  // Se respeta el orden que manda el POS (las categorías en su orden, lo más nuevo primero)
  const grupos: Grupo[] = [];
  const vistos = new Set<string>();
  for (const fila of filas) {
    const tipo = tipoDe(String(fila.category ?? ""));
    const nombre = String(fila.name ?? "").trim();
    const slug = slugPieza(nombre);
    if (!tipo || !nombre || !slug || vistos.has(slug)) continue;
    vistos.add(slug);
    let grupo = grupos.find((g) => g.tipo === tipo);
    if (!grupo) {
      grupo = { tipo, piezas: [] };
      grupos.push(grupo);
    }
    grupo.piezas.push({ nombre: prolijo(nombre), slug });
  }
  return { grupos, enVivo: true };
}
