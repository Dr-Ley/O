-- Version 20261231_platform
-- Safe to rerun. Preserves existing safari_packages ids and slugs.
-- Run after schema.sql and forms.sql.
-- Private rates, supplier contacts, and quotations are not granted to anon.

create table if not exists public.schema_migrations (
  version text primary key,
  applied_at timestamptz not null default now()
);

create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique,
  kind text not null,
  status text not null default 'new' check (status in ('new', 'contacted', 'quoted', 'follow-up', 'converted', 'lost')),
  fields jsonb not null default '{}'::jsonb,
  source_url text,
  utm jsonb,
  privacy_version text,
  privacy_accepted_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.accommodation_partners (
  id text primary key,
  slug text not null unique,
  partner jsonb not null,
  status text not null default 'active',
  updated_at timestamptz not null default now()
);

create table if not exists public.accommodation_public_rates (
  id text primary key,
  property_id text not null references public.accommodation_partners (id) on delete cascade,
  rate jsonb not null,
  valid_from date not null,
  valid_until date not null,
  publication_status text not null default 'public' check (publication_status = 'public')
);

create table if not exists public.accommodation_private_rates (
  id text primary key,
  property_id text not null,
  rate jsonb not null,
  valid_from date,
  valid_until date,
  rate_type text not null check (rate_type in ('sto', 'contract', 'net')),
  updated_at timestamptz not null default now()
);

create table if not exists public.quotations (
  id uuid primary key default gen_random_uuid(),
  enquiry_id uuid references public.enquiries (id) on delete set null,
  status text not null default 'draft',
  currency text not null default 'USD',
  fx_rate numeric,
  fx_recorded_on date,
  valid_until date,
  payload jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.quotation_revisions (
  id uuid primary key default gen_random_uuid(),
  quotation_id uuid not null references public.quotations (id) on delete cascade,
  revision integer not null,
  payload jsonb not null,
  created_at timestamptz not null default now(),
  unique (quotation_id, revision)
);

create table if not exists public.analytics_events (
  id uuid primary key default gen_random_uuid(),
  event_name text not null,
  path text,
  payload jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

alter table public.enquiries enable row level security;
alter table public.accommodation_partners enable row level security;
alter table public.accommodation_public_rates enable row level security;
alter table public.accommodation_private_rates enable row level security;
alter table public.quotations enable row level security;
alter table public.quotation_revisions enable row level security;
alter table public.analytics_events enable row level security;

revoke all on public.enquiries from anon, authenticated;
revoke all on public.accommodation_partners from anon, authenticated;
revoke all on public.accommodation_public_rates from anon, authenticated;
revoke all on public.accommodation_private_rates from anon, authenticated;
revoke all on public.quotations from anon, authenticated;
revoke all on public.quotation_revisions from anon, authenticated;
revoke all on public.analytics_events from anon, authenticated;

grant select on public.accommodation_partners to anon, authenticated;
grant select on public.accommodation_public_rates to anon, authenticated;

drop policy if exists partners_public_select on public.accommodation_partners;
create policy partners_public_select on public.accommodation_partners
  for select to anon, authenticated
  using (status = 'active');

drop policy if exists public_rates_select on public.accommodation_public_rates;
create policy public_rates_select on public.accommodation_public_rates
  for select to anon, authenticated
  using (
    publication_status = 'public'
    and valid_until >= current_date
    and valid_from <= current_date
  );

create or replace function public.submit_enquiry(p_kind text, p_fields jsonb)
returns text
language plpgsql
security definer
set search_path = public
as $$
declare
  new_reference text;
begin
  if p_kind is null or char_length(p_kind) = 0 then
    raise exception 'Unknown form';
  end if;
  new_reference := 'AHA-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 8));
  insert into public.enquiries (reference, kind, fields, source_url, utm, privacy_version, privacy_accepted_at)
  values (
    new_reference,
    p_kind,
    coalesce(p_fields, '{}'::jsonb),
    nullif(p_fields->>'sourceUrl', ''),
    case when p_fields ? 'utm' then p_fields->'utm' else null end,
    nullif(p_fields->>'privacyVersion', ''),
    case when coalesce((p_fields->>'privacyAccepted')::boolean, false) then now() else null end
  );
  begin
    perform public.submit_form(p_kind, p_fields);
  exception
    when others then
      null;
  end;
  return new_reference;
end;
$$;

create or replace function public.admin_list_enquiries(p_token text)
returns setof public.enquiries
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.admin_session_valid(p_token) then
    raise exception 'Not signed in';
  end if;
  return query select * from public.enquiries order by created_at desc;
end;
$$;

create or replace function public.admin_update_enquiry(p_token text, p_id uuid, p_status text)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.admin_session_valid(p_token) then
    raise exception 'Not signed in';
  end if;
  if p_status not in ('new', 'contacted', 'quoted', 'follow-up', 'converted', 'lost') then
    raise exception 'Unknown status';
  end if;
  update public.enquiries set status = p_status, updated_at = now() where id = p_id;
end;
$$;

create or replace function public.admin_list_private_rates(p_token text)
returns setof public.accommodation_private_rates
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.admin_session_valid(p_token) then
    raise exception 'Not signed in';
  end if;
  return query select * from public.accommodation_private_rates order by property_id;
end;
$$;

create or replace function public.admin_save_quotation(p_token text, p_enquiry_id uuid, p_payload jsonb, p_valid_until date, p_fx_rate numeric, p_fx_recorded_on date)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  quote_id uuid;
  next_revision integer;
begin
  if not public.admin_session_valid(p_token) then
    raise exception 'Not signed in';
  end if;
  insert into public.quotations (enquiry_id, payload, valid_until, fx_rate, fx_recorded_on, status)
  values (p_enquiry_id, coalesce(p_payload, '{}'::jsonb), p_valid_until, p_fx_rate, p_fx_recorded_on, 'draft')
  returning id into quote_id;
  insert into public.quotation_revisions (quotation_id, revision, payload)
  values (quote_id, 1, coalesce(p_payload, '{}'::jsonb));
  if p_enquiry_id is not null then
    update public.enquiries set status = 'quoted', updated_at = now() where id = p_enquiry_id;
  end if;
  return quote_id;
end;
$$;

create or replace function public.admin_revise_quotation(p_token text, p_id uuid, p_payload jsonb, p_valid_until date)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  next_revision integer;
begin
  if not public.admin_session_valid(p_token) then
    raise exception 'Not signed in';
  end if;
  select coalesce(max(revision), 0) + 1 into next_revision from public.quotation_revisions where quotation_id = p_id;
  update public.quotations
    set payload = coalesce(p_payload, payload),
        valid_until = coalesce(p_valid_until, valid_until),
        updated_at = now()
    where id = p_id;
  insert into public.quotation_revisions (quotation_id, revision, payload)
  values (p_id, next_revision, coalesce(p_payload, '{}'::jsonb));
end;
$$;

create or replace function public.admin_list_quotations(p_token text)
returns setof public.quotations
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.admin_session_valid(p_token) then
    raise exception 'Not signed in';
  end if;
  return query select * from public.quotations order by created_at desc;
end;
$$;

create or replace function public.record_analytics_event(p_event text, p_path text, p_payload jsonb)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if p_event is null or char_length(p_event) = 0 then
    return;
  end if;
  insert into public.analytics_events (event_name, path, payload)
  values (p_event, p_path, coalesce(p_payload, '{}'::jsonb));
end;
$$;

revoke all on function public.submit_enquiry(text, jsonb) from public;
revoke all on function public.admin_list_enquiries(text) from public;
revoke all on function public.admin_update_enquiry(text, uuid, text) from public;
revoke all on function public.admin_list_private_rates(text) from public;
revoke all on function public.admin_save_quotation(text, uuid, jsonb, date, numeric, date) from public;
revoke all on function public.admin_revise_quotation(text, uuid, jsonb, date) from public;
revoke all on function public.admin_list_quotations(text) from public;
revoke all on function public.record_analytics_event(text, text, jsonb) from public;

grant execute on function public.submit_enquiry(text, jsonb) to anon, authenticated;
grant execute on function public.admin_list_enquiries(text) to anon, authenticated;
grant execute on function public.admin_update_enquiry(text, uuid, text) to anon, authenticated;
grant execute on function public.admin_list_private_rates(text) to anon, authenticated;
grant execute on function public.admin_save_quotation(text, uuid, jsonb, date, numeric, date) to anon, authenticated;
grant execute on function public.admin_revise_quotation(text, uuid, jsonb, date) to anon, authenticated;
grant execute on function public.admin_list_quotations(text) to anon, authenticated;
grant execute on function public.record_analytics_event(text, text, jsonb) to anon, authenticated;

insert into public.schema_migrations (version)
values ('20261231_platform')
on conflict (version) do nothing;
