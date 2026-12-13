# CivicWatch Codex Implementation Guide

**Purpose:** Engineering companion to the master Product Requirements Document (PRD v1.1)  
**Status:** Initial implementation baseline  
**Date:** 28 November 2026

## 1. How to use this document

This is the engineering execution guide for Codex in Visual Studio Code. It does not replace the master PRD. The PRD defines product behavior and institutional requirements; this guide defines the implementation approach.

Keep both files in the repository:

- `docs/PRD.md` — product requirements and acceptance criteria.
- `docs/CODEX_IMPLEMENTATION_GUIDE.md` — architecture and implementation sequence.
- `AGENTS.md` — concise, persistent instructions Codex must follow.

Codex should read these documents from the workspace. Do not repeatedly paste the entire PRD into every prompt. For each task, reference the relevant PRD section and ask for a focused change.

## 2. Approved architecture

### Application shape

- TypeScript monorepo managed with pnpm workspaces.
- Next.js App Router frontend.
- NestJS REST API backend.
- PostgreSQL 18.x with PostGIS 3.7.x as the system of record.
- Drizzle ORM for typed database access and reviewed migrations; use explicit SQL for advanced PostGIS queries.
- MapLibre GL JS for interactive maps.
- Python analytics workspace for reproducible research and geospatial analysis.
- Docker Compose for local infrastructure.
- Modular monolith initially. No microservices or Kubernetes for the pilot.

### Runtime and release policy

- Node.js 26 LTS.
- Use current stable compatible releases of Next.js, React, NestJS, TypeScript, Drizzle and supporting packages at project initialization.
- Do not use alpha, beta, release-candidate or canary packages in production.
- PostgreSQL 18.x is the baseline. Evaluate PostgreSQL 19 only after verifying the complete provider/PostGIS/driver/migration compatibility matrix.
- Pin dependencies in `pnpm-lock.yaml`; use controlled, reviewed updates.

### Suggested repository structure

```text
civicwatch/
├── AGENTS.md
├── README.md
├── docs/
│   ├── PRD.md
│   ├── CODEX_IMPLEMENTATION_GUIDE.md
│   ├── architecture/
│   │   ├── system-context.md
│   │   ├── architecture.md
│   │   ├── data-model.md
│   │   ├── security-threat-model.md
│   │   └── adr/
│   ├── methodology/
│   └── operations/
├── apps/
│   ├── web/                 # Next.js frontend
│   └── api/                 # NestJS backend
├── packages/
│   ├── contracts/           # Shared Zod schemas and API types
│   ├── ui/                  # Shared accessible UI components
│   ├── config/              # Shared lint/TypeScript configuration
│   └── tooling/
├── analytics/
│   ├── notebooks/
│   ├── src/
│   └── tests/
├── infrastructure/
│   ├── docker/
│   └── deployment/
├── scripts/
└── .github/
    └── workflows/
```

Codex must not generate the entire structure blindly. First inspect the repository, propose the structure, and create it only after approval.

## 3. Core engineering standards

### TypeScript

- Enable strict TypeScript settings.
- Avoid `any`; use explicit types and safe narrowing.
- Keep shared API contracts in `packages/contracts`.
- Validate all untrusted input at the API boundary.
- Keep controllers thin and business logic in domain/application services.

### Backend modules

Create domain modules for identity/access, organizations, incidents, reports, sources/evidence, verification, geospatial data, risk assessments, warnings, referrals/interventions, humanitarian impact, publications and audit/data governance.

Enforce authorization in the backend for every protected action. Frontend visibility rules are usability features, not security controls.

### Database

- Use UUID primary keys.
- Use UTC timestamps and record time precision/uncertainty.
- Keep raw submissions distinct from normalized incidents.
- Preserve source provenance, verification history and correction history.
- Use PostGIS geometry types and spatial indexes where required.
- Keep reporter identity/contact data separated from general incident data.
- Create migrations and review generated SQL before applying it.
- Do not run destructive migrations without explicit approval and a tested backup.
- Never seed real personal or sensitive information.

### Security and privacy

- Use an OIDC-compatible identity provider with MFA support; do not invent custom authentication cryptography.
- Implement RBAC and least privilege.
- Protect confidential and highly restricted records with record-level checks.
- Use private object storage for evidence.
- Validate uploads and plan malware scanning.
- Keep secrets in environment variables/secret management, never source control.
- Include audit events for sensitive reads, exports and mutations.
- Do not expose exact sensitive coordinates or reporter identities in public APIs/maps.
- Do not implement political profiling, ethnicity-based risk scoring, covert monitoring or private-message scraping.
- AI may assist analysts but may not independently verify events, classify people/communities as threats or issue operational warnings.

### Quality

- Add tests for every behavior change.
- Include unit, integration and end-to-end coverage for critical workflows.
- Use Playwright for key browser journeys.
- Run formatting, lint, type checks, tests and production build before declaring a task complete.
- Document commands and any checks that could not be run.
- Keep changes small and reviewable.

## 4. Development sequence

### Stage 0 — Discovery and architecture (no feature coding)

1. Inspect the existing workspace and report its contents.
2. Read `docs/PRD.md` and this guide.
3. Identify unresolved product, legal, data and technical decisions.
4. Propose the monorepo structure and module boundaries.
5. Draft system context, architecture, data model, threat model and initial ADRs.
6. Produce an implementation backlog mapped to PRD acceptance criteria.
7. Stop and request approval before scaffolding the application.

### Stage 1 — Repository foundation

- Initialize pnpm workspace and shared TypeScript/lint configuration.
- Add formatting, linting, type-checking and test commands.
- Add Docker Compose for PostgreSQL/PostGIS.
- Add CI workflow.
- Add health checks and environment validation.
- Do not add real data.

### Stage 2 — Identity and access foundation

- Integrate an OIDC identity provider.
- Define users, organizations, memberships, roles and permissions.
- Add MFA policy for privileged roles.
- Add audit logging.
- Test denied access as carefully as successful access.

### Stage 3 — Incident and report foundation

- Implement raw report intake and normalized incident records separately.
- Add source provenance, evidence metadata, duplicate linking and verification state transitions.
- Add safe reporting forms and reference numbers.
- Protect reporter data and restrict evidence access.

### Stage 4 — Geospatial and dashboard

- Add authoritative Nairobi County administrative boundaries.
- Add PostGIS spatial queries and MapLibre rendering.
- Build aggregated dashboard indicators.
- Ensure public views generalize or suppress sensitive locations.

### Stage 5 — Early warning and response

- Implement transparent, documented indicators and analyst review.
- Add warning review, approval, expiry and audit workflow.
- Add partner referrals and intervention tracking.
- Do not automate law-enforcement dispatch or operational action.

### Stage 6 — Humanitarian, research and publications

- Add aggregated humanitarian impact records.
- Add sourced analytical reports and publication review.
- Include reporting period, methodology, uncertainty and limitations.

### Stage 7 — Controlled pilot readiness

- Complete threat modelling, privacy assessment and security testing.
- Verify backups and restoration.
- Run synthetic/historical scenarios.
- Train a limited set of authorized users.
- Confirm governance and incident response procedures before live sensitive data.

## 5. First task for Codex

Use this prompt after placing the PRD, this guide and `AGENTS.md` in the project workspace:

> Read `AGENTS.md`, `docs/PRD.md` and `docs/CODEX_IMPLEMENTATION_GUIDE.md` completely. Do not write application code, install dependencies, initialize frameworks or modify files yet. Inspect the current workspace and report: (1) what already exists, (2) any conflicts or gaps between the documents, (3) recommended architecture and module boundaries, (4) proposed repository tree, (5) initial database entities and relationships, (6) security/privacy risks and mitigations, (7) a phased backlog mapped to PRD sections and acceptance criteria, and (8) decisions that require my approval. Treat the Nairobi County controlled pilot and protection of reporters as core constraints. Do not invent institutional partnerships, legal approvals or data access. Stop after presenting the plan and wait for my approval.

## 6. Task prompt template for later work

> Implement only [specific feature/task] from PRD section [X]. First inspect the relevant code and explain the proposed change. Preserve existing architecture and security rules. Add/update tests. Do not modify unrelated modules. After implementation, run the relevant lint, type-check, test and build commands, then summarize changed files, decisions, test results and remaining risks.

## 7. Required human approvals

Codex must request human approval before:

- Choosing a hosting provider or moving data to a third party.
- Introducing a new paid service or external data provider.
- Changing authentication, authorization or data classification.
- Applying destructive database migrations.
- Collecting or importing real personal, confidential or highly restricted data.
- Publishing a warning, incident or dataset.
- Deploying to production.
- Changing the approved architecture materially.

## 8. Technical references

Use official documentation and verify compatibility at implementation time:

- Next.js: https://nextjs.org/docs
- NestJS: https://docs.nestjs.com/
- Node.js releases: https://nodejs.org/en/about/previous-releases
- PostgreSQL version policy: https://www.postgresql.org/support/versioning/
- PostGIS release notes: https://postgis.net/docs/release_notes.html
- Drizzle PostgreSQL: https://orm.drizzle.team/docs/get-started-postgresql
- Drizzle PostGIS: https://orm.drizzle.team/docs/extensions
- MapLibre: https://maplibre.org/
- Codex IDE: https://learn.chatgpt.com/docs/codex/ide
- Codex AGENTS.md: https://learn.chatgpt.com/docs/agent-configuration/agents-md
- OWASP ASVS: https://owasp.org/www-project-application-security-verification-standard/
