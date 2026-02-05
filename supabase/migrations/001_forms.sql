-- NotionFeeder: Forms table
-- Stores form configurations that map to Notion databases

CREATE TABLE IF NOT EXISTS forms (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  anonymous_token TEXT,
  title TEXT NOT NULL,
  notion_database_id TEXT NOT NULL,
  notion_access_token TEXT, -- encrypted at app level
  fields JSONB NOT NULL DEFAULT '[]',
  settings JSONB DEFAULT '{}',
  is_active BOOLEAN DEFAULT TRUE,
  submission_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_forms_user_id ON forms(user_id);
CREATE INDEX IF NOT EXISTS idx_forms_anonymous_token ON forms(anonymous_token);
CREATE INDEX IF NOT EXISTS idx_forms_is_active ON forms(is_active);
CREATE INDEX IF NOT EXISTS idx_forms_notion_database_id ON forms(notion_database_id);

-- Row Level Security
ALTER TABLE forms ENABLE ROW LEVEL SECURITY;

-- Users can manage their own forms
CREATE POLICY "Users can manage own forms"
  ON forms
  FOR ALL
  USING (auth.uid() = user_id OR user_id IS NULL);

-- Anyone can view active forms (for public form rendering)
CREATE POLICY "Anyone can view active forms"
  ON forms
  FOR SELECT
  USING (is_active = TRUE);

-- Function to auto-update updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger for updated_at
CREATE TRIGGER set_forms_updated_at
  BEFORE UPDATE ON forms
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
