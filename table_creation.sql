-- 1. Create the venues table first so other tables can reference it
create table venues (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  state text,
  created_at timestamptz default now()
);

-- 2. Create ENUM types for event type and status to enforce valid options cleanly
create type event_type_enum as enum ('Physical', 'Virtual', 'Hybrid');
create type event_status_enum as enum ('Draft', 'Published', 'Filling Fast', 'Sold Out', 'Postponed', 'Cancelled');

-- 3. Create the events table referencing the venues table and enums
create table events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  date_start date not null,
  date_end date not null,
  venue_id uuid references venues(id) on delete set null,
  event_type event_type_enum not null default 'Physical',
  status event_status_enum not null default 'Draft',
  capacity integer,
  registered_count integer,
  description text,
  created_at timestamptz default now()
);

-- Create the registrations table to capture interest
create table registrations (
  id uuid primary key default gen_random_uuid(),
  event_id uuid references events(id),
  name text not null,
  email text not null,
  created_at timestamptz default now()
);
