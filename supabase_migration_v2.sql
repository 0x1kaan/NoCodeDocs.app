-- Post-Launch Growth Schema Migration (v2)
-- Run this in Supabase SQL Editor: https://supabase.com/dashboard/project/ewkjitsmwpdxwomjzqwn/sql/new

-- ==============================================================
-- 1. FEEDBACKS TABLE
-- ==============================================================
CREATE TABLE IF NOT EXISTS feedbacks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    message TEXT NOT NULL,
    rating INTEGER CHECK (rating BETWEEN 1 AND 5),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Enable RLS
ALTER TABLE feedbacks ENABLE ROW LEVEL SECURITY;

-- Users can insert their own feedback
DROP POLICY IF EXISTS "Users can insert feedback" ON feedbacks;
CREATE POLICY "Users can insert feedback"
ON feedbacks FOR INSERT
TO authenticated
WITH CHECK (
    user_id = (SELECT id FROM users WHERE clerk_id = auth.uid()::text)
);

-- Users can read their own feedback
DROP POLICY IF EXISTS "Users can read own feedback" ON feedbacks;
CREATE POLICY "Users can read own feedback"
ON feedbacks FOR SELECT
TO authenticated
USING (
    user_id = (SELECT id FROM users WHERE clerk_id = auth.uid()::text)
);

-- ==============================================================
-- 2. USERS TABLE UPDATES (if not done in Phase 8 migration)
-- ==============================================================
ALTER TABLE users ADD COLUMN IF NOT EXISTS subscription_status TEXT DEFAULT 'free';
ALTER TABLE users ADD COLUMN IF NOT EXISTS stripe_customer_id TEXT;

-- ==============================================================
-- 3. TEAM WORKSPACES SCHEMA (Phase 11 prep)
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
-- 4. ZAPIER WEBHOOK EVENTS LOG (Phase 12 prep)
-- ==============================================================
CREATE TABLE IF NOT EXISTS webhook_events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    event_type TEXT NOT NULL,
    payload JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

ALTER TABLE webhook_events ENABLE ROW LEVEL SECURITY;
