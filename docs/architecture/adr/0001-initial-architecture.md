# ADR 0001 Initial platform architecture

- Status: Accepted as the project baseline from the supplied PRD and implementation guide
- Date: 2026-11-28

## Context

CivicWatch needs one auditable platform for sensitive reporting, verification, analysis, response coordination and publication. The pilot is initially controlled and geographically limited to Nairobi County. The implementation guidance specifies a TypeScript monorepo, Next.js, NestJS, PostgreSQL/PostGIS, Drizzle, shared contracts/UI, MapLibre and Python analytics.

## Decision

Use a pnpm TypeScript monorepo with a Next.js App Router frontend and a NestJS modular-monolith REST API. Use PostgreSQL/PostGIS as the system of record and Drizzle with reviewed SQL migrations. Share validation contracts and accessible UI packages. Keep reproducible analytics in Python. Run local PostgreSQL/PostGIS with Docker Compose.

## Consequences

- The apps can be built and deployed independently while sharing contracts and one domain model.
- Sensitive authorization and workflows remain server-enforced in one modular API.
- Avoids the operational cost and complexity of microservices, Kubernetes, Redis and an analytics service before need is demonstrated.
- Provider and data-feed choices are deferred. This ADR does not authorize paid services, external transfer of sensitive data, production deployment or live reporting.
- Compatibility still requires confirmation through the workspace lockfile, builds and CI.
