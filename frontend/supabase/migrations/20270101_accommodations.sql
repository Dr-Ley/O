-- Version 20270101_accommodations
-- Safe to rerun. Lets a signed-in admin edit partner stays stored as JSON.

create or replace function public.admin_list_stays(p_token text)
returns setof public.accommodation_partners
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.admin_session_valid(p_token) then
    raise exception 'Not signed in';
  end if;
  return query select * from public.accommodation_partners order by slug;
end;
$$;

create or replace function public.stay_upsert(p_token text, p_stay jsonb)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  stay_id text := p_stay->>'id';
  stay_slug text := p_stay->>'slug';
  stay_status text := coalesce(nullif(p_stay->>'status', ''), 'active');
begin
  if not public.admin_session_valid(p_token) then
    raise exception 'Not signed in';
  end if;
  if stay_id is null or char_length(stay_id) = 0 or stay_slug is null or char_length(stay_slug) = 0 then
    raise exception 'A stay needs an id and a web address';
  end if;
  if p_stay->>'name' is null or char_length(trim(p_stay->>'name')) = 0 then
    raise exception 'Add a stay name before saving';
  end if;
  if stay_status not in ('active', 'draft') then
    raise exception 'Unknown stay status';
  end if;
  insert into public.accommodation_partners (id, slug, partner, status, updated_at)
  values (stay_id, stay_slug, p_stay, stay_status, now())
  on conflict (id) do update
    set slug = excluded.slug,
        partner = excluded.partner,
        status = excluded.status,
        updated_at = now();
exception
  when unique_violation then
    raise exception 'Another stay already uses this web address';
end;
$$;

create or replace function public.stay_delete(p_token text, p_id text)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.admin_session_valid(p_token) then
    raise exception 'Not signed in';
  end if;
  delete from public.accommodation_partners where id = p_id;
end;
$$;

revoke all on function public.admin_list_stays(text) from public;
revoke all on function public.stay_upsert(text, jsonb) from public;
revoke all on function public.stay_delete(text, text) from public;

grant execute on function public.admin_list_stays(text) to anon, authenticated;
grant execute on function public.stay_upsert(text, jsonb) to anon, authenticated;
grant execute on function public.stay_delete(text, text) to anon, authenticated;

insert into public.schema_migrations (version)
values ('20270101_accommodations')
on conflict (version) do nothing;
