# KPIP — Codex Project Instructions

## Authority and scope

- Read `docs/PRD.md` and `docs/CODEX_IMPLEMENTATION_GUIDE.md` before substantive work.
- The PRD defines product requirements. The implementation guide defines the approved technical approach. If they conflict, stop and explain the conflict; do not silently choose.
- The project is an independent, non-partisan peace intelligence platform. The initial controlled pilot is Nairobi County.
- Protect people and sources. Privacy, safety, verification, auditability and human review are core requirements.

## Approved technical baseline

- TypeScript monorepo using pnpm workspaces.
- Next.js App Router frontend.
- NestJS REST API.
- PostgreSQL 18.x + PostGIS 3.7.x baseline.
- Drizzle ORM and reviewed SQL migrations.
- MapLibre GL JS for web maps; QGIS for internal GIS work.
- Python for reproducible analytics.
- Docker Compose for local development.
- Modular monolith first. No microservices or Kubernetes for the initial pilot.

## Non-negotiable rules

- Do not begin large implementation work until the user approves the architecture and backlog.
- Work in small, reviewable steps; do not attempt to build the whole platform in one task.
- Never invent requirements, partnerships, legal approvals, datasets or API access.
- Ask before adding paid services, new infrastructure, dependencies with material security implications, or changing architecture.
- Never commit secrets, tokens, credentials, `.env` files or private keys.
- Never use real personal, confidential or highly restricted data in fixtures, logs, prompts or development environments.
- Enforce authorization on the server for every protected operation.
- Keep reporter identities separate from general incident intelligence.
- Do not expose reporter identities, exact sensitive coordinates or protected locations in public views.
- Do not implement political profiling, ethnicity-based risk scoring, covert surveillance, private-message scraping or automated law-enforcement dispatch.
- AI must not independently verify incidents, label individuals/communities as threats or issue operational warnings.
- Require human review for security-sensitive changes, authorization changes, migrations and publication workflows.

## Engineering standards

- Use strict TypeScript; avoid `any`.
- Validate all untrusted input.
- Keep controllers thin and domain logic in services.
- Add tests for behavior changes.
- Review generated SQL migrations before applying them.
- Do not run destructive migrations without explicit approval and a verified backup.
- Run available formatting, lint, type-check, test and build commands after changes.
- Report exactly what was and was not tested. Never claim a check passed if it was not run.
- Update documentation when architecture, setup or behavior changes.

## First-session behavior

When first opening this repository, inspect the workspace and read the two project documents. Produce an architecture and implementation plan mapped to PRD requirements. Do not scaffold or modify code until the user approves that plan.
