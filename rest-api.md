# REST API

## Auth

* `GET /api/auth` - request the user authentication information.
    * Response: `{ "user": {...} | null }`
* `POST /api/auth` - try to authenticate.
    * `Content-Type: application/json` 
    * `{ "username": "aaa", "password": "bbb" }`


## Files

Apply `database/2026-12-26-01-files.sql` for a new files table. If the table already exists without a checksum column, run `alter table files add column checksum text;` once.

Set `FILES_PATH` to a persistent private directory outside the web root.
The default is `target/uploads`, alongside `target/daemon.js`. Preserve this directory across deployments.
Back up this directory alongside SQLite.

The `checksum` field contains the lowercase hexadecimal SHA-256 digest of the uploaded bytes. Files uploaded before this change have a null checksum.

All operations require session or bearer authentication. Only the owner can
read or delete a file. Missing files and files owned by another user return 404.

* `GET /api/files` returns the authenticated user’s file metadata, newest first.
  Each entry contains `id`, `originalName`, `mimeType`, `size`, `checksum` and `createdAt`.
  Users with no files receive `[]`.
* `POST /api/files` accepts one file of any type up to 10 MiB.
  Send `multipart/form-data` with a single field named `file`.
  The server stores the filename and media type from the file part.
  Success returns 201, a Location header and JSON containing `id`,
  `originalName`, `mimeType`, `size` in bytes, `checksum` and `createdAt` in UTC.
  Missing, empty or multiple files return 400. Oversized files return 413.
* `GET /api/files/:id` returns the metadata for one file as a JSON object.
* `GET /api/files/:id/download` downloads the original bytes as an attachment with
  type `application/octet-stream`.
* `DELETE /api/files/:id` removes the file and its metadata and returns 204.
