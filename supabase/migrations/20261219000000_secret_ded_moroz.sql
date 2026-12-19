create table public.participants (
  name text primary key,
  email text not null unique check (email = lower(email)),
  receiver text references public.participants (name)
);

alter table public.participants enable row level security;

insert into public.participants (name, email) values
  ('Michael', 'michael@change.me'),
  ('Amit', 'amit@change.me'),
  ('Nathan', 'nathan@change.me'),
  ('Kaya', 'kaya@change.me'),
  ('Lera', 'lera@change.me'),
  ('Nika', 'nika@change.me'),
  ('Shawn', 'shawn@change.me'),
  ('Shahaf', 'shahaf@change.me'),
  ('Noah', 'noah@change.me');

create function public.draw()
returns void
language plpgsql
set search_path = public
as $$
declare
  givers text[];
  receivers text[];
begin
  select array_agg(name) into givers from participants;

  loop
    select array_agg(g order by random()) into receivers from unnest(givers) g;
    exit when not exists (select 1 from unnest(givers, receivers) t(g, r) where t.g = t.r);
  end loop;

  update participants p
  set receiver = t.r
  from unnest(givers, receivers) t(g, r)
  where p.name = t.g;
end;
$$;

create function public.my_assignment()
returns json
language sql
stable
security definer
set search_path = public
as $$
  select json_build_object('name', name, 'receiver', receiver)
  from participants
  where email = lower(auth.jwt() ->> 'email')
    and auth.jwt() -> 'app_metadata' ->> 'provider' = 'google';
$$;

revoke execute on function public.draw(), public.my_assignment() from public, anon, authenticated;
grant execute on function public.my_assignment() to authenticated;

select public.draw();
