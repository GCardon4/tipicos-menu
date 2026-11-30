-- El acceso al panel ahora depende de las tablas profiles/roles (no de app_metadata).
-- Un usuario es admin si su fila en profiles (profiles.id = auth.users.id)
-- apunta a un rol con name = 'admin'.
-- Ejecutar en Supabase > SQL Editor (o con `supabase db push`).

-- security definer: lee profiles/roles aunque sus políticas RLS no permitan leerlas.
-- Las políticas de restaurant_tables y service_requests ya usan esta función,
-- así que la base de datos y la app quedan sincronizadas.
create or replace function public.is_admin()
returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1
    from public.profiles p
    join public.roles r on r.id = p.role_id
    where p.id = (select auth.uid())
      and r.name = 'admin'
  )
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to authenticated;

-- Dar acceso a un usuario (reemplaza el correo):
--
--   update public.profiles
--   set role_id = (select id from public.roles where name = 'admin')
--   where id = (select id from auth.users where email = 'admin@tu-dominio.com');
