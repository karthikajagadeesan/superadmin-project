CREATE TABLE IF NOT EXISTS membership (
  id            UUID         PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id       UUID         NOT NULL
                REFERENCES auth.users(id) ON DELETE CASCADE,
  license_id    UUID         NOT NULL
                REFERENCES s22_video_player(id) ON DELETE CASCADE,
  plan          VARCHAR(50)  NOT NULL DEFAULT 'standard'
                CHECK (plan IN ('standard', 'pro', 'enterprise')),
  is_active     BOOLEAN      NOT NULL DEFAULT TRUE,
  created_at    TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
  CONSTRAINT unique_user_license UNIQUE (user_id, license_id)
);

CREATE TRIGGER set_membership_updated_at
  BEFORE UPDATE ON membership
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE INDEX IF NOT EXISTS idx_membership_user_id    ON membership (user_id);
CREATE INDEX IF NOT EXISTS idx_membership_license_id ON membership (license_id);

ALTER TABLE membership ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users read own memberships"
  ON membership FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Service role full access to membership"
  ON membership FOR ALL USING (auth.role() = 'service_role');
