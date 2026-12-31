CREATE TABLE IF NOT EXISTS orders (
  id TEXT PRIMARY KEY,
  app TEXT NOT NULL,
  package TEXT NOT NULL,
  uid TEXT NOT NULL,
  region TEXT NOT NULL DEFAULT '',
  note TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'new' CHECK(status IN ('new','checking','completed','cancelled')),
  ip_hash TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_orders_created_at ON orders(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_orders_ip_created ON orders(ip_hash,created_at);
