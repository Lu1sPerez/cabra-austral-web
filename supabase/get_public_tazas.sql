-- ============================================================
-- Tazas de Misty Mugs para la web (página /misty-mugs)
-- Pegar completo en Supabase → SQL Editor → New query → Run.
-- Se puede correr más de una vez sin problema.
--
-- Qué hace:
--   • Devuelve SOLO el nombre de las tazas que están a la venta: productos activos
--     de la categoría "Tazas" (o cualquiera que empiece con "Taza") con stock mayor a 0
--     o sin stock cargado. Cuando una taza se vende y su stock llega a 0, desaparece de la web.
--   • NO devuelve precios, costos ni stock, y NO abre la tabla products al público.
--   • Las más nuevas primero.
-- ============================================================

drop function if exists public.get_public_tazas();

create function public.get_public_tazas()
returns table (name text)
language sql
stable
security definer
set search_path = public
as $$
  select p.name::text as name
  from public.products p
  join public.categories c on c.id = p.category_id
  where c.name ilike 'taza%'
    and coalesce(p.is_active, true) = true
    and (p.stock is null or p.stock > 0)
  order by p.created_at desc nulls last, p.name;
$$;

revoke all on function public.get_public_tazas() from public;
grant execute on function public.get_public_tazas() to anon, authenticated;

notify pgrst, 'reload schema';

-- Prueba rápida (debería listar solo nombres de tazas):
-- select * from public.get_public_tazas();
