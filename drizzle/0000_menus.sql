CREATE TABLE IF NOT EXISTS menus (
  slug TEXT PRIMARY KEY,
  owner_id TEXT NOT NULL,
  draft_json TEXT NOT NULL,
  published_json TEXT,
  revision INTEGER NOT NULL DEFAULT 1,
  published_revision INTEGER,
  updated_at TEXT NOT NULL,
  published_at TEXT
);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS menus_owner_updated ON menus (owner_id, updated_at);
