-- Lets the public site know which partner stays exist, including disabled ones,
-- without exposing draft stay details.

create or replace function public.public_stay_index()
returns table (slug text, status text)
language sql
security definer
set search_path = public
as $$
  select accommodation_partners.slug, accommodation_partners.status
  from public.accommodation_partners;
$$;

revoke all on function public.public_stay_index() from public;
grant execute on function public.public_stay_index() to anon, authenticated;

insert into public.schema_migrations (version)
values ('20270102_stay_index')
on conflict (version) do nothing;
