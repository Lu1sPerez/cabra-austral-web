-- ============================================================
-- Mates y bombillas de Sur Mates para la web (página /sur-mates)
-- Ya está creada en Supabase. Este archivo queda como copia: si algún día
-- hiciera falta volver a crearla, pegala completa en Supabase → SQL Editor → Run.
-- Se puede correr más de una vez sin problema.
--
-- Qué hace:
--   • Devuelve SOLO la categoría y el nombre de lo que está a la venta: productos activos
--     de las categorías "Mate" y "Bombillas" (o cualquiera que empiece así) con stock
--     mayor a 0 o sin stock cargado. Cuando algo se vende y su stock llega a 0, desaparece de la web.
--   • NO devuelve precios, costos ni stock, y NO abre la tabla products al público.
--   • Ordenado como las categorías del POS y, dentro de cada una, lo más nuevo primero.
-- ============================================================

drop function if exists public.get_public_mates();

create function public.get_public_mates()
returns table (category text, name text)
language sql
stable
security definer
set search_path = public
as $$
  select c.name::text as category, p.name::text as name
  from public.products p
  join public.categories c on c.id = p.category_id
  where (c.name ilike 'mate%' or c.name ilike 'bombill%')
    and coalesce(p.is_active, true) = true
    and (p.stock is null or p.stock > 0)
  order by c.sort_order nulls last, c.name, p.created_at desc nulls last, p.name;
$$;

revoke all on function public.get_public_mates() from public;
grant execute on function public.get_public_mates() to anon, authenticated;

notify pgrst, 'reload schema';

-- Prueba rápida (debería listar solo categoría y nombre):
-- select * from public.get_public_mates();
