-- =============================================================
-- NoDocs - Supabase Performance Optimization (Indexes)
-- Run this in: https://supabase.com/dashboard/project/ewkjitsmwpdxwomjzqwn/sql/new
-- =============================================================

-- Add indexes for foreign keys and commonly filtered columns
-- These indexes will speed up the .eq('project_id', ...) queries

CREATE INDEX IF NOT EXISTS idx_tasks_project_id ON tasks(project_id);
CREATE INDEX IF NOT EXISTS idx_feedbacks_project_id ON feedbacks(project_id);
CREATE INDEX IF NOT EXISTS idx_documents_project_id ON documents(project_id);

-- Optional: Index on status for faster filtering if data grows large
CREATE INDEX IF NOT EXISTS idx_tasks_status ON tasks(status);

-- Optional: Index on user_id for projects 
CREATE INDEX IF NOT EXISTS idx_projects_user_id ON projects(user_id);
