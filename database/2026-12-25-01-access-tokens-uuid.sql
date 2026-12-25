BEGIN IMMEDIATE;

ALTER TABLE access_tokens RENAME TO access_tokens_old;

CREATE TABLE access_tokens
(
    id             TEXT NOT NULL PRIMARY KEY,
    name           TEXT NOT NULL,
    hash           TEXT NOT NULL UNIQUE,
    userId         INTEGER NOT NULL REFERENCES users (id) ON DELETE CASCADE,
    createdAt      DATETIME NOT NULL,
    lastAccessedAt DATETIME,
    UNIQUE (name, userId)
);

INSERT OR ROLLBACK INTO access_tokens (id, name, hash, userId, createdAt, lastAccessedAt)
SELECT *
FROM access_tokens_old;

DROP TABLE access_tokens_old;

COMMIT;
