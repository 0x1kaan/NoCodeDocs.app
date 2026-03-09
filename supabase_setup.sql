-- Copy and paste this into the Supabase SQL Editor if the automated MCP fails.
ALTER TABLE projects ADD COLUMN IF NOT EXISTS logo_url text;
ALTER TABLE projects ADD COLUMN IF NOT EXISTS description text;

-- Create bucket if it doesn't exist
insert into storage.buckets (id, name, public)
values ('project-logos', 'project-logos', true)
on conflict (id) do nothing;

-- RLS policies for project-logos
CREATE POLICY "Public Access"
ON storage.objects FOR SELECT
USING ( bucket_id = 'project-logos' );

CREATE POLICY "Auth Insert"
ON storage.objects FOR INSERT
WITH CHECK ( bucket_id = 'project-logos' AND auth.role() = 'authenticated' );

CREATE POLICY "Auth Update"
ON storage.objects FOR UPDATE
WITH CHECK ( bucket_id = 'project-logos' AND auth.role() = 'authenticated' );
