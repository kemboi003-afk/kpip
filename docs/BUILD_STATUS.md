# Build status

Updated: 2026-11-29

## Current stage

Stage 2 - database and identity foundation (in progress).

## Completed

- Inspected the workspace; it contained no application code and was not a Git repository.
- Initialized a local Git repository and created the pnpm workspace structure and lockfile.
- Added the Next.js analyst workspace shell and NestJS API, shared contracts/UI packages, CI, and loopback-only PostGIS Compose configuration.
- Added startup environment validation, process health, and database readiness endpoints.
- Added Drizzle schema definitions for organizations, OIDC-linked users, memberships, role and permission catalogues, scoped role assignments, and audit events.
- Added an initial reviewed SQL migration and a local migration runner that refuses production/staging and non-loopback database hosts.
- Preserved the supplied PRD (Markdown and DOCX), implementation guide, project instructions and master build spec in `docs/source/`; working copies are in `docs/` and root `AGENTS.md`.
- Added initial architecture, ADR, data model, access control, threat, privacy, API, testing, operations and methodology documentation.
- Added real, openly licensed local photography with visible credit links, a peace-led public homepage, and a navigable workspace with screens for all eight product modules plus sources, maps, publications and governance.
- Added one distinct, real community photograph to each workspace module; module images are compact, keep captions free of place names and link to source and licence credits.
- Filled each module screen with its purpose, intended users, capabilities, human-led workflow and safeguards. Workspace pages are informative prototypes; they do not accept or store records.

## Checks run

- Latest photo update: Prettier check, web lint, web type-check and web production build passed. The production build generated every workspace module route; `/workspace/administration` and a new local image both returned HTTP 200 from the preview. No test suite was run for this visual-only update.
- Confirmed Git 2.55.0.windows.2 and Node.js 24.15.0 are available. Bootstrapped pnpm 12.18.0 in an ignored local tool cache.
- Formatting, lint, workspace type-check, tests, and production builds for contracts, database, API, and web all passed after the final code changes.
- Tests passed: 9 API configuration/readiness tests and 2 shared contract tests. UI and database packages currently have no tests.
- `node --check` passed for the local migration runner.
- Local preview returned HTTP 200 at `http://localhost:3000`; `/workspace/incidents` also returned HTTP 200 and rendered its module heading.
- Formatting, lint, workspace type-check and the web production build passed with all workspace routes statically generated.
- API `/api/v1/health` returned HTTP 200 with `status: ok`; `/api/v1/health/ready` returned HTTP 503 because no local database is configured. This is the expected fail-closed state.
- Docker is not installed, so PostGIS, SQL migration application and live database readiness could not be tested.

## Known gaps and risks

- OIDC login and server-side authorization guards/policies are not implemented. Role/permission tables have no seeded grants, and no authentication policy is active.
- Authentication, server-enforced authorization, data-backed incident/report workflows, dashboard metrics, map queries and analytics are not implemented. The workspace screens describe the intended workflows and contain no live or fabricated incident records.
- The identity/audit migration has not been applied. No live or personal data belongs in this repository.
- No identity provider, object storage, map tile source, external dataset, hosting provider or paid service has been selected.
- Checks ran under Node.js 24.15.0, while the repository and CI baseline is Node.js 26.13.1. Re-run under Node 26 before declaring the foundation complete.
- The database service and migration runner have not been exercised against PostgreSQL/PostGIS because Docker is unavailable.

## Next actions

1. Verify the repository under the declared Node.js 26.13.1 runtime.
2. Start PostGIS with Docker and verify migration plus API readiness against a local database.
3. Review role-to-permission policy before adding grants or authorization guards; evaluate OIDC providers without selecting a paid/external service.
4. Continue Stage 3 with synthetic-only report/incident API workflows after identity and access policy are implemented and tested.
