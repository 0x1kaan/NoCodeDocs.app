-- ==============================================================
-- MISSING USERS TABLE SCHEMA
-- Run this before running any other migration
-- ==============================================================

CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    clerk_id TEXT UNIQUE NOT NULL,
    email TEXT,
    stripe_customer_id TEXT,
    subscription_status TEXT DEFAULT 'free',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Note: We use Clerk IDs directly in the `user_id` text column of `projects`.
-- But for Stripe and Feedbacks we use this `users` table.

-- Enable Row Level Security (RLS)
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

-- Allow users to view their own data
DROP POLICY IF EXISTS "Users can view own data" ON users;
CREATE POLICY "Users can view own data" 
ON users FOR SELECT 
TO public
USING (clerk_id = requesting_user_id() OR clerk_id = auth.uid()::text);

-- Allow service role to do whatever
