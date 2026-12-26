-- ===========================================================================
-- Eng. Sureshkumar — portfolio content schema (Supabase / PostgreSQL)
-- ===========================================================================
-- Run this once in the Supabase SQL editor. It is written to be idempotent.
--
-- Design notes
--   • Every content table is readable by anonymous visitors only when
--     `published = true` (enforced with Row Level Security).
--   • `contact_messages` accepts INSERTs from the browser and exposes no rows
--     to anonymous visitors; read messages in the Supabase dashboard.
--   • Column names are snake_case. The frontend camelises rows automatically
--     (src/services/content.ts), so `display_date` becomes `displayDate`.
--   • Never expose the service-role key in the Vite frontend. The anon key is
--     safe precisely because RLS is enabled below.
-- ===========================================================================

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------------------
-- Content tables
-- ---------------------------------------------------------------------------

create table if not exists public.qualifications (
  id            text primary key,
  qualification text not null,
  institution   text not null,
  period        text not null,
  description   text not null default '',
  document_url  text,
  document_label text not null default '',
  status        text,
  sort_order    integer not null default 0,
  published     boolean not null default true,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

create table if not exists public.research_papers (
  slug              text primary key,
  title             text not null,
  short_description text not null default '',
  abstract          text not null default '',
  objectives        text[] not null default '{}',
  methodology       text[] not null default '{}',
  findings          text[] not null default '{}',
  keywords          text[] not null default '{}',
  date              text not null default '',
  display_date      text not null default '',
  status            text not null default 'Draft',
  cover             text not null default '',
  area              text not null default '',
  pdf_url           text,
  external_url      text,
  featured          boolean not null default false,
  sort_order        integer not null default 0,
  published         boolean not null default true,
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now()
);

create table if not exists public.publications (
  id           text primary key,
  title        text not null,
  abstract     text not null default '',
  authors      text[] not null default '{}',
  date         text not null default '',
  display_date text not null default '',
  venue        text not null default '',
  status       text not null default 'Manuscript in preparation',
  pdf_url      text,
  external_url text,
  sort_order   integer not null default 0,
  published    boolean not null default true,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

create table if not exists public.academic_documents (
  id           text primary key,
  title        text not null,
  category     text not null,
  issued_by    text not null default '',
  date         text not null default '',
  description  text not null default '',
  file_url     text,
  external_url text,
  file_label   text not null default '',
  sort_order   integer not null default 0,
  published    boolean not null default true,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

create table if not exists public.videos (
  id          text primary key,
  title       text not null,
  description text not null default '',
  thumbnail   text not null default '',
  youtube_url text,
  channel_id  text not null default '',
  views       text not null default '',
  published   text not null default '',
  category    text not null default '',
  duration    text not null default '',
  sort_order  integer not null default 0,
  is_visible  boolean not null default true,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- Existing projects created before channels were shown need this column
-- added in place. Safe to re-run.
alter table public.videos
  add column if not exists channel_id text not null default '';

create table if not exists public.gallery_images (
  id         text primary key,
  src        text not null,
  alt        text not null default '',
  caption    text not null default '',
  category   text not null default 'Personal',
  location   text,
  span       text,
  sort_order integer not null default 0,
  published  boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.blog_posts (
  slug         text primary key,
  title        text not null,
  excerpt      text not null default '',
  date         text not null default '',
  display_date text not null default '',
  category     text not null default '',
  cover        text not null default '',
  reading_time text not null default '',
  tags         text[] not null default '{}',
  content      jsonb not null default '[]'::jsonb,
  published    boolean not null default true,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

create table if not exists public.knowledge_articles (
  slug         text primary key,
  title        text not null,
  category     text not null default '',
  excerpt      text not null default '',
  cover        text not null default '',
  date         text not null default '',
  display_date text not null default '',
  reading_time text not null default '',
  level        text not null default 'Foundation',
  tags         text[] not null default '{}',
  diagram      text,
  content      jsonb not null default '[]'::jsonb,
  "references" text[] not null default '{}',
  related      text[] not null default '{}',
  published    boolean not null default true,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Contact messages (write-only from the browser)
-- ---------------------------------------------------------------------------

create table if not exists public.contact_messages (
  id         uuid primary key default gen_random_uuid(),
  full_name  text not null check (char_length(full_name) between 2 and 120),
  email      text not null check (char_length(email) between 5 and 254),
  subject    text not null check (char_length(subject) between 2 and 160),
  message    text not null check (char_length(message) between 10 and 5000),
  is_read    boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists contact_messages_created_at_idx
  on public.contact_messages (created_at desc);

create index if not exists contact_messages_email_created_idx
  on public.contact_messages (lower(email), created_at desc);

-- Server-side hardening for the public contact form: trim inputs, force new
-- rows to unread, validate the email shape, and throttle repeat submissions
-- from the same address. Runs as security definer so anonymous callers can
-- insert through the RLS policy without being able to read other rows.
create or replace function public.sanitize_contact_message()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  recent_count integer;
begin
  new.full_name := trim(coalesce(new.full_name, ''));
  new.email := lower(trim(coalesce(new.email, '')));
  new.subject := trim(coalesce(new.subject, ''));
  new.message := trim(coalesce(new.message, ''));
  new.is_read := false;

  if char_length(new.full_name) not between 2 and 120 then
    raise exception 'Name must be between 2 and 120 characters';
  end if;
  if char_length(new.email) not between 5 and 254 then
    raise exception 'Email must be between 5 and 254 characters';
  end if;
  if new.email !~* '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$' then
    raise exception 'A valid email address is required';
  end if;
  if char_length(new.subject) not between 2 and 160 then
    raise exception 'Subject must be between 2 and 160 characters';
  end if;
  if char_length(new.message) not between 10 and 5000 then
    raise exception 'Message must be between 10 and 5000 characters';
  end if;

  select count(*)
  into recent_count
  from public.contact_messages
  where lower(email) = new.email
    and created_at > now() - interval '10 minutes';

  if recent_count >= 3 then
    raise exception 'Too many messages from this email address. Please try again later.';
  end if;

  return new;
end;
$$;

revoke all on function public.sanitize_contact_message() from public;
grant execute on function public.sanitize_contact_message() to anon, authenticated, service_role;

drop trigger if exists sanitize_contact_message on public.contact_messages;
create trigger sanitize_contact_message
  before insert on public.contact_messages
  for each row execute function public.sanitize_contact_message();

-- ---------------------------------------------------------------------------
-- Keep updated_at current
-- ---------------------------------------------------------------------------

create or replace function public.touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

do $$
declare
  table_name text;
begin
  foreach table_name in array array[
    'qualifications', 'research_papers', 'publications', 'academic_documents',
    'videos', 'gallery_images', 'blog_posts', 'knowledge_articles'
  ]
  loop
    execute format('drop trigger if exists set_updated_at on public.%I', table_name);
    execute format(
      'create trigger set_updated_at before update on public.%I
         for each row execute function public.touch_updated_at()',
      table_name
    );
  end loop;
end;
$$;

-- ---------------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------------

alter table public.qualifications     enable row level security;
alter table public.research_papers    enable row level security;
alter table public.publications       enable row level security;
alter table public.academic_documents enable row level security;
alter table public.videos             enable row level security;
alter table public.gallery_images     enable row level security;
alter table public.blog_posts         enable row level security;
alter table public.knowledge_articles enable row level security;
alter table public.contact_messages   enable row level security;

-- Public readable content (only rows explicitly published).
do $$
declare
  table_name text;
begin
  foreach table_name in array array[
    'qualifications', 'research_papers', 'publications', 'academic_documents',
    'gallery_images', 'blog_posts', 'knowledge_articles'
  ]
  loop
    execute format('drop policy if exists "Public read published" on public.%I', table_name);
    execute format(
      'create policy "Public read published" on public.%I
         for select to anon, authenticated using (published = true)',
      table_name
    );
  end loop;
end;
$$;

-- Videos use `is_visible` because `published` holds the display date string.
drop policy if exists "Public read visible videos" on public.videos;
create policy "Public read visible videos" on public.videos
  for select to anon, authenticated using (is_visible = true);

-- Anyone may submit a contact message; nobody may read them with the anon key.
drop policy if exists "Public can submit contact messages" on public.contact_messages;
create policy "Public can submit contact messages" on public.contact_messages
  for insert to anon, authenticated
  with check (
    is_read = false
    and char_length(trim(full_name)) between 2 and 120
    and char_length(trim(email)) between 5 and 254
    and email ~* '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'
    and char_length(trim(subject)) between 2 and 160
    and char_length(trim(message)) between 10 and 5000
  );

-- Optional: allow signed-in dashboard staff to read messages.
drop policy if exists "Authenticated staff can read messages" on public.contact_messages;
create policy "Authenticated staff can read messages" on public.contact_messages
  for select to authenticated using (true);

-- ---------------------------------------------------------------------------
-- Admin access
-- ---------------------------------------------------------------------------
-- Any Supabase Auth user can sign in, but only users listed in
-- public.admin_users may read messages or write content. Create the first
-- admin after creating the user in Authentication → Users:
--
--   insert into public.admin_users (user_id, email)
--   select id, email from auth.users where email = 'you@example.com'
--   on conflict (user_id) do nothing;
--
-- Keep public sign-ups disabled in Authentication → Providers → Email.
-- ---------------------------------------------------------------------------

create table if not exists public.admin_users (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  email      text,
  created_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;

drop policy if exists "Admins read own record" on public.admin_users;
create policy "Admins read own record" on public.admin_users
  for select to authenticated
  using (user_id = auth.uid());

-- ---------------------------------------------------------------------------
-- Security support tables: recovery codes, recovery sessions and audit logs
-- ---------------------------------------------------------------------------
-- Recovery codes are stored as SHA-256 hashes. The plaintext codes are shown
-- once in the admin and never stored. A redeemed code opens a one-hour
-- recovery session for that login session only.

create table if not exists public.admin_recovery_codes (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null references auth.users (id) on delete cascade,
  code_hash  text not null,
  used_at    timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists admin_recovery_codes_user_idx
  on public.admin_recovery_codes (user_id, used_at);

create table if not exists public.admin_recovery_sessions (
  session_id text primary key,
  user_id    uuid not null references auth.users (id) on delete cascade,
  expires_at timestamptz not null,
  created_at timestamptz not null default now()
);

create index if not exists admin_recovery_sessions_expiry_idx
  on public.admin_recovery_sessions (expires_at);

-- Failed recovery-code attempts, used to lock out brute-force guessing.
create table if not exists public.admin_recovery_attempts (
  id           bigint generated always as identity primary key,
  user_id      uuid not null references auth.users (id) on delete cascade,
  attempted_at timestamptz not null default now()
);

create index if not exists admin_recovery_attempts_user_idx
  on public.admin_recovery_attempts (user_id, attempted_at desc);

create table if not exists public.audit_logs (
  id         bigint generated always as identity primary key,
  user_id    uuid references auth.users (id) on delete set null,
  email      text,
  action     text not null,
  detail     jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists audit_logs_created_at_idx
  on public.audit_logs (created_at desc);

alter table public.admin_recovery_codes    enable row level security;
alter table public.admin_recovery_sessions enable row level security;
alter table public.admin_recovery_attempts enable row level security;
alter table public.audit_logs              enable row level security;

-- No direct browser access to recovery material. The functions below are the
-- only way in, and they are security-definer functions with explicit guards.


-- Security-definer helper so content policies can check membership without
-- exposing the admin list to anonymous visitors.
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.admin_users where user_id = auth.uid()
  );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated, service_role;

-- ---------------------------------------------------------------------------
-- MFA-aware admin guard
-- ---------------------------------------------------------------------------
-- Supabase sets `aal = aal2` in the JWT after a verified TOTP challenge. The
-- second branch allows a short-lived recovery session created by redeeming a
-- single-use recovery code. Both paths are checked on the server, so hiding a
-- button in the browser is never the only protection.
create or replace function public.is_admin_mfa()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select public.is_admin()
    and (
      coalesce(auth.jwt() ->> 'aal', 'aal1') = 'aal2'
      or exists (
        select 1
        from public.admin_recovery_sessions s
        where s.session_id = auth.jwt() ->> 'session_id'
          and s.user_id = auth.uid()
          and s.expires_at > now()
      )
    );
$$;

revoke all on function public.is_admin_mfa() from public;
grant execute on function public.is_admin_mfa() to authenticated, service_role;

create or replace function public.has_admin_access()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select public.is_admin_mfa();
$$;

revoke all on function public.has_admin_access() from public;
grant execute on function public.has_admin_access() to authenticated, service_role;

-- ---------------------------------------------------------------------------
-- Audit log
-- ---------------------------------------------------------------------------
-- Called by the admin after a verified operation. Never pass passwords, OTPs,
-- recovery codes, tokens or MFA secrets in `detail`.
create or replace function public.log_audit(
  action text,
  detail jsonb default '{}'::jsonb
)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if auth.uid() is null then
    raise exception 'Not signed in';
  end if;
  if not public.is_admin() then
    raise exception 'Not an administrator';
  end if;

  insert into public.audit_logs (user_id, email, action, detail)
  values (
    auth.uid(),
    auth.jwt() ->> 'email',
    left(coalesce(action, 'unknown'), 120),
    coalesce(detail, '{}'::jsonb)
  );
end;
$$;

revoke all on function public.log_audit(text, jsonb) from public;
grant execute on function public.log_audit(text, jsonb) to authenticated, service_role;

drop policy if exists "Admins read audit logs" on public.audit_logs;
create policy "Admins read audit logs" on public.audit_logs
  for select to authenticated using (public.is_admin_mfa());

-- ---------------------------------------------------------------------------
-- Recovery codes
-- ---------------------------------------------------------------------------
create or replace function public.set_recovery_codes(codes text[])
returns void
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  total integer;
begin
  if not (public.is_admin() and coalesce(auth.jwt() ->> 'aal', 'aal1') = 'aal2') then
    raise exception 'Verify with your authenticator before generating recovery codes';
  end if;

  total := coalesce(array_length(codes, 1), 0);
  if total < 5 or total > 20 then
    raise exception 'Generate between 5 and 20 recovery codes';
  end if;

  delete from public.admin_recovery_codes where user_id = auth.uid();
  delete from public.admin_recovery_attempts where user_id = auth.uid();

  insert into public.admin_recovery_codes (user_id, code_hash)
  select auth.uid(), encode(digest(upper(trim(code)), 'sha256'), 'hex')
  from unnest(codes) as code
  where length(trim(code)) > 0;

  perform public.log_audit(
    'recovery_codes_generated',
    jsonb_build_object('count', total)
  );
end;
$$;

revoke all on function public.set_recovery_codes(text[]) from public;
grant execute on function public.set_recovery_codes(text[]) to authenticated, service_role;

create or replace function public.redeem_recovery_code(code text)
returns boolean
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  target public.admin_recovery_codes%rowtype;
  sid text := auth.jwt() ->> 'session_id';
  failed_attempts integer;
begin
  if auth.uid() is null then
    raise exception 'Not signed in';
  end if;
  if sid is null or sid = '' then
    raise exception 'No active login session';
  end if;
  if not public.is_admin() then
    raise exception 'Not an administrator';
  end if;

  -- Lock out guessing after 5 failed codes within 15 minutes for this admin.
  delete from public.admin_recovery_attempts
  where user_id = auth.uid()
    and attempted_at < now() - interval '1 day';

  select count(*)
  into failed_attempts
  from public.admin_recovery_attempts
  where user_id = auth.uid()
    and attempted_at > now() - interval '15 minutes';

  if failed_attempts >= 5 then
    perform public.log_audit('recovery_code_locked', '{}'::jsonb);
    raise exception 'Too many failed recovery attempts. Try again in 15 minutes.';
  end if;

  select *
  into target
  from public.admin_recovery_codes
  where user_id = auth.uid()
    and used_at is null
    and code_hash = encode(digest(upper(trim(code)), 'sha256'), 'hex')
  order by created_at
  limit 1
  for update;

  if not found then
    insert into public.admin_recovery_attempts (user_id) values (auth.uid());
    perform public.log_audit('recovery_code_failed', '{}'::jsonb);
    return false;
  end if;

  update public.admin_recovery_codes
  set used_at = now()
  where id = target.id;

  delete from public.admin_recovery_attempts where user_id = auth.uid();

  insert into public.admin_recovery_sessions (session_id, user_id, expires_at)
  values (sid, auth.uid(), now() + interval '1 hour')
  on conflict (session_id) do update
    set user_id = excluded.user_id,
        expires_at = excluded.expires_at;

  perform public.log_audit('recovery_code_redeemed', '{}'::jsonb);
  return true;
end;
$$;

revoke all on function public.redeem_recovery_code(text) from public;
grant execute on function public.redeem_recovery_code(text) to authenticated, service_role;

create or replace function public.recovery_code_status()
returns table (total integer, remaining integer)
language sql
stable
security definer
set search_path = public
as $$
  select
    count(*)::integer,
    count(*) filter (where used_at is null)::integer
  from public.admin_recovery_codes
  where user_id = auth.uid();
$$;

revoke all on function public.recovery_code_status() from public;
grant execute on function public.recovery_code_status() to authenticated, service_role;


-- ---------------------------------------------------------------------------
-- Admin write policies (full CRUD for listed administrators)
-- ---------------------------------------------------------------------------

do $$
declare
  table_name text;
begin
  foreach table_name in array array[
    'qualifications', 'research_papers', 'publications', 'academic_documents',
    'videos', 'gallery_images', 'blog_posts', 'knowledge_articles'
  ]
  loop
    execute format('drop policy if exists "Admins manage content" on public.%I', table_name);
    execute format(
      'create policy "Admins manage content" on public.%I
         for all to authenticated
         using (public.is_admin_mfa())
         with check (public.is_admin_mfa())',
      table_name
    );
  end loop;
end;
$$;

-- Contact messages: administrators can read, update and delete.
drop policy if exists "Authenticated staff can read messages" on public.contact_messages;
drop policy if exists "Admins read messages" on public.contact_messages;
create policy "Admins read messages" on public.contact_messages
  for select to authenticated using (public.is_admin_mfa());

drop policy if exists "Admins update messages" on public.contact_messages;
create policy "Admins update messages" on public.contact_messages
  for update to authenticated
  using (public.is_admin_mfa())
  with check (public.is_admin_mfa());

drop policy if exists "Admins delete messages" on public.contact_messages;
create policy "Admins delete messages" on public.contact_messages
  for delete to authenticated using (public.is_admin_mfa());

-- ---------------------------------------------------------------------------
-- Storage bucket for images and PDFs uploaded from the admin
-- ---------------------------------------------------------------------------

insert into storage.buckets (id, name, public)
values ('portfolio-media', 'portfolio-media', true)
on conflict (id) do update set public = excluded.public;

update storage.buckets
set file_size_limit = 20971520,
    allowed_mime_types = array[
      'image/jpeg', 'image/png', 'image/webp', 'image/avif', 'image/gif',
      'application/pdf'
    ]
where id = 'portfolio-media';

drop policy if exists "Public read portfolio media" on storage.objects;
create policy "Public read portfolio media" on storage.objects
  for select to anon, authenticated
  using (bucket_id = 'portfolio-media');

drop policy if exists "Admins upload portfolio media" on storage.objects;
create policy "Admins upload portfolio media" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'portfolio-media' and public.is_admin_mfa());

drop policy if exists "Admins update portfolio media" on storage.objects;
create policy "Admins update portfolio media" on storage.objects
  for update to authenticated
  using (bucket_id = 'portfolio-media' and public.is_admin_mfa())
  with check (bucket_id = 'portfolio-media' and public.is_admin_mfa());

drop policy if exists "Admins delete portfolio media" on storage.objects;
create policy "Admins delete portfolio media" on storage.objects
  for delete to authenticated
  using (bucket_id = 'portfolio-media' and public.is_admin_mfa());

-- ---------------------------------------------------------------------------
-- Homepage and site-level content
-- ---------------------------------------------------------------------------
-- These three tables back the editable homepage: hero copy, the three preview
-- sections (Professional / Academic / Social) and the social profile links.
-- The public site reads only visible/enabled rows; administrators can see all.

create table if not exists public.site_settings (
  id               text primary key default 'site',
  site_title       text not null default 'Eng. Sureshkumar',
  hero_heading     text not null default 'Sureshkumar',
  hero_description text not null default '',
  footer_note      text not null default '',
  profile_image    text not null default '',
  hero_image       text not null default '',
  updated_at       timestamptz not null default now()
);

insert into public.site_settings (id)
values ('site')
on conflict (id) do nothing;

create table if not exists public.preview_sections (
  id           text primary key,
  name         text not null,
  subtitle     text not null default '',
  page_title   text not null default '',
  page_subtitle text not null default '',
  url          text,
  introduction text not null default '',
  highlights   jsonb not null default '[]'::jsonb,
  links        jsonb not null default '[]'::jsonb,
  image        text not null default '',
  visible      boolean not null default true,
  sort_order   integer not null default 0,
  updated_at   timestamptz not null default now()
);

-- Existing projects created before the dedicated preview pages existed need
-- these two columns added in place. Both statements are safe to re-run.
alter table public.preview_sections
  add column if not exists page_title text not null default '';
alter table public.preview_sections
  add column if not exists page_subtitle text not null default '';

create table if not exists public.social_links (
  id         text primary key,
  platform   text not null,
  label      text not null,
  url        text,
  enabled    boolean not null default true,
  handle     text not null default '',
  sort_order integer not null default 0,
  updated_at timestamptz not null default now()
);

do $$
declare
  table_name text;
begin
  foreach table_name in array array['site_settings', 'preview_sections', 'social_links']
  loop
    execute format('drop trigger if exists set_updated_at on public.%I', table_name);
    execute format(
      'create trigger set_updated_at before update on public.%I
         for each row execute function public.touch_updated_at()',
      table_name
    );
  end loop;
end;
$$;

alter table public.site_settings    enable row level security;
alter table public.preview_sections enable row level security;
alter table public.social_links     enable row level security;

drop policy if exists "Public read site settings" on public.site_settings;
create policy "Public read site settings" on public.site_settings
  for select to anon, authenticated using (true);

drop policy if exists "Public read visible preview sections" on public.preview_sections;
create policy "Public read visible preview sections" on public.preview_sections
  for select to anon, authenticated using (visible = true);

drop policy if exists "Public read enabled social links" on public.social_links;
create policy "Public read enabled social links" on public.social_links
  for select to anon, authenticated using (enabled = true);

drop policy if exists "Admins manage site settings" on public.site_settings;
create policy "Admins manage site settings" on public.site_settings
  for all to authenticated
  using (public.is_admin_mfa())
  with check (public.is_admin_mfa());

drop policy if exists "Admins manage preview sections" on public.preview_sections;
create policy "Admins manage preview sections" on public.preview_sections
  for all to authenticated
  using (public.is_admin_mfa())
  with check (public.is_admin_mfa());

drop policy if exists "Admins manage social links" on public.social_links;
create policy "Admins manage social links" on public.social_links
  for all to authenticated
  using (public.is_admin_mfa())
  with check (public.is_admin_mfa());

-- ---------------------------------------------------------------------------
-- Seed: contact messages table only. Content stays in src/data/ until you
-- intentionally migrate it; the app falls back to those files automatically.
-- Use the admin's "Import starter content" action to copy the bundled
-- collections into the tables above, and the "Site content" screen to edit
-- the homepage copy and preview sections.
-- ---------------------------------------------------------------------------
