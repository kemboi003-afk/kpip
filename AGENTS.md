# CivicWatch project instructions

## Product and safety

- Read `docs/PRD.md` and `docs/CODEX_IMPLEMENTATION_GUIDE.md` before substantive product or architecture work. `docs/CODEX_MASTER_BUILD_SPEC.md` adds execution and documentation requirements.
- CivicWatch is an independent, non-partisan peace intelligence platform. Initial pilot geography is Nairobi County.
- Protect people and sources. Privacy, safety, verification, auditability and human review are core requirements.
- Use synthetic data only in development. Never invent partnerships, legal approvals, datasets, API access, institutional status or outcomes.
- Never implement political profiling, protected-trait risk scoring, covert surveillance, private-message scraping, individual/community threat labeling, or automated security dispatch.
- AI may assist analysts only; it must not independently verify incidents or issue warnings.

## Architecture

- Use a strict TypeScript pnpm monorepo: Next.js App Router, NestJS modular-monolith REST API, PostgreSQL/PostGIS, Drizzle, shared contracts/UI packages, MapLibre, and Python analytics where justified.
- Keep the pilot deployment-agnostic. No microservices, Kubernetes, Redis or paid services without a documented need and approval.
- Enforce authorization server-side for every protected operation. Separate reporter identities/contact data from incident intelligence. Never expose identities, restricted evidence or precise sensitive locations in public outputs.
- Review generated SQL migrations before applying them. Do not run destructive migrations without explicit approval and a verified backup.
- Do not commit secrets, credentials, tokens, private keys or `.env` files.

## Work standards and approval gates

- Work in small, reviewable stages; preserve existing useful work and update documentation with actual capabilities.
- Add tests for behavior changes and run the relevant formatting, lint, type-check, test and build commands. Report checks accurately.
- Ask before paid services, new infrastructure, external data providers, live sensitive data, material authentication/authorization/data-classification changes, destructive migrations, public sensitive releases, or production deployment.
- Never claim a feature, security control, test or deployment is complete unless it was implemented and verified.
