# Architecture

## Status

This is the approved project baseline and current implementation snapshot. The repository is in Stage 2. Authentication and secure product workflows are not yet implemented.

## Components

- `apps/web`: responsive CivicWatch Next.js public site and local prototype, using full-page community photography, deep navy/teal overlays, coral actions and glass surfaces across the public home, community portal and development admin preview. The public home uses photo-backed hero and service sections with a translucent footer. The community portal at `/workspace` contains the core report, learn and get-help tasks. The separate admin prototype at `/admin` contains the core report intake, incident record and verification review modules, while the public/community navigation keeps it secondary. Sign-in and role checks are not implemented, so the admin path is not access control. In development, the report preview sends fictional entries to a loopback-only API; the public demo remains client-only. The in-memory queue is not a live intake channel. The photo control is disabled, and the help page links directly to official contacts without dispatch or referral.
- `apps/api`: NestJS REST API with process health, database readiness, and a development-only in-memory fictional report preview endpoint. It binds to loopback in development and does not persist demo entries.
- `packages/contracts`: shared Zod request/response schemas for health and the development report preview.
- `packages/database`: Drizzle schema, PostgreSQL pool boundary and reviewed SQL migration for identity/access primitives and audit history.
- `packages/ui`: shared design tokens; no component library yet.
- `analytics`: reserved for reproducible Python analysis, not a general-purpose API.
- `infrastructure/docker`: local PostgreSQL 18/PostGIS 3.7 Compose service, not yet run in this environment. The migration runner is restricted to local/test environments and loopback database hosts.
- `docs`: source requirements, decisions, methods and operational guidance.

## Architectural constraints

- Modular monolith and one shared identity/authorization model; no microservices or Kubernetes.
- All protected operations must be authorized by the API. Browser visibility rules are not a security control.
- Keep raw reports separate from incidents; protect contact details and precise sensitive geometry.
- OIDC provider, storage, tile provider, external feeds, hosting and monitoring remain unselected pending review.
- Use reviewed SQL migrations. Do not apply destructive migrations without approval and a verified backup.

## Runtime baseline

Node.js 26.13.1 LTS, pnpm 12.18.0, Next.js 16.4.3, NestJS 12.6.3, TypeScript 5.9.3, PostgreSQL 18 and PostGIS 3.7 are pinned or specified in the repository. Exact package availability and compatibility must be verified by the generated lockfile and CI before this stage is considered complete.
