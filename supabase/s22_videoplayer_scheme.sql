CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Shared trigger for updated_at (run once)
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN NEW.updated_at = NOW(); RETURN NEW; END;
$$ LANGUAGE plpgsql;

CREATE TABLE IF NOT EXISTS s22_video_player (
  id            UUID         PRIMARY KEY DEFAULT uuid_generate_v4(),
  license_key   VARCHAR(64)  NOT NULL UNIQUE,
  validity      TIMESTAMPTZ  NOT NULL,
  status        VARCHAR(20)  NOT NULL DEFAULT 'active'
                CHECK (status IN ('active', 'expired', 'suspended')),
  version       VARCHAR(20)  NOT NULL,
  created_at    TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

CREATE TRIGGER set_s22_updated_at
  BEFORE UPDATE ON s22_video_player
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE INDEX IF NOT EXISTS idx_s22_license_key ON s22_video_player (license_key);
CREATE INDEX IF NOT EXISTS idx_s22_status       ON s22_video_player (status);

ALTER TABLE s22_video_player ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Service role full access to s22_video_player"
  ON s22_video_player FOR ALL USING (auth.role() = 'service_role');

  ALTER TABLE s22_video_player 
ADD COLUMN IF NOT EXISTS layout INTEGER DEFAULT 1,
ADD COLUMN IF NOT EXISTS site_url TEXT;

-- update the check constraint if you want to be strict
-- ALTER TABLE s22_video_player ADD CONSTRAINT layout_check CHECK (layout BETWEEN 1 AND 4);

