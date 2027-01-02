# Supabase setup

1. Run `schema.sql`.
2. Run `forms.sql`.
3. Run `migrations/20261231_platform.sql`.

The platform migration is safe to rerun. It does not change existing safari IDs or slugs.

Private contract, STO, and net rates live in `accommodation_private_rates`. Anonymous clients have no grant on that table. Public pages may read only active partners and currently valid public rates.

If the new enquiry RPC is not yet applied, the site still tries `submit_form` so existing forms keep working.
