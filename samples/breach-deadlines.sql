-- Excerpt from RapidAttest (production code and its tests).
--
-- 45 CFR 164.404(b): individuals within 60 days of discovery. 164.408: HHS within the same
-- 60 days for 500 or more individuals, otherwise within 60 days after the end of the calendar
-- year of discovery. 164.406: media within 60 days when more than 500 residents of a state.
-- These are outer limits: notice is due without unreasonable delay.
create or replace function public.breach_deadlines(
  p_discovered_on date,
  p_affected_count integer,
  p_media_required boolean
) returns table (individuals_due date, hhs_due date, media_due date)
language sql immutable
set search_path = ''
as $$
  select
    p_discovered_on + 60,
    case when coalesce(p_affected_count, 0) >= 500 then p_discovered_on + 60
      else make_date(extract(year from p_discovered_on)::integer, 12, 31) + 60 end,
    case when p_media_required then p_discovered_on + 60 end
$$;

-- Tests (pgTAP)
select results_eq(
  $$ select * from public.breach_deadlines('2026-03-10', 20, false) $$,
  $$ values ('2026-05-09'::date, '2027-03-01'::date, null::date) $$,
  'under 500: individuals in 60 days, HHS 60 days after year end');
select results_eq(
  $$ select * from public.breach_deadlines('2026-03-10', 500, true) $$,
  $$ values ('2026-05-09'::date, '2026-05-09'::date, '2026-05-09'::date) $$,
  '500 or more: HHS and media within the same 60 days');
select is((select hhs_due from public.breach_deadlines('2027-06-01', 3, false)), '2028-02-29'::date,
  'the year-end HHS deadline respects leap years');
