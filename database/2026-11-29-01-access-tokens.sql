CREATE TABLE access_tokens
(
    id             INTEGER PRIMARY KEY AUTOINCREMENT,
    name           TEXT NOT NULL,
    hash           TEXT NOT NULL UNIQUE,
    userId         INTEGER NOT NULL REFERENCES users (id) ON DELETE CASCADE,
    createdAt      DATETIME NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
    lastAccessedAt DATETIME
);
