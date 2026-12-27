create table files (
    id text primary key not null,
    userId integer not null references users (id) on delete restrict,
    originalName text,
    mimeType text not null,
    size integer not null,
    checksum text,
    createdAt datetime not null
);
