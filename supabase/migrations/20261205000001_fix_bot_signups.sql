-- Fix: only create profiles after email is confirmed.
-- Bots that sign up with fake emails never confirm → no profile created.
-- Google OAuth is unaffected because email_confirmed_at is set at insert time.

-- Replace the insert trigger to skip unconfirmed email signups
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  -- For OAuth (Google etc.) email is confirmed at insert time, create immediately.
  -- For email/password signups, email_confirmed_at is null — skip here, handle on confirm.
  if new.email_confirmed_at is not null then
    insert into public.profiles (id, username, display_name)
    values (
      new.id,
      coalesce(new.raw_user_meta_data->>'username', split_part(new.email, '@', 1)),
      coalesce(new.raw_user_meta_data->>'display_name', split_part(new.email, '@', 1))
    )
    on conflict (id) do nothing;
  end if;
  return new;
end;
$$;

-- New trigger: fires when a user updates their record (i.e. confirms email)
create or replace function public.handle_email_confirmed()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  -- Only when email_confirmed_at transitions from null to not null
  if old.email_confirmed_at is null and new.email_confirmed_at is not null then
    insert into public.profiles (id, username, display_name)
    values (
      new.id,
      coalesce(new.raw_user_meta_data->>'username', split_part(new.email, '@', 1)),
      coalesce(new.raw_user_meta_data->>'display_name', split_part(new.email, '@', 1))
    )
    on conflict (id) do nothing;
  end if;
  return new;
end;
$$;

create trigger on_auth_user_email_confirmed
  after update on auth.users
  for each row execute function public.handle_email_confirmed();
