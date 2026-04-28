CREATE TABLE IF NOT EXISTS stripe_details (
  id                  UUID          PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id             UUID          REFERENCES auth.users(id)       ON DELETE SET NULL,
  license_id          UUID          REFERENCES s22_video_player(id) ON DELETE SET NULL,
  stripe_payment_id   VARCHAR(128)  NOT NULL UNIQUE,
  stripe_customer_id  VARCHAR(128),
  stripe_session_id   VARCHAR(128),
  amount_total        INTEGER       NOT NULL,
  currency            VARCHAR(10)   NOT NULL DEFAULT 'usd',
  payment_status      VARCHAR(30)   NOT NULL DEFAULT 'pending'
                      CHECK (payment_status IN ('succeeded','pending','failed','refunded')),
  payment_method      VARCHAR(50),
  receipt_url         TEXT,
  metadata            JSONB,
  created_at          TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
  updated_at          TIMESTAMPTZ   NOT NULL DEFAULT NOW()
);

CREATE TRIGGER set_stripe_updated_at
  BEFORE UPDATE ON stripe_details
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE INDEX IF NOT EXISTS idx_stripe_user_id        ON stripe_details (user_id);
CREATE INDEX IF NOT EXISTS idx_stripe_license_id     ON stripe_details (license_id);
CREATE INDEX IF NOT EXISTS idx_stripe_payment_status ON stripe_details (payment_status);
CREATE INDEX IF NOT EXISTS idx_stripe_created_at     ON stripe_details (created_at);

ALTER TABLE stripe_details ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users read own payments"
  ON stripe_details FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Service role full access to stripe_details"
  ON stripe_details FOR ALL USING (auth.role() = 'service_role');
