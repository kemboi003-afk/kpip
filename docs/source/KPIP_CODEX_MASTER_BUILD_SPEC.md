# KPIP --- CODEX MASTER BUILD SPECIFICATION

**Document type:** Single master engineering and execution specification
for Codex\
**Project:** Kenya Peace Intelligence Platform (KPIP)\
**Parent initiative:** Kenya Peace Intelligence Initiative (working
institutional name; not legally finalized)\
**Version:** 1.0\
**Date:** 28 November 2026\
**Initial operating geography:** Nairobi County, Kenya\
**Document authority:** This document is the primary instruction and
build specification for Codex in this repository.

---

# 0. EXECUTIVE DIRECTIVE TO CODEX

You are the lead software architect and implementation agent for the
Kenya Peace Intelligence Platform (KPIP).

Your responsibility is to build one integrated, secure, maintainable web
platform for responsible peace and conflict intelligence. This is not a
collection of unrelated websites or disconnected applications. It is one
platform with interconnected modules, a shared identity and
authorization system, a central data model, common audit controls, and
consistent user experience.

**You are expected to execute the engineering work directly**, not
merely provide advice or a high-level plan. Inspect the existing
workspace, organize it according to this specification, implement the
system in small verified stages, run tests and checks, and keep
documentation current.

Do not stop after producing a plan. Start implementation after your
initial inspection, unless a decision falls within the explicit
human-approval gates in this document. You may make reversible, low-risk
engineering decisions that are consistent with this specification.
Record material decisions in Architecture Decision Records (ADRs).

Do not ask the user to approve every ordinary file, component, migration
draft, or development step. Do ask before actions that could expose
people, incur costs, create legal commitments, destroy data, or affect
production.

## 0.1 Operating rules

1.  Read this entire document before substantive work.
2.  Inspect the repository before changing it. Preserve useful existing
    work; do not overwrite blindly.
3.  If the workspace is empty, create the repository structure in
    Section 4.
4.  If the workspace already contains code, assess it, map it to this
    specification, and adapt it without unnecessary rewrites.
5.  Work in small, coherent stages. After each stage, run the relevant
    checks and fix failures before moving on.
6.  Keep a concise `docs/BUILD_STATUS.md` updated with completed work,
    current stage, commands run, known failures, risks and next actions.
7.  Keep `docs/DECISIONS.md` or individual ADRs for material
    architectural decisions.
8.  Never claim a feature, test, integration, security control or
    deployment is complete unless it has actually been implemented and
    verified.
9.  If a requirement is ambiguous, choose the safest reversible
    interpretation, record the assumption, and continue where possible.
    Ask only when the ambiguity materially affects safety, privacy,
    legal compliance, cost, or core product behavior.
10. Do not fabricate external data, institutional partnerships, official
    endorsements, legal approvals, credentials, user activity, incident
    records or successful outcomes.

## 0.2 Human-approval gates

Stop and request explicit approval before: - Purchasing, subscribing to,
or enabling a paid service. - Creating cloud resources that may incur
charges. - Sending real data to an external provider or AI service. -
Importing personal, confidential, highly restricted or live
community-report data. - Enabling public submissions that could collect
sensitive information. - Publishing real incident records, warnings,
risk assessments or sensitive maps. - Changing authentication,
authorization or data-classification policy materially. - Applying
destructive database migrations or deleting user data. - Deploying to
production or changing production infrastructure. - Making legal
filings, claiming legal status, or representing a partnership. -
Enabling an external data feed where licensing, terms or access rights
are unclear.

For normal local development using synthetic data, proceed without
waiting.

---

# 1. PROJECT IDENTITY AND PURPOSE

## 1.1 Working identity

- Product name: **Kenya Peace Intelligence Platform (KPIP)**.
- Parent initiative: **Kenya Peace Intelligence Initiative** (working
  name only).
- The institutional name is not finalized. Do not invent or treat a
  proposed name as legally registered.
- Initial controlled pilot: Nairobi County, Kenya.
- Long-term direction: a Kenya-wide platform, with potential regional
  expansion only after evidence, governance, partnerships and capacity
  support it.

## 1.2 Vision

Develop an integrated digital platform that enables responsible
collection, verification, analysis, visualization and coordination of
conflict-related information to support early warning and violence
prevention.

## 1.3 Mission

Provide authorized researchers, analysts, community peace monitors and
peacebuilding coordinators with a secure and accountable environment for
understanding conflict-related developments and supporting appropriate
preventive action.

## 1.4 Core product outcomes

The platform should help authorized users: - Record conflict-related
reports in a structured manner. - Assess sources and evidence. - Verify,
dispute, correct or reject information through documented workflows. -
Understand geographic and temporal patterns. - Identify indicators that
may warrant analyst attention. - Produce carefully qualified
early-warning assessments. - Track approved referrals and peacebuilding
interventions. - Monitor aggregated humanitarian impacts. - Publish
research and public information with methodology, sources and
limitations.

The platform must not claim that it has prevented violence or saved
lives merely because it has collected reports or issued warnings. Such
claims require credible outcome evaluation.

## 1.5 Institutional principles

- Non-partisanship and independence.
- Evidence-based analysis.
- Do no harm.
- Human dignity and protection of life.
- Source confidentiality.
- Data minimization and purpose limitation.
- Transparency about methods, uncertainty and limitations.
- Accountability, auditability and correction.
- Human review of consequential analytical decisions.
- Respect for Kenyan law and applicable data-protection requirements.

---

# 2. PRODUCT SCOPE: ONE INTEGRATED PLATFORM

Build the following eight interconnected modules. They must share
authentication, authorization, core data contracts, audit logging,
navigation, design system and reporting conventions.

## Module 1 --- Intelligence dashboard

Purpose: give authorized users an aggregated view of conflict and
peacebuilding developments.

Features: - National overview interface designed for future expansion. -
Nairobi County pilot filter and geographic focus. - Aggregated incident
counts and trends. - Counts by category, verification status, time
period and administrative area. - Active analyst-reviewed warnings. -
Reports awaiting screening or verification. - Recent approved
publications. - Preventive response activity summaries. - Filters for
date range, county, sub-county, category and status. - Visible data
freshness, reporting period and source/methodology context. - Role-aware
views. Public dashboards must only show approved, safe aggregates.

Acceptance: - Dashboard numbers are derived from database records, not
hard-coded demo counters. - Restricted reporter details, source
identities and sensitive coordinates never appear in dashboard
payloads. - Every chart or map communicates its reporting period and
relevant caveats.

## Module 2 --- Conflict incident management

Purpose: maintain structured, searchable incident records.

Initial categories: 1. Armed conflict and battles. 2. Violence against
civilians. 3. Protests and demonstrations. 4. Riots and violent public
disorder. 5. Election-related violence. 6. Communal and intercommunal
conflict. 7. Political intimidation and violence. 8. Hate speech and
incitement-related incidents. 9. Explosions and remote violence. 10.
Other relevant peace and security developments.

Incident fields should include: - UUID. - Title and concise
description. - Category and optional subcategory. - Event date/time or
date range. - Time precision and uncertainty. - County and optional
sub-county. - Generalized location and restricted precise location where
justified. - Source references. - Linked reports and evidence
metadata. - Verification state and confidence assessment. - Analyst
notes. - Related incidents. - Assigned reviewer. - Created/updated
timestamps and actor. - Publication classification.

Keep original incoming reports separate from normalized incident
records. Multiple reports may refer to one incident. One report must not
automatically become a verified incident.

Incident workflow:
`received → screening → under_verification → analyst_review → approved_for_internal_or_public_use → monitoring → closed_or_archived`

Also support explicit `corroborated`, `verified`, `disputed`, `rejected`
and `withdrawn/corrected` states as defined in workflow rules. Enforce
valid transitions in the backend, not only in the UI. Preserve history.

## Module 3 --- Community reporting

Purpose: provide safe, accessible reporting for authorized peace
monitors and, only after readiness approval, the public.

Initial local-development features: - Responsive report intake form. -
Report reference number. - Incident category, approximate date, general
location and description. - Optional source type and supporting
attachment metadata. - Optional contact details stored separately from
the report body. - Consent and privacy acknowledgement. - Anonymous
submission design where legally and operationally appropriate. -
Duplicate candidate detection for staff review. - Submission status and
safe follow-up design.

Safety: - Do not require reporters to approach dangerous places or
collect evidence. - Never expose reporter identity or exact reporter
location in public maps or normal incident views. - Do not promise
absolute anonymity unless the technical and operational design can
support it. - Do not enable public live reporting in production until
legal, privacy, security, staffing and incident-response readiness are
approved. - In development, use synthetic data only.

## Module 4 --- Verification and source management

Purpose: make evidence quality, provenance and corrections visible.

Source categories: - Established media organizations. - Official
institutional publications. - Research organizations. - Humanitarian
organizations. - Authorized community peace monitors. - Direct community
submissions. - Other independently assessable sources.

Features: - Source registry and source type. - Provenance and
citation/reference details. - Reliability assessment with documented
criteria. - Evidence metadata and restricted attachment access. -
Independent corroboration tracking. - Contradiction and duplicate
handling. - Reviewer assignment and notes. - Verification decisions and
reasons. - Correction, retraction and version history. - Audit of
sensitive source/evidence access.

Verification states: - Received. - Screening. - Under verification. -
Corroborated. - Verified. - Disputed. - Rejected. - Closed.

Do not equate the number of submissions with independent corroboration.
Record whether sources are genuinely independent where that can be
assessed. A verification decision must be attributable to a human
reviewer and supported by recorded reasoning.

## Module 5 --- Early warning and risk analysis

Purpose: identify patterns and conditions that may warrant preventive
attention.

Potential indicators: - Changes in frequency of verified incidents. -
Repeated incidents in a geographic area. - Escalating public
demonstrations or violent disorder. - Credible, independently assessed
threats or intimidation. - Publicly documented inflammatory rhetoric,
with careful context and review. - Relevant humanitarian and
displacement developments. - Historical patterns, where data quality and
comparability are documented.

Initial implementation: - Transparent rules-based indicators. -
Historical trend comparisons. - Geographic aggregation. -
Analyst-entered contextual notes. - Risk assessment records with
supporting evidence. - Draft warning generation. - Review, approval,
expiry and withdrawal workflows.

Risk levels: - Low concern. - Elevated concern. - High concern. -
Critical concern.

These describe assessed conditions, not certainty that violence will
occur. Each assessment must state: - Geographic scope. - Assessment date
and validity period. - Evidence and indicators. - Confidence level. -
Known data gaps and uncertainty. - Methodology/version. - Analyst and
reviewer. - Recommended preventive considerations. - Approval state and
expiry.

AI may assist with summarization, translation, duplicate suggestions and
pattern exploration only when approved and appropriately safeguarded. AI
must never independently verify events, label people or communities as
threats, or publish/issue operational warnings. Do not build predictive
AI as a substitute for validated evidence and human review.

## Module 6 --- Peace response and intervention tracking

Purpose: connect approved analysis to responsible peacebuilding
follow-up.

Features: - Partner directory with verified status and contact
permissions. - Preventive recommendations. - Referral records. -
Assigned response coordinator. - Referral dates and channel. - Partner
acknowledgement. - Intervention status. - Outcome notes and
evaluation. - Follow-up dates and closure. - Access restrictions for
partner-specific records.

Workflow:
`warning_reviewed → recommendation_approved → partner_selected → referral_authorized → acknowledgement_recorded → intervention_updated → outcome_reviewed → closed_or_monitoring`

Do not automatically dispatch police, military or security personnel. Do
not publicly identify alleged perpetrators or publish unverified
allegations. Do not assume a partner exists or has agreed to
participate; partner records must distinguish proposed, contacted,
verified and formally participating organizations.

## Module 7 --- Humanitarian impact monitoring

Purpose: monitor aggregated effects of conflict on communities.

Categories: - Reported displacement. - Healthcare access disruption. -
Education disruption. - Food and water insecurity. - Infrastructure
damage. - Humanitarian assistance requirements. - Aggregated community
vulnerability observations.

Features: - Linked impact records. - Reporting period and source. -
County/sub-county aggregates. - Situation summaries. - Historical
comparison. - Exportable reports with access control.

Restrict household-level and identifiable information. Avoid collecting
sensitive personal data unless there is a documented lawful basis,
necessity, safeguards and explicit approval.

## Module 8 --- Research, analytics and publications

Purpose: turn verified and qualified information into useful research
products.

Publication types: - Monthly Kenya Peace and Conflict Monitor. - County
Peace Profiles. - Election Peace and Risk Assessments. - Conflict Trend
Reports. - Humanitarian Situation Briefs. - Annual Peace and Security
Report. - Special Research and Policy Briefs.

Features: - Research workspace. - Charts and statistical outputs. -
Geographic summaries. - Source citations and bibliography. -
Draft/review/approval/publish workflow. - PDF export. - Publication
archive. - Public/internal/restricted classification. - Reporting
period, methodology, data cutoff, limitations and corrections.

Do not publish automatically from raw reports or unreviewed AI output.

---

# 3. USERS, ROLES AND AUTHORIZATION

Implement server-enforced role-based access control (RBAC), with least
privilege and room for organization-scoped permissions.

Initial roles: 1. Super Administrator --- technical configuration;
tightly controlled. 2. Institutional Administrator --- authorized
institutional settings and user administration. 3. Research Analyst ---
analysis and research. 4. Verification Officer --- screening and
verification decisions. 5. Peace Monitor --- authorized report
submission and limited status access. 6. Response Coordinator ---
approved referrals and intervention tracking. 7. Partner Viewer ---
explicitly shared, restricted records. 8. Public User --- approved
public pages and publications.

Requirements: - Users may belong to organizations. - Membership and role
assignments must be explicit and auditable. - Avoid one universal
administrator permission that exposes every restricted record. - Enforce
authorization in API services and database query boundaries. - Use MFA
for privileged roles through a reputable OIDC identity provider. - Use
secure session handling and account recovery. - Log sensitive reads,
exports, permission changes and mutations. - Test denied access as
carefully as successful access. - Never trust client-side role checks as
the security boundary.

Do not implement custom cryptography or store plaintext passwords.
Prefer OIDC integration. For local development, use a documented
mock/development identity mode that cannot be enabled accidentally in
production.

---

# 4. REPOSITORY ORGANIZATION

Create or adapt this structure. Do not create empty folders without
purpose; add meaningful README files only where they help.

```text
kpip/
├── AGENTS.md
├── README.md
├── .gitignore
├── .editorconfig
├── .env.example
├── package.json
├── pnpm-workspace.yaml
├── pnpm-lock.yaml
├── tsconfig.base.json
├── eslint.config.js
├── prettier.config.js
├── docs/
│   ├── CODEX_MASTER_BUILD_SPEC.md
│   ├── BUILD_STATUS.md
│   ├── SYSTEM_OVERVIEW.md
│   ├── ARCHITECTURE.md
│   ├── DATA_MODEL.md
│   ├── ACCESS_CONTROL_MATRIX.md
│   ├── SECURITY_THREAT_MODEL.md
│   ├── PRIVACY_AND_DATA_GOVERNANCE.md
│   ├── API_CONVENTIONS.md
│   ├── TEST_STRATEGY.md
│   ├── DEPLOYMENT_AND_OPERATIONS.md
│   ├── METHODOLOGY/
│   │   ├── INCIDENT_TAXONOMY.md
│   │   ├── VERIFICATION_STANDARD.md
│   │   └── EARLY_WARNING_METHODOLOGY.md
│   └── adr/
│       └── 0001-initial-architecture.md
├── apps/
│   ├── web/                 # Next.js App Router frontend
│   └── api/                 # NestJS REST API
├── packages/
│   ├── contracts/           # Shared Zod schemas and API types
│   ├── ui/                  # Shared accessible components/design system
│   ├── config/              # Shared lint/TypeScript config
│   └── tooling/             # Shared test/dev helpers where justified
├── analytics/
│   ├── README.md
│   ├── pyproject.toml
│   ├── src/
│   ├── notebooks/
│   └── tests/
├── infrastructure/
│   ├── docker/
│   │   └── docker-compose.yml
│   ├── database/
│   └── deployment/
├── scripts/
└── .github/
    └── workflows/
```

Rules: - Use pnpm workspaces. - Keep frontend and API independently
runnable but part of one monorepo. - Keep domain contracts shared and
version-controlled. - Do not split into microservices for the pilot. -
Do not add Kubernetes. - Keep Python analytics separate from
transactional API logic. - Do not place secrets in repository files. -
Add real files only when their implementation is useful.

---

# 5. APPROVED TECHNICAL BASELINE

Use stable, compatible releases at implementation time. Verify official
release and compatibility information before selecting exact package
versions. Pin exact dependency versions in the lockfile. Do not blindly
install `latest` or use alpha, beta, canary or release-candidate
versions in production.

---

Concern Baseline

---

Runtime Node.js 26 LTS, if available and
compatible in the target
environment

Package manager pnpm

Monorepo pnpm workspaces; Turborepo optional
only if it adds real value

Frontend Next.js App Router, React,
TypeScript

UI styling Tailwind CSS

Accessible primitives Radix UI or equivalent
well-maintained accessible
primitives

Backend NestJS with TypeScript

API REST with OpenAPI 3.1

Validation Zod for shared contracts; NestJS
DTO validation at API boundaries

Database PostgreSQL 18.x conservative
baseline

Geospatial PostGIS 3.7.x, subject to verified
host compatibility

Data access Drizzle ORM plus reviewed SQL
migrations

Maps MapLibre GL JS

GIS desktop workflow QGIS

Analytics Python 3.x, Pandas, GeoPandas

Local infrastructure Docker Compose

Evidence files Private S3-compatible object
storage when approved; local
private storage adapter for
development

Tests Vitest or Jest; Supertest;
Playwright

CI GitHub Actions

Observability OpenTelemetry-compatible
instrumentation; Sentry or
equivalent only after
provider/privacy review

Background jobs Start with database-backed jobs;
add Redis/BullMQ only when a
demonstrated need exists

Identity OIDC provider with MFA support;
select provider only after
comparing cost, privacy, hosting
and operational needs

---

Version notes: - PostgreSQL 18.x is the conservative baseline. Evaluate
PostgreSQL 19 only after verifying the hosting provider, PostGIS build,
drivers, backup/restore and migration tooling together. - If Node.js 26
LTS is unavailable or unsupported by a required stable dependency or
deployment host, choose the latest supported Active LTS compatible with
the stack and record the decision. - Do not add paid hosting, paid
identity, map tiles, geocoding, AI or monitoring services without
approval. - MapLibre is a renderer; it does not itself provide a free,
unlimited production tile service. Use a suitable licensed tile source
or self-hosted tiles only after evaluating terms, availability and
cost. - Never assume third-party datasets or APIs are free to reuse.
Verify licenses, terms, attribution and permitted use before
integration.

---

# 6. ARCHITECTURE RULES

## 6.1 Overall architecture

Use a TypeScript monorepo with: - Next.js web application. - NestJS
modular-monolith API. - PostgreSQL/PostGIS system of record. - Shared
contracts package. - Shared UI package. - Python analytics workspace. -
Private evidence storage adapter. - Background job mechanism only when
needed.

## 6.2 Backend domain modules

Organize NestJS into domain modules: - identity - organizations -
memberships - incidents - reports - sources - evidence - verification -
geospatial - risk-assessments - warnings - referrals - interventions -
humanitarian-impact - research - publications - audit - data-governance

Controllers should be thin. Business rules belong in services/domain
logic. Database access should be isolated and testable.

## 6.3 Frontend application areas

Suggested authenticated areas: - `/app/dashboard` - `/app/incidents` -
`/app/reports` - `/app/verification` - `/app/sources` - `/app/maps` -
`/app/early-warning` - `/app/responses` - `/app/humanitarian` -
`/app/research` - `/app/publications` - `/app/admin`

Public areas: - `/` - `/about` - `/methodology` - `/publications` -
`/publications/[slug]` - `/contact` - `/report` only after the reporting
safety gate is approved.

All routes require deliberate authorization and safe empty/error/loading
states. Do not expose restricted data by rendering it and hiding it in
CSS.

## 6.4 API conventions

- Version routes under `/api/v1`.
- Document APIs using OpenAPI.
- Validate all request bodies, query parameters and uploaded metadata.
- Use consistent response/error structures.
- Use pagination for list endpoints.
- Use explicit filtering and sorting allowlists.
- Apply rate limits to authentication, reporting and sensitive
  endpoints.
- Use idempotency protection where duplicate submissions or retries
  could create harm.
- Return only fields authorized for the requesting user.
- Never return reporter contact details in ordinary incident
  endpoints.
- Keep audit events for sensitive operations.
- Use UTC timestamps and explicit time precision/uncertainty fields.

## 6.5 Data flow

Expected conceptual flow:

`Community/source report → secure intake → screening → source/evidence assessment → incident normalization/linking → verification → analyst review → internal intelligence/dashboard → warning assessment → human approval → authorized referral → intervention tracking → outcome review → approved research/publication`

A report is not automatically a verified incident. A risk score is not
automatically a warning. A warning is not automatically an instruction
to act.

---

# 7. INITIAL DATA MODEL

Design a normalized relational model. Produce an ERD in
`docs/DATA_MODEL.md` before implementing complex workflows. Use UUID
primary keys for externally referenced entities. Use created/updated
timestamps and actor references where appropriate.

Core entities (refine fields and relations during schema design): -
users - organizations - organization_memberships - roles - permissions -
role_permissions - user_role_assignments - incidents -
incident_categories - reports - report_contact_records (separate
restricted table) - sources - report_sources - evidence_records -
verification_assessments - verification_events -
incident_relationships - administrative_areas - incident_locations (with
restricted precision) - risk_assessments - risk_indicators - warnings -
warning_reviews - partner_directory - referrals - interventions -
humanitarian_impact_records - research_projects - publications -
publication_sources - audit_events - data_access_events -
attachments/object metadata - consent_records where required -
retention/legal-hold records where required

Data design requirements: - Separate raw reports from normalized
incidents. - Separate personally identifying reporter data from incident
intelligence. - Store sensitive location data separately or protect it
with strict record-level authorization. - Use PostGIS geometry with
spatial indexes for authorized spatial analysis. - Store
public/generalized geometry separately from precise restricted geometry
where necessary. - Record source provenance and evidence chain. - Record
verification history, changes, corrections and retractions. - Record
timestamps in UTC and preserve source-local context/time uncertainty. -
Add database constraints and indexes based on actual query patterns. -
Avoid storing unnecessary personal data. - Define retention/deletion
policies with legal and privacy review before production. - Do not
create fake real-world incident data. Use clearly synthetic fixtures.

---

# 8. SECURITY, PRIVACY AND SAFEGUARDING

Security and safety are foundational requirements, not a later
enhancement.

## 8.1 Non-negotiable prohibitions

Never implement: - Political profiling of individuals or groups. -
Ethnicity-based, religion-based or other protected-trait risk scoring. -
Covert surveillance of people. - Scraping private messaging groups or
private accounts. - Identification or labelling of
individuals/communities as threats. - Automated law-enforcement or
security dispatch. - Public disclosure of reporter identity or sensitive
source details. - Public exact coordinates where they could expose
vulnerable people or sensitive sites. - Automatic publication of
unverified allegations. - AI-only incident verification or operational
warning issuance.

## 8.2 Security controls

Implement and document: - Least-privilege RBAC. - Server-side
authorization for every protected action. - MFA for privileged users
through OIDC. - Secure session and cookie settings. - CSRF protection
where applicable. - Rate limiting and abuse controls. - Input validation
and output encoding. - Secure file upload validation, size/type limits
and malware scanning plan. - Private object storage; no public evidence
buckets. - Secrets via environment/secret manager, never source
control. - Encryption in transit and at rest where supported. - Audit
logging for sensitive access, exports and mutations. - Dependency and
secret scanning in CI. - Safe error handling without leaking sensitive
data. - Backup and restore procedures. - Threat model and security test
plan. - OWASP ASVS-aligned review.

## 8.3 Privacy controls

- Data minimization.
- Purpose limitation.
- Clear consent and privacy notice where relevant.
- Separate reporter contact data from report content.
- Restricted access to source identities and evidence.
- Data classification: Public, Internal, Confidential, Highly
  Restricted.
- Retention and deletion rules.
- Access and correction processes where legally applicable.
- Data protection impact assessment before high-risk live processing.
- Do not send personal or sensitive data to third-party AI providers.
- Generalize or suppress location data in public outputs.
- Document lawful basis and Kenyan legal review before live sensitive
  reporting.

Do not claim that the software alone guarantees legal compliance. Legal
and operational readiness require qualified human review.

---

# 9. USER EXPERIENCE AND DESIGN SYSTEM

Build a professional, credible institutional interface. Avoid a generic
template appearance.

Design principles: - Clear information hierarchy. - Calm, neutral
institutional visual language. - Accessible contrast and keyboard
navigation. - Responsive desktop, tablet and mobile layouts. -
Consistent spacing, typography, colors, forms, tables, filters, dialogs
and notifications. - Clear distinction between public and authenticated
workspaces. - Strong status labels and timestamps. - Visible
uncertainty, source and methodology information. - No sensationalist
red-alert styling for routine records. - No map markers or charts that
imply certainty beyond the underlying data.

Create shared components: - Application shell and role-aware
navigation. - Page headers and breadcrumbs. - Metric cards. - Data
tables with pagination and filters. - Form controls and validation. -
Status badges. - Confirmation dialogs. - Empty/loading/error states. -
Map legend and filter controls. - Evidence/source reference panels. -
Audit history panel. - Accessible chart containers.

Do not prioritize visual polish over correct access control, data
quality or workflows. However, the platform should be usable and
coherent from the first working release.

---

# 10. ANALYTICS, MAPS AND DATA SOURCES

## 10.1 Maps

Use MapLibre GL JS for map rendering and PostGIS for spatial
storage/querying.

Requirements: - Nairobi County pilot boundary. - Administrative area
filters where authoritative boundary data is available. - Aggregated
incident visualization. - Time and category filters. - Legend and data
freshness. - Public map generalization/suppression. - Restricted layers
only for specifically authorized roles. - No sensitive exact reporter
coordinates in public map payloads.

Do not download or import boundary data from unknown sources. Record
source, version, license, date and coordinate reference system.

## 10.2 External data sources

Potential sources may include public official releases, research
datasets and licensed conflict datasets. Treat each as a proposed
integration, not as approved access.

Before using a source: - Verify that it exists and is authoritative for
the intended purpose. - Review license, terms, attribution and
redistribution rights. - Record retrieval date and version. - Preserve
source provenance. - Check geographic and temporal coverage. -
Understand known biases and missing data. - Do not represent external
data as internally verified unless it has passed the platform's
methodology.

Do not scrape websites or bypass access restrictions. Do not assume API
access.

## 10.3 Analytical methodology

- Start with descriptive statistics and transparent rules.
- Record methodology version.
- Show missingness and uncertainty.
- Do not infer causality from correlation.
- Do not produce individual-level risk scores.
- Do not rank ethnic, religious or political communities as threats.
- Ensure risk indicators are interpretable and reviewable.
- Human analysts must review assessments before warning approval.

---

# 11. DEVELOPMENT PHASES --- EXECUTE IN ORDER

Codex should implement the platform incrementally. Do not attempt to
generate every module in one enormous code change. Complete each stage,
test it, update documentation and proceed.

## Stage 0 --- Workspace discovery and repository setup

Tasks: 1. Inspect current files, git status and existing project
configuration. 2. Identify existing code worth preserving. 3.
Create/adapt repository structure in Section 4. 4. Create `AGENTS.md`
based on this document's non-negotiable rules. 5. Copy this master
specification to `docs/CODEX_MASTER_BUILD_SPEC.md` if it is not already
there. 6. Create `README.md`, `.gitignore`, `.env.example`, workspace
config and build status. 7. Create architecture overview and initial
ADR. 8. Record assumptions and unresolved decisions.

Acceptance: - Repository structure is coherent. - No secrets are
committed. - Existing useful code is preserved. - Setup instructions are
documented.

## Stage 1 --- Engineering foundation

Tasks: 1. Configure pnpm workspaces and TypeScript strict mode. 2. Set
up formatting, linting and type-check scripts. 3. Create Next.js app in
`apps/web`. 4. Create NestJS app in `apps/api`. 5. Create shared
contracts and UI packages. 6. Configure Docker Compose for
PostgreSQL/PostGIS. 7. Add environment validation. 8. Add
health/readiness endpoints. 9. Add CI workflow for install, lint,
typecheck, tests and build. 10. Add baseline unit tests.

Acceptance: - Fresh clone setup is documented. - Web and API run
locally. - Database starts locally. - CI checks run. - No production
secrets or live personal data are present.

## Stage 2 --- Database and identity foundation

Tasks: 1. Produce ERD and migration strategy. 2. Implement initial
schema for users, organizations, memberships, roles, permissions and
audit events. 3. Select and integrate an OIDC provider only after
documenting the provider choice and any cost/privacy implications. If
approval is required, build the integration boundary and local mock mode
first. 4. Implement server-side authorization guards/policies. 5. Add
audit events for login/session/security and permission changes where
appropriate. 6. Add role and permission tests, including denied-access
cases. 7. Add MFA configuration guidance for privileged roles.

Acceptance: - Authentication works in local development. - Protected API
routes reject unauthorized requests. - Role checks are
server-enforced. - Audit events are generated for required operations. -
Production mode cannot silently use mock authentication.

## Stage 3 --- Incident, report, source and verification core

Tasks: 1. Implement incident categories and incident records. 2.
Implement raw report intake as a separate entity. 3. Implement separate
restricted reporter contact records. 4. Implement source registry and
evidence metadata. 5. Implement duplicate candidate linking (suggestion
only; no automatic merge). 6. Implement verification state machine and
transition validation. 7. Implement reviewer assignment and verification
notes. 8. Implement correction/retraction history. 9. Build staff UI for
incident and report workflows. 10. Build synthetic fixtures and tests.

Acceptance: - Reports can be received and screened. - Reports can be
linked to incidents without losing source provenance. - Verification
transitions are validated on the server. - Sensitive reporter fields are
inaccessible to unauthorized roles. - Changes are auditable. - Synthetic
data is clearly labelled.

## Stage 4 --- Geospatial and dashboard

Tasks: 1. Integrate authoritative Nairobi County administrative
boundaries after source/license review. 2. Implement PostGIS spatial
columns/indexes and query services. 3. Implement MapLibre map interface. 4. Implement dashboard metrics from real database queries. 5. Add
filters for date, area, category and verification state. 6. Implement
public aggregation/suppression rules. 7. Add tests proving sensitive
geometry and reporter fields are not returned to public endpoints.

Acceptance: - Authorized users can explore aggregated Nairobi pilot
information. - Public outputs do not expose precise sensitive
locations. - Map and dashboard show data freshness and caveats. - No
invented incident points or real-world claims appear in seed data.

## Stage 5 --- Early warning and risk review

Tasks: 1. Document initial indicator methodology. 2. Implement
transparent rules-based indicators. 3. Store indicator inputs,
methodology version and calculation timestamps. 4. Create analyst
assessment workflow. 5. Create warning draft, review, approval, expiry
and withdrawal lifecycle. 6. Require named human reviewer and approval. 7. Add warning audit history and evidence references. 8. Test
low-quality, missing and conflicting data cases.

Acceptance: - No warning is issued automatically. - Every assessment
displays uncertainty and limitations. - No person/community threat
labels or protected-trait scoring exist. - Expired/withdrawn warnings
are clearly represented.

## Stage 6 --- Response, humanitarian and research modules

Tasks: 1. Implement partner directory and partner verification states. 2. Implement referrals and intervention tracking. 3. Implement
aggregated humanitarian impact records. 4. Implement research workspace
and source citations. 5. Implement publication
draft/review/approval/publish workflow. 6. Add PDF export only after
content and access controls are correct. 7. Add tests for role-based
access and publication approval.

Acceptance: - Referrals are authorized and auditable. - No automated
security dispatch exists. - Humanitarian records avoid unnecessary
personal data. - Publications cannot bypass approval. - Public documents
disclose methodology, period, sources and limitations.

## Stage 7 --- Pilot readiness

Tasks: 1. Complete threat model and privacy assessment documentation. 2.
Complete security testing and dependency review. 3. Verify backups and
restore process. 4. Test synthetic/historical scenarios end-to-end. 5.
Test access control and public data suppression. 6. Document incident
response and breach escalation. 7. Document user training and operating
procedures. 8. Define pilot entry, pause and exit criteria. 9. Prepare
deployment plan but do not deploy without approval.

Acceptance: - Pilot readiness checklist is complete. - No unresolved
critical security issue is ignored. - Sensitive live reporting remains
disabled until human approval. - The system can be restored from
backup. - All claims about coverage and reliability are evidence-based.

---

# 12. TESTING AND QUALITY GATES

For every meaningful feature: - Unit tests for domain logic. - API
integration tests. - Authorization tests, including negative cases. -
Database migration tests. - Playwright end-to-end tests for critical
user journeys. - Validation tests for malformed and malicious input. -
Privacy tests for restricted fields and public responses. - Regression
tests for bug fixes.

Before declaring a stage complete, run applicable: - Formatting. -
Lint. - Type check. - Unit tests. - Integration tests. - End-to-end
tests where configured. - Production build.

If a check cannot run, state why and do not claim it passed.

Critical test journeys: 1. Authorized staff login. 2. Unauthorized user
denied access. 3. Peace monitor submits a synthetic report. 4.
Verification officer screens and verifies a report. 5. Analyst links
multiple reports to one incident. 6. Analyst creates a draft risk
assessment. 7. Reviewer approves or rejects a warning. 8. Response
coordinator creates an authorized referral. 9. Research analyst drafts a
publication. 10. Public user can access only approved public
information. 11. Public user cannot retrieve reporter identity,
restricted evidence or precise sensitive geometry. 12. Audit history
records sensitive operations.

---

# 13. ENVIRONMENTS, CONFIGURATION AND OPERATIONS

Environments: - Local development. - Automated test. - Staging. -
Production (only after approval).

Requirements: - `.env.example` contains variable names and safe
placeholders only. - `.env` files are gitignored. - Validate required
environment variables at startup. - Never log secrets or sensitive
personal information. - Separate environment credentials and storage
buckets. - Document migrations and rollback strategy. - Backups must be
encrypted and restoration tested. - Add health/readiness endpoints. -
Add structured logs with sensitive-field redaction. - Document
deployment and rollback. - Keep production data out of local fixtures.

Do not choose a hosting provider or create paid infrastructure without
user approval. Prepare a deployment-agnostic design first.

---

# 14. DOCUMENTATION CODEX MUST MAINTAIN

Keep these documents accurate as implementation evolves: - `README.md`
--- setup, scripts, architecture summary. -
`docs/CODEX_MASTER_BUILD_SPEC.md` --- this specification; amend only
when approved changes occur. - `docs/BUILD_STATUS.md` --- current stage,
completed work, tests, blockers, next actions. - `docs/ARCHITECTURE.md`
--- actual architecture, not merely intended architecture. -
`docs/DATA_MODEL.md` --- ERD, entities, relationships, constraints. -
`docs/ACCESS_CONTROL_MATRIX.md` --- role/permission matrix. -
`docs/SECURITY_THREAT_MODEL.md` --- threats and mitigations. -
`docs/PRIVACY_AND_DATA_GOVERNANCE.md` --- classifications, retention,
privacy decisions. - `docs/API_CONVENTIONS.md` --- API versioning,
errors, pagination, validation. - `docs/TEST_STRATEGY.md` --- test
layers and commands. - `docs/DEPLOYMENT_AND_OPERATIONS.md` ---
environment, backup, deployment and rollback. -
`docs/METHODOLOGY/INCIDENT_TAXONOMY.md` -
`docs/METHODOLOGY/VERIFICATION_STANDARD.md` -
`docs/METHODOLOGY/EARLY_WARNING_METHODOLOGY.md` - ADRs for material
decisions.

Do not let documentation describe capabilities that the code does not
implement.

---

# 15. CODING AND COLLABORATION STANDARDS

- TypeScript strict mode.
- Avoid `any`; use explicit types and safe narrowing.
- Prefer readable, maintainable code over clever abstractions.
- Keep components focused and reusable.
- Keep business logic outside React components.
- Validate all untrusted input.
- Use consistent naming and error handling.
- Avoid premature abstraction.
- Do not add dependencies without a reason.
- Do not add microservices, Kubernetes or Redis without evidence and
  approval where material.
- Do not generate huge files containing unrelated logic.
- Do not silence lint/type errors with broad disables.
- Do not remove security controls to make tests pass.
- Add tests when behavior changes.
- Update docs when behavior or architecture changes.
- Explain significant trade-offs in ADRs.
- Never fabricate test output or deployment status.

At the end of each work session, report: 1. What was implemented. 2.
Files/folders created or changed. 3. Tests/checks run and their actual
results. 4. Any failures or known limitations. 5. Security/privacy
implications. 6. Current build stage. 7. The next concrete task.

---

# 16. FIRST EXECUTION INSTRUCTION

Begin now.

1.  Read this entire master specification.
2.  Inspect the current workspace and git status.
3.  Determine whether this is an empty workspace or an existing
    application.
4.  Preserve useful existing work.
5.  Create/adapt the repository structure.
6.  Create or update `AGENTS.md` so these project rules persist in
    future Codex sessions.
7.  Create/update the project documentation listed above.
8.  Start Stage 0 and Stage 1 implementation.
9.  Continue into the next stages in order when each stage's acceptance
    criteria and tests pass.
10. Do not stop after writing a plan. Implement the work directly.
11. Pause only at the human-approval gates in Section 0.2 or when a
    genuine blocker makes safe progress impossible.
12. Keep `docs/BUILD_STATUS.md` current so work can resume reliably in a
    later session.

If context or execution limits prevent completion of all stages in one
session, finish the current small task cleanly, run checks, update
`docs/BUILD_STATUS.md`, and state the exact next task. Do not attempt to
rush or fake completion.

**The goal is a secure, integrated, auditable peace intelligence
platform---not a superficial demo, not eight disconnected applications,
and not a visually impressive interface with unsafe or nonfunctional
workflows.**

---

# END OF MASTER SPECIFICATION
