-- =============================================================
-- NoDocs - Supabase Migration Script (Phase 7 + 8)
-- Run this in: https://supabase.com/dashboard/project/ewkjitsmwpdxwomjzqwn/sql/new
-- =============================================================

-- 1. Add columns to projects table
ALTER TABLE projects ADD COLUMN IF NOT EXISTS description text;
ALTER TABLE projects ADD COLUMN IF NOT EXISTS logo_url text;

-- 2. Add Stripe columns to users table
ALTER TABLE users ADD COLUMN IF NOT EXISTS stripe_customer_id text;
ALTER TABLE users ADD COLUMN IF NOT EXISTS subscription_status text DEFAULT 'free';

-- 3. Create project-logos storage bucket (public)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
    'project-logos',
    'project-logos',
    true,
    5242880,
    ARRAY['image/jpeg','image/png','image/webp','image/gif','image/svg+xml']
)
ON CONFLICT (id) DO NOTHING;

-- 4. RLS: Allow authenticated users to upload logos
DROP POLICY IF EXISTS "Authenticated users can upload logos" ON storage.objects;
CREATE POLICY "Authenticated users can upload logos"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'project-logos');

-- 5. RLS: Allow public read of logos
DROP POLICY IF EXISTS "Public read access for logos" ON storage.objects;
CREATE POLICY "Public read access for logos"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'project-logos');

-- 6. RLS: Allow authenticated users to delete their own logos
DROP POLICY IF EXISTS "Authenticated users can delete logos" ON storage.objects;
CREATE POLICY "Authenticated users can delete logos"
ON storage.objects FOR DELETE
TO authenticated
USING (bucket_id = 'project-logos');
