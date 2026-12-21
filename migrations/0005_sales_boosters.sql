-- Sales boosters: subscription renewals, verified-buyer reviews, referrals, bundles, top-up bonus / alert settings.
-- Additive only. Run once: `npx wrangler d1 migrations apply noorix-db --remote`
PRAGMA foreign_keys = ON;

-- ───────────── Renewals ─────────────
-- duration_days is snapshotted from the plan when the order is placed; expires_at is stamped by the trigger below
-- the moment an item becomes 'completed' (automatic, manual and API deliveries all go through that status change).
ALTER TABLE order_items ADD COLUMN duration_days INTEGER;
ALTER TABLE order_items ADD COLUMN expires_at TEXT;
ALTER TABLE order_items ADD COLUMN renewal_reminded_at TEXT;
CREATE INDEX idx_oi_expiry ON order_items(expires_at) WHERE expires_at IS NOT NULL;

CREATE TRIGGER oi_set_expiry AFTER UPDATE OF status ON order_items
WHEN NEW.status = 'completed' AND OLD.status <> 'completed' AND NEW.duration_days IS NOT NULL AND NEW.expires_at IS NULL
BEGIN
  UPDATE order_items SET expires_at = strftime('%Y-%m-%dT%H:%M:%fZ','now','+' || NEW.duration_days || ' days') WHERE id = NEW.id;
END;

-- ───────────── Referrals ─────────────
ALTER TABLE users ADD COLUMN referral_code TEXT;
ALTER TABLE users ADD COLUMN referred_by TEXT REFERENCES users(id);
CREATE UNIQUE INDEX idx_users_refcode ON users(referral_code) WHERE referral_code IS NOT NULL;
CREATE INDEX idx_users_referred_by ON users(referred_by) WHERE referred_by IS NOT NULL;

-- ───────────── Reviews (verified buyers only; enforced in the API) ─────────────
CREATE TABLE product_reviews (
  id TEXT PRIMARY KEY,
  product_id TEXT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  order_item_id TEXT NOT NULL REFERENCES order_items(id),
  rating INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
  body TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('published','hidden')),
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  UNIQUE (user_id, product_id)
);
CREATE INDEX idx_reviews_product ON product_reviews(product_id, status, created_at);

-- ───────────── Bundles (combo discount when every product of the bundle is in the cart) ─────────────
CREATE TABLE bundles (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  discount_percent INTEGER NOT NULL CHECK (discount_percent BETWEEN 1 AND 90),
  active INTEGER NOT NULL DEFAULT 1 CHECK (active IN (0,1)),
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);
CREATE TABLE bundle_products (
  bundle_id TEXT NOT NULL REFERENCES bundles(id) ON DELETE CASCADE,
  product_id TEXT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  PRIMARY KEY (bundle_id, product_id)
);

-- ───────────── Settings (everything that gives money away starts OFF) ─────────────
INSERT OR IGNORE INTO site_settings(key,value) VALUES
  ('bonus_enabled','0'), ('bonus_t1_min','1000'), ('bonus_t1_pct','3'), ('bonus_t2_min','5000'), ('bonus_t2_pct','5'),
  ('referral_enabled','0'), ('referral_reward_referrer','100'), ('referral_reward_new_user','50'), ('referral_min_deposit','500'),
  ('deposit_eta',''), ('alert_email',''), ('meta_pixel_id','');
