-- ==============================================================
-- NoDocs Complete Schema (Idempotent / Safe to run multiple times)
-- Run this ONCE in the Supabase SQL Editor:
-- https://supabase.com/dashboard/project/ewkjitsmwpdxwomjzqwn/sql/new
-- ==============================================================

-- 1. UTILITY FUNCTIONS
CREATE OR REPLACE FUNCTION requesting_user_id() 
RETURNS text 
LANGUAGE sql stable 
AS $$
  select nullif(current_setting('request.jwt.claim.sub', true), '')::text;
$$;

-- ==============================================================
-- 2. USERS TABLE
-- ==============================================================
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    clerk_id TEXT UNIQUE NOT NULL,
    email TEXT,
    stripe_customer_id TEXT,
    subscription_status TEXT DEFAULT 'free',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

ALTER TABLE users ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Users can view own data" ON users;
CREATE POLICY "Users can view own data" 
ON users FOR SELECT 
TO public
USING (clerk_id = requesting_user_id() OR clerk_id = auth.uid()::text);

-- ==============================================================
-- 3. PROJECTS TABLE
-- ==============================================================
CREATE TABLE IF NOT EXISTS projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id text NOT NULL, -- Comes from Clerk (e.g., user_2...)
  name text NOT NULL,
  slug text NOT NULL,
  description text,
  logo_url text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Ensure columns exist if table was already created
ALTER TABLE projects ADD COLUMN IF NOT EXISTS description text;
ALTER TABLE projects ADD COLUMN IF NOT EXISTS logo_url text;

ALTER TABLE projects ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can view own projects" ON projects;
CREATE POLICY "Users can view own projects" 
ON projects FOR SELECT 
USING (requesting_user_id() = user_id);

DROP POLICY IF EXISTS "Users can insert own projects" ON projects;
CREATE POLICY "Users can insert own projects" 
ON projects FOR INSERT 
WITH CHECK (requesting_user_id() = user_id);

DROP POLICY IF EXISTS "Users can update own projects" ON projects;
CREATE POLICY "Users can update own projects" 
ON projects FOR UPDATE 
USING (requesting_user_id() = user_id);

DROP POLICY IF EXISTS "Users can delete own projects" ON projects;
CREATE POLICY "Users can delete own projects" 
ON projects FOR DELETE 
USING (requesting_user_id() = user_id);


-- ==============================================================
-- 4. FEEDBACKS TABLE
-- ==============================================================
CREATE TABLE IF NOT EXISTS feedbacks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    message TEXT NOT NULL,
    rating INTEGER CHECK (rating BETWEEN 1 AND 5),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

ALTER TABLE feedbacks ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can insert feedback" ON feedbacks;
CREATE POLICY "Users can insert feedback"
ON feedbacks FOR INSERT
TO authenticated
WITH CHECK (
    user_id = (SELECT id FROM users WHERE clerk_id = auth.uid()::text)
);

DROP POLICY IF EXISTS "Users can read own feedback" ON feedbacks;
CREATE POLICY "Users can read own feedback"
ON feedbacks FOR SELECT
TO authenticated
USING (
    user_id = (SELECT id FROM users WHERE clerk_id = auth.uid()::text)
);


-- ==============================================================
-- 5. TEAM WORKSPACES SCHEMA (Phase 11 prep)
-- ==============================================================
CREATE TABLE IF NOT EXISTS workspaces (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    owner_id UUID REFERENCES users(id) ON DELETE CASCADE,
    plan TEXT DEFAULT 'team',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

CREATE TABLE IF NOT EXISTS workspace_members (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    workspace_id UUID REFERENCES workspaces(id) ON DELETE CASCADE,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    role TEXT DEFAULT 'member' CHECK (role IN ('owner', 'admin', 'member')),
    joined_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
    UNIQUE(workspace_id, user_id)
);

ALTER TABLE workspaces ENABLE ROW LEVEL SECURITY;
ALTER TABLE workspace_members ENABLE ROW LEVEL SECURITY;


-- ==============================================================
-- 6. ZAPIER WEBHOOK EVENTS LOG
-- ==============================================================
CREATE TABLE IF NOT EXISTS webhook_events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    event_type TEXT NOT NULL,
    payload JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);
ALTER TABLE webhook_events ENABLE ROW LEVEL SECURITY;


-- ==============================================================
-- 7. STORAGE BUCKET: PROJECT LOGOS
-- ==============================================================
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
    'project-logos',
    'project-logos',
    true,
    5242880,
    ARRAY['image/jpeg','image/png','image/webp','image/gif','image/svg+xml']
)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "Authenticated users can upload logos" ON storage.objects;
CREATE POLICY "Authenticated users can upload logos"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'project-logos');

DROP POLICY IF EXISTS "Public read access for logos" ON storage.objects;
CREATE POLICY "Public read access for logos"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'project-logos');

DROP POLICY IF EXISTS "Authenticated users can delete logos" ON storage.objects;
CREATE POLICY "Authenticated users can delete logos"
ON storage.objects FOR DELETE
TO authenticated
USING (bucket_id = 'project-logos');

-- ==============================================================
-- END OF SCRIPT
-- ==============================================================
