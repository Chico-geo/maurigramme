-- The inbox is accessible to database administrators only. The public API
-- has a single insert operation protected by a separate server credential.
create schema maurigramme_private;
revoke all on schema maurigramme_private from public, anon, authenticated;
create table maurigramme_private.write_key (
  singleton boolean primary key default true check (singleton),
  digest bytea not null
);
create table maurigramme_private.enquiries (
  receipt uuid primary key,
  received_at timestamptz not null default now(),
  details jsonb not null check (jsonb_typeof(details)='object' and octet_length(details::text)<24000),
  attachment_name text,
  attachment bytea check (octet_length(attachment)<=2097152)
);
create table maurigramme_private.attempts (
  bucket text primary key,
  expires_at timestamptz not null,
  hits integer not null
);
alter table maurigramme_private.write_key enable row level security;
alter table maurigramme_private.enquiries enable row level security;
alter table maurigramme_private.attempts enable row level security;
revoke all on all tables in schema maurigramme_private from public,anon,authenticated;
create function public.maurigramme_receive(ticket uuid, bucket_key text, record_data jsonb, file_name text, file_data text)
returns text language plpgsql security definer set search_path = '' as $$
declare
  hits_now integer;
  supplied text := current_setting('request.headers', true)::jsonb ->> 'x-mg-write';
begin
  if supplied is null or not exists (
    select 1 from maurigramme_private.write_key where digest=sha256(convert_to(supplied,'UTF8'))
  ) then raise exception 'unauthorized' using errcode='42501'; end if;
  if bucket_key is null or bucket_key !~ '^[a-f0-9]{64}$' then raise exception 'invalid bucket'; end if;
  delete from maurigramme_private.attempts where expires_at <= now();
  insert into maurigramme_private.attempts as a(bucket,expires_at,hits)
  values(bucket_key,now()+interval '10 minutes',1)
  on conflict(bucket) do update set hits=a.hits+1 returning hits into hits_now;
  if hits_now > 8 then return 'limited'; end if;
  insert into maurigramme_private.enquiries(receipt,details,attachment_name,attachment)
  values(ticket,record_data,file_name,decode(file_data,'base64'))
  on conflict(receipt) do nothing;
  return ticket::text;
end $$;
revoke all on function public.maurigramme_receive(uuid,text,jsonb,text,text) from public,authenticated;
grant execute on function public.maurigramme_receive(uuid,text,jsonb,text,text) to anon;
notify pgrst, 'reload schema';
