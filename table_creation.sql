-- Create the events table to store career fair details
create table events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  date_start date not null,
  date_end date not null,
  venue text,
  state text,
  category text,
  audience text,
  field text,
  status text default 'active',
  capacity integer,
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

-- Seeding events
INSERT INTO events (title, date_start, date_end, venue, state, category, audience, field, status, capacity, description)
VALUES
  ('KL Tech Career Fair 2026', '2026-09-15', '2026-09-15', 'KLCC Convention Centre', 'Kuala Lumpur', 'Meet Employers', 'For Candidates', 'Technology', 'active', 200, 'Meet top tech employers in KL.'),
  ('Penang Networking Night', '2026-09-22', '2026-09-22', 'Penang Digital Library', 'Penang', 'Networking', 'Open to All', 'Open to all fields', 'active', 100, 'Network with professionals across industries.'),
  ('Johor Mentorship Day', '2026-10-05', '2026-10-05', 'Johor Innovation Hub', 'Johor', 'Get Mentored', 'For Candidates', 'Engineering', 'active', 50, 'One-on-one mentorship sessions with industry leaders.'),
  ('Selangor Skills Workshop', '2026-10-12', '2026-10-12', 'Shah Alam Convention Centre', 'Selangor', 'Learn Skills', 'Open to All', 'Technology', 'active', 80, 'Hands-on workshops for in-demand tech skills.');
