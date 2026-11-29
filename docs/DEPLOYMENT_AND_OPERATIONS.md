# Deployment and operations

No production or staging infrastructure is selected or created. This document describes development boundaries only.

## Local development

- Use Node.js 26 LTS and pnpm 12.18.0 as pinned in the repository.
- Docker Compose starts only a loopback-bound PostgreSQL 18/PostGIS 3.7 database.
- `.env.example` contains safe local placeholders. Keep real `.env` files out of Git.
- Use synthetic data only; never copy production or sensitive reports locally.
- Local database storage persists in a named Docker volume. Do not treat it as a backup.

## Before staging or production

Select hosting, identity, evidence storage, map tiles and monitoring only after reviewing cost, security, privacy, data residency, legal terms, backups and support. Separate credentials and storage by environment. Define least-privilege service accounts, encryption, redacted logs, migrations, rollback, encrypted backups and tested restore. Complete threat/privacy assessments, incident response and operational training. Production deployment requires explicit approval.

## Database operations

Generate and review SQL migrations; test forward and rollback behavior in non-production. Never run destructive migrations without explicit approval and a verified backup. Before using live sensitive data, define retention and deletion behavior with qualified governance review.
