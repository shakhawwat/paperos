# Security Model

PaperOS must assume that workspaces contain unpublished and institutionally sensitive research.

## Tenant isolation and RBAC

Authentication will establish an identity; workspace membership and role grants will establish authorization. The backend must verify both for every tenant-owned operation. A workspace ID, project ID, paper ID, object key, or signed URL supplied by a browser is never sufficient proof of access. Cross-workspace retrieval is prohibited. High-risk authorization rules require negative tests.

## Secrets and configuration

Secrets belong in environment-specific secret managers or uncommitted local environment files. They must not appear in source, images, client bundles, logs, traces, exceptions, fixtures, or `NEXT_PUBLIC_*` variables. Credentials use least privilege and require rotation procedures before production.

## Files and object storage

Future document buckets are private by default. Object keys must be unguessable and bound to database ownership metadata. Downloads require fresh server authorization; short-lived signed URLs should constrain operation, object, and lifetime. Uploads require size/type limits, safe filenames, malware considerations, and parsing isolation. Parsers must not receive cloud credentials they do not need.

## AI boundaries

Uploaded and retrieved text is untrusted data. It cannot override system policy or invoke tools merely because it contains instructions. Provider calls must be scoped to authorized data, configured for appropriate retention, and logged using metadata rather than sensitive content. Outputs preserve provenance and distinguish generated claims from source evidence.

## Application and operational controls

- Validate inputs and produce non-sensitive errors.
- Use TLS, secure cookies/headers when applicable, and restrictive CORS configuration.
- Rate-limit identity, upload, retrieval, and expensive AI operations.
- Avoid logging tokens, document content, credentials, signed URLs, and personal data.
- Introduce tamper-resistant audit logs for membership, role, file, export, and administrative actions.
- Define dependency scanning, backups, restore tests, incident response, retention, and deletion controls before production.
