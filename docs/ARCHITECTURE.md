# Architecture

## Status

This is the approved project baseline and current implementation snapshot. The repository is in Stage 2. Authentication and secure product workflows are not yet implemented.

## Components

- `apps/web`: responsive Next.js analyst workspace shell. Metric cards, queue and map are unavailable states; there are no incident records or dashboard queries yet.
- `apps/api`: NestJS REST API with process health and database readiness checks.
- `packages/contracts`: shared Zod schemas and API types; currently contains the development health response schema.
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
