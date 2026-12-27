# Build status

Updated: 2026-12-27

## Current stage

Stage 2 - database and identity foundation (in progress).

## Completed

- Admin is organized around the community report fields: Overview, Reports, Review, and Areas & trends. Report cards show category, approximate date/time, broad area, description, and source type. Area summaries group those submitted values; the map panel does not plot invented locations. Views show service availability when the development API is not connected. Community form submissions remain development-only and in API memory; no hosted report service or database is configured.
- Added the full-screen `/admin/login` design. Until staff authentication is ready, production `/admin` routes redirect to this public information page; use a Vercel-authenticated preview for temporary admin access. The staff-number/password form does not accept or store credentials.

- Inspected the workspace; it contained no application code and was not a Git repository.
- Initialized a local Git repository and created the pnpm workspace structure and lockfile.
- Added the Next.js analyst workspace shell and NestJS API, shared contracts/UI packages, CI, and loopback-only PostGIS Compose configuration.
- Added startup environment validation, process health, and database readiness endpoints.
- Added Drizzle schema definitions for organizations, OIDC-linked users, memberships, role and permission catalogues, scoped role assignments, and audit events.
- Added an initial reviewed SQL migration and a local migration runner that refuses production/staging and non-loopback database hosts.
- Preserved the supplied PRD (Markdown and DOCX), implementation guide, project instructions and master build spec in `docs/source/`; working copies are in `docs/` and root `AGENTS.md`.
- Added initial architecture, ADR, data model, access control, threat, privacy, API, testing, operations and methodology documentation.
- Added real, openly licensed local photography with visible credit links, a peace-led public homepage, a community portal, and a separate admin workflow preview.
- Added one distinct, real community photograph to each admin module; module images are compact, keep captions free of place names and link to source and licence credits.
- Filled each admin module screen with its purpose, intended users, capabilities, human-led workflow and safeguards. These pages are informative prototypes; they do not accept or store records.
- Set up the pinned Node.js 26.13.1 runtime and pnpm 12.18.0 in a git-ignored local tool cache for the current development environment.
- Added an active state to module navigation and connected the existing API/database readiness indicator in the admin header.
- Added a homepage development notice and adjusted copy to make clear the prototype does not collect reports or provide live peace/safety information.
- Rebranded the active website, app workspace, maintained project documents, and pnpm workspace packages to CivicWatch. The shared interface now uses light blue, navy, and soft gold, including the recolored CW logo.
- Retained existing local PostgreSQL database, role, volume, and migration-ledger identifiers for compatibility; preserved supplied `docs/source/` copies unchanged.
- Simplified the community portal to three main tasks and moved analyst and governance modules to the separate `/admin` preview.
- Added a local-only report-form preview with incident category, date and broad-area fields. The image input is disabled, and preview submission creates no record or network request.
- Added learning links to IFRC first-aid resources and direct links to current official Kenya emergency contacts. Hotspot analysis remains unavailable; there are no fabricated counts or locations.
- Redesigned the public homepage as a photo-led community welcome page with clearer service routes, responsive layouts, accessible focus states, visible preview limitations, an emergency contact panel, and image attribution.
- Added a simple responsive homepage footer with CivicWatch context, existing navigation links, emergency guidance, and photo credits.
- Improved the incident-report preview with the full project incident taxonomy, safer broad-area prompts, source-type selection without source identity, and a shared synthetic map illustration. The preview does not request GPS or accept images.
- Restructured the admin preview around incoming reports, incident records, verification, aggregated area patterns, and access/audit. Consolidated standalone source and map analysis pages into the review lifecycle and removed unrelated modules from admin navigation. Added an explicitly fictional report queue example.
- Added a shared, development-only synthetic report example across the community form and admin report queue. Fictional entries are validated by shared contracts, sent to a loopback-only NestJS preview endpoint, and held in API process memory until restart. The endpoint is disabled outside development and does not use PostgreSQL; no reporter identity or precise location is collected.
- Intake design review used [ICRC data-protection guidance](https://www.icrc.org/en/data-protection-humanitarian-action-handbook), [UNHCR community-based protection guidance](https://emergency.unhcr.org/protection/protection-mechanisms/community-based-protection-cbp), and the [Kenya Data Protection Act](https://kenyalaw.org/akn/ke/act/2019/24/). This is product design research, not a legal compliance assessment.
- Separated community routes (`/workspace/report`, `/workspace/learn`, `/workspace/help`) from admin modules (`/admin/*`). The admin preview clearly states that authentication and role checks are not active and contains no live records or controls.
- Checked the external help resources on 2026-11-30: [IFRC first-aid learning](https://www.ifrc.org/our-work/health-and-care/first-aid), [National Police Service emergency contacts](https://nationalpolice.go.ke/sites/default/files/2026-11/NPS%20Handbook_2026_Email_Complete.pdf), and [Ministry of Health emergency helplines](https://health.go.ke/sites/default/files/2026-04/MoH%20Daily_%202%20April%202026.pdf).

## Checks run

- Community/admin alignment: API and web production builds passed. A development submission using the community form contract appeared with the same reference in the report queue and with matching area/category counts in Analytics; restarting the API cleared its in-memory queue. Admin routes have no system/offline labels. No tests were run.

- Shared report-preview update: focused Prettier formatting, web ESLint, and web TypeScript checks passed. The dev server returned HTTP 200 for `/workspace/report`, `/admin/reports`, `/workspace`, and `/`; the community and admin HTML both contain the matching `DEMO-R-001` example. No tests or production build were run.
- Backend demo integration: shared contracts and database packages built, Nest API build and API/web/contracts lint/type checks passed. The API dev server compiled with zero errors; `GET /api/v1/dev/preview-reports` returned HTTP 200 with `DEMO-R-001`, and the report/admin pages returned HTTP 200. No tests or production web build were run.

- Earlier photo update: Prettier check, web lint, web type-check and web production build passed. These checks predate the community/admin route split below.
- Confirmed Git 2.55.0.windows.2 and Node.js 24.15.0 are available. Bootstrapped pnpm 12.18.0 in an ignored local tool cache.
- Formatting, lint, workspace type-check, tests, and production builds for contracts, database, API, and web all passed after the final code changes.
- Tests passed: 9 API configuration/readiness tests and 2 shared contract tests. UI and database packages currently have no tests.
- `node --check` passed for the local migration runner.
- Local preview previously returned HTTP 200 at `http://localhost:3000`; `/workspace/incidents` was an earlier route before the split.
- Earlier preview checks returned HTTP 200 at `/` and `/workspace/reports`; the current route structure is listed below.
- Local API `/api/v1/health` returned HTTP 200. `/api/v1/health/ready` returned HTTP 503 with `not-configured`, as expected without a local database URL.
- Web lint, web type-check and production build passed under Node.js 26 after the latest web changes. The production build generated the community pages and admin module routes.
- The local web preview returned HTTP 200 at `/`, `/workspace`, `/workspace/report`, `/workspace/learn`, `/workspace/help` and `/workspace/early-warning`. The report page shows its preview warning and disabled photo control; the learning and help pages show linked sources. The local API health endpoint returned HTTP 200.
- No tests were run in this session.
- Formatting, lint, workspace type-check and the web production build passed before the current community/admin route split.
- API `/api/v1/health` returned HTTP 200 with `status: ok`; `/api/v1/health/ready` returned HTTP 503 because no local database is configured. This is the expected fail-closed state.
- Docker is not installed, so PostGIS, SQL migration application and live database readiness could not be tested.
- Current CivicWatch update: workspace lint, workspace type-check, production build and focused Prettier formatting passed. The local preview returned HTTP 200 for `/`, all three community routes, `/admin`, and representative admin routes `/admin/incidents`, `/admin/early-warning` and `/admin/administration`. API `/api/v1/health` returned HTTP 200. No tests were run.
- Homepage update: Prettier check, homepage ESLint and web TypeScript check passed. The running local preview returned HTTP 200 for `/` and rendered the new homepage heading. No tests were run.
- Report/admin workflow update: Prettier check, focused web ESLint and TypeScript check passed. The dev server returned HTTP 200 for `/workspace/report`, `/admin`, `/admin/reports`, `/admin/incidents`, `/admin/verification`, `/admin/area-analysis`, and `/admin/administration`; removed `/admin/maps` and `/admin/research` routes returned 404. The report page contains the synthetic-map label and expanded taxonomy; the admin queue contains only clearly labeled fictional rows. No tests or production build were run.
- Community preferences update: English/Kiswahili selection and light/dark theme toggle are available on the homepage and community workspace, with choices remembered in first-party cookies. Community routes and reporting preview copy switch languages; the lamp icon toggles the theme. Web lint, type-check and production build passed. No tests were run.
- Admin and sitewide design update: Merged incident and source review into one Review module, linked report cards to their review entry, reduced Overview metrics to report count/latest item, removed the unsupported evidence-files row, and clarified that the public form is a preview. Restyled the homepage with transparent, floating glass header/footer/service cards, used the supplied transparent CW monogram at each brand mark, and carried the glass treatment through community/admin workspaces. Areas & trends keeps its clearly disconnected map state. Web lint, type-check, production build, and focused Prettier formatting passed. No tests were run.
- Theme update: Replaced the muddy slate treatment in all community/admin workspaces with pale-blue glass surfaces, white cards, navy text, and clearer blue active states; removed dark photo banners from workspace module intros and overrode the admin-specific dark sidebar rules. Corrected report safety and service notices to use the blue palette. The CW logo background is transparent in both workspaces. Kept the public homepage photo-led and changed the admin login to a brighter blue frosted-glass card over its full-screen image. Visually reviewed all community/admin module routes and login locally; web lint, type-check, production build and Prettier formatting passed. No tests were run.

## Known gaps and risks

- OIDC login and server-side authorization guards/policies are not implemented. Role/permission tables have no seeded grants, and no authentication policy is active.
- Vercel Authentication is enabled for CIVICWATCH preview deployments. Preview access is limited to Vercel team members; public production admin routes redirect to `/admin/login`.
- Authentication, server-enforced authorization, persistent incident/report workflows, dashboard metrics, map queries and analytics are not implemented. The report preview sends only fictional content to a loopback-only development endpoint; it does not persist entries. Real incident submissions remain disabled.
- Photo uploads and browser location are disabled. Do not enter real incident details in the preview.
- Hotspot analysis is not active. No incident data, authoritative boundaries, analysis methodology or public suppression rules are connected.
- The identity/audit migration has not been applied. No live or personal data belongs in this repository.
- No identity provider, object storage, map tile source, external dataset or paid service has been selected. Vercel hosts protected preview deployments; production deployment is not configured.
- The database service and migration runner have not been exercised against PostgreSQL/PostGIS because Docker is unavailable.

## Next actions

1. Set up the documented local PostGIS service when Docker is available, then verify the reviewed migration and API readiness.
2. Keep public incident intake, photo upload, precise location, hotspot outputs and authority referrals disabled until access control, secure storage, review policy and governance are in place.
3. Define and review election-period aggregation and human-review methodology before implementing hotspot analysis.
4. Implement authentication and server-side authorization before connecting any community intake data to admin review. Keep GPS and live hotspot data disabled until a reviewed privacy, aggregation, and access-control design exists.
