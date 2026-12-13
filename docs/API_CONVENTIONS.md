# API conventions

Status: intended conventions. `GET /api/v1/health` reports process health. `GET /api/v1/health/ready` runs a `SELECT 1` database check and returns HTTP 503 until Postgres is reachable.

## Development report preview

`GET /api/v1/dev/preview-reports` and `POST /api/v1/dev/preview-reports` provide a local demonstration only. They are available only when `NODE_ENV=development`; the API binds to `127.0.0.1`, accepts the shared Zod contract, seeds one clearly fictional example, and keeps additional entries in process memory until restart. This route is not a production or live incident intake API and does not use PostgreSQL. Do not enter real incident, reporter, or source information.

## Route and response rules

- Prefix routes with `/api/v1`; document the public contract with OpenAPI 3.1.
- Validate path, query, body and uploaded metadata at the API boundary using shared schemas and explicit DTOs.
- Use consistent error payloads with stable error codes and request correlation identifiers. Do not expose stack traces, SQL details or restricted fields.
- Paginate list routes; allowlist sort and filter fields. Apply rate limits and abuse controls to authentication and reporting routes.
- Use idempotency protection where retry or duplicate intake could create harm.
- Return only fields authorized for the caller. Ordinary report and incident routes must never include reporter contact data.
- Store timestamps in UTC and include event time precision/uncertainty where applicable.
- Audit sensitive reads, exports, permission changes, verification decisions and mutations.

## Health semantics

- Liveness indicates that the API process responds.
- Readiness indicates that the configured database is usable. It returns a non-ready status without a connection or when the check fails.
- The readiness query does not assert that migrations are applied or that product features are available.
