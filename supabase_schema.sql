-- SQL Setup for Supabase with Clerk Auth

-- 1. Create a function to check if the user is authenticated via Clerk
CREATE OR REPLACE FUNCTION requesting_user_id() 
RETURNS text 
LANGUAGE sql stable 
AS $$
  select nullif(current_setting('request.jwt.claim.sub', true), '')::text;
$$;

-- 2. Create Projects Table
CREATE TABLE IF NOT EXISTS projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id text NOT NULL, -- Comes from Clerk (e.g., user_2...)
  name text NOT NULL,
  slug text NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- 3. Enable Row Level Security (RLS)
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;

-- 4. Create Policies for Projects
-- Users can only see their own projects
DROP POLICY IF EXISTS "Users can view own projects" ON projects;
CREATE POLICY "Users can view own projects" 
ON projects FOR SELECT 
USING (requesting_user_id() = user_id);

-- Users can insert their own projects
DROP POLICY IF EXISTS "Users can insert own projects" ON projects;
CREATE POLICY "Users can insert own projects" 
ON projects FOR INSERT 
WITH CHECK (requesting_user_id() = user_id);

-- Users can update their own projects
DROP POLICY IF EXISTS "Users can update own projects" ON projects;
CREATE POLICY "Users can update own projects" 
ON projects FOR UPDATE 
USING (requesting_user_id() = user_id);

-- Users can delete their own projects
DROP POLICY IF EXISTS "Users can delete own projects" ON projects;
CREATE POLICY "Users can delete own projects" 
ON projects FOR DELETE 
USING (requesting_user_id() = user_id);
