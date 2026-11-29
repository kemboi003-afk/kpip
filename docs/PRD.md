# KENYA PEACE INTELLIGENCE PLATFORM

## Product Requirements Document (PRD)

**Product name:** Kenya Peace Intelligence Platform (KPIP)  
**Parent initiative:** Kenya Peace Intelligence Initiative  
**Version:** 1.1  
**Status:** Updated product specification and technical baseline  
**Date:** 28 November 2026  
**Product type:** Integrated web-based peace intelligence and early response platform  
**Initial deployment:** Controlled Kenya pilot

---

# 1. Product Overview

## 1.1 Product Vision

To develop an integrated digital platform that enables responsible collection, verification, analysis, visualization and coordination of conflict-related information to support early warning and violence prevention.

The platform shall provide a unified environment through which authorized researchers, analysts, community peace monitors and institutional partners can access relevant information according to their roles and permissions.

## 1.2 Problem Statement

Conflict-related information is frequently fragmented across news publications, community reports, institutional records, research databases and other information sources.

This creates several challenges:

- Delayed identification of emerging threats.
- Fragmented incident reporting.
- Difficulty verifying information from different sources.
- Limited integration of community intelligence.
- Inconsistent geographical conflict analysis.
- Weak connections between early warnings and preventive interventions.
- Difficulty evaluating the effectiveness of peacebuilding activities.

The platform seeks to address these gaps through a unified, secure and accountable information system.

## 1.3 Target Users

### Primary users

1. Conflict researchers and analysts.
2. Authorized community peace monitors.
3. Verification officers.
4. Peacebuilding coordinators.
5. Institutional administrators.

### Secondary users

1. Civil society organizations.
2. Humanitarian organizations.
3. Research institutions and universities.
4. Authorized government and county representatives.
5. Development partners and international organizations.
6. Members of the public accessing approved publications.

---

# 2. Product Architecture and Modules

The platform shall contain eight integrated modules.

## Module 1: National Intelligence Dashboard

**Purpose:** Provide an overall view of conflict and peacebuilding developments across Kenya.

### Functional requirements

- Display a national interactive map.
- Display aggregated incident statistics.
- Show verified incident trends over time.
- Display county-level summaries.
- Display incident classifications.
- Show emerging warning indicators.
- Present recent analytical publications.
- Provide filters for date, county, incident category and verification status.
- Display data-source and last-updated information.

### Dashboard indicators

- Total recorded incidents.
- Verified incidents.
- Reports awaiting verification.
- Active early warnings.
- Closed incidents.
- County-level incident distribution.
- Incident trends.
- Preventive response activities.

**Acceptance criteria:** Authorized users can filter and view aggregated intelligence without exposing restricted reporter information or sensitive incident locations.

## Module 2: Conflict Incident Management

**Purpose:** Maintain a structured and searchable record of reported conflict-related events.

### Incident categories

1. Armed conflict and battles.
2. Violence against civilians.
3. Protests and demonstrations.
4. Riots and violent public disorder.
5. Election-related violence.
6. Communal and intercommunal conflict.
7. Political intimidation and violence.
8. Hate speech and incitement-related incidents.
9. Explosions and remote violence.
10. Other relevant peace and security developments.

Categories shall be configurable and supported by documented classification rules.

### Incident record structure

Every incident should contain:

- Unique incident identifier.
- Incident title.
- Description.
- Incident category.
- Date and approximate time.
- County.
- Sub-county where appropriate.
- General geographical location.
- Source references.
- Supporting evidence.
- Verification status.
- Confidence assessment.
- Analyst notes.
- Related incidents.
- Assigned reviewer.
- Record creation date.
- Last modification date.

### Incident lifecycle

1. Report received.
2. Initial screening.
3. Source assessment.
4. Verification.
5. Analyst review.
6. Approved for publication or restricted internal use.
7. Monitoring and updates.
8. Closure or archival.

The platform must preserve a complete audit trail of changes.

## Module 3: Community Reporting System

**Purpose:** Allow approved community members and peace monitors to submit information safely.

### Reporting channels

- Web-based reporting form.
- Mobile-responsive reporting interface.
- Future SMS integration.
- Future secure organizational reporting integrations.

### Report submission fields

- Incident category.
- Approximate date.
- General location.
- Description of what happened.
- Source type.
- Supporting evidence, if safely available.
- Optional contact details.
- Consent and privacy preferences.

### Important features

- Anonymous reporting option where legally and operationally appropriate.
- Secure submission.
- Report reference number.
- Duplicate report detection.
- Secure evidence handling.
- Reporter confidentiality.
- Submission status tracking.
- Safe follow-up mechanism.

The platform must never require a community reporter to approach a dangerous incident location to collect evidence.

Exact reporter locations and identities shall not appear on public maps.

## Module 4: Verification and Source Management

**Purpose:** Ensure that intelligence entering the platform meets documented quality standards.

### Source categories

- Established media organizations.
- Official institutional publications.
- Research organizations.
- Humanitarian organizations.
- Verified community peace monitors.
- Direct community submissions.
- Other independently assessable sources.

### Verification features

- Multiple-source corroboration.
- Source reliability assessment.
- Evidence attachments.
- Duplicate detection.
- Contradiction identification.
- Reviewer assignment.
- Verification notes.
- Approval and rejection workflows.
- Correction and retraction history.

### Verification statuses

| Status             | Meaning                                   |
| ------------------ | ----------------------------------------- |
| Received           | Report submitted                          |
| Screening          | Initial assessment                        |
| Under verification | Evidence being examined                   |
| Corroborated       | Supported by independent evidence         |
| Verified           | Meets the platform's publication standard |
| Disputed           | Material conflicting evidence exists      |
| Rejected           | Does not meet the acceptance standard     |
| Closed             | No further active monitoring required     |

Verification must not be determined solely by the number of reports received. Independent source quality and corroboration matter.

## Module 5: Early Warning and Risk Analysis

**Purpose:** Identify emerging patterns that may indicate an increased risk of violence.

### Risk indicators

The system may analyse:

- Increasing frequency of verified violent incidents.
- Repeated incidents within an area.
- Escalating public demonstrations.
- Credible reports of threats and intimidation.
- Publicly documented inflammatory rhetoric.
- Disruptions associated with communal tensions.
- Historical patterns of conflict escalation.
- Relevant humanitarian and displacement developments.

### Analytical features

- Trend analysis.
- Historical comparisons.
- Geographical aggregation.
- Emerging issue detection.
- Risk indicator scoring.
- Analyst commentary.
- Early-warning bulletin generation.
- Warning review and expiry.

### Risk classification

The initial model shall use four categories:

- Low concern.
- Elevated concern.
- High concern.
- Critical concern.

These labels shall describe assessed conditions, not establish certainty that violence will occur.

Each assessment must include:

- Evidence supporting the assessment.
- Date of assessment.
- Geographic scope.
- Relevant indicators.
- Confidence level.
- Known information gaps.
- Recommended preventive considerations.
- Reviewing analyst.

### AI integration

Artificial intelligence may assist with:

- Summarizing public information.
- Classifying submitted reports.
- Detecting potential duplicate reports.
- Identifying emerging patterns.
- Translating supported languages.
- Drafting analytical summaries.

AI shall not independently verify incidents, determine that a community or individual is dangerous, or issue an operational warning without human review.

The system shall not scrape private messaging groups or conduct covert monitoring of individuals.

## Module 6: Peace Response and Intervention Tracking

**Purpose:** Connect credible early warnings to appropriate peacebuilding action.

### Functional requirements

- Maintain an approved partner directory.
- Record preventive recommendations.
- Create referrals for authorized partners.
- Assign response coordination responsibilities.
- Record referral dates.
- Track acknowledgement.
- Record intervention status.
- Document outcomes.
- Evaluate response effectiveness.

### Intervention lifecycle

1. Warning reviewed.
2. Preventive recommendation approved.
3. Appropriate partner identified.
4. Referral made through an authorized channel.
5. Partner acknowledgement recorded.
6. Intervention status updated.
7. Outcome assessed.
8. Case closed or retained for monitoring.

The system shall not automatically dispatch security personnel, identify alleged perpetrators or publicly expose unverified allegations.

## Module 7: Humanitarian Impact Monitoring

**Purpose:** Provide situational awareness of the effects of conflict on communities.

### Information categories

- Reported displacement.
- Access to healthcare.
- Education disruptions.
- Food and water insecurity.
- Infrastructure damage.
- Humanitarian assistance requirements.
- Community vulnerability assessments.

### Features

- Humanitarian incident records.
- Aggregated county statistics.
- Situation reports.
- Related incident linking.
- Historical impact analysis.
- Exportable reports.

Sensitive household information and identifiable details of displaced people must be restricted.

## Module 8: Research, Analytics and Publications

**Purpose:** Convert collected information into useful research and institutional intelligence products.

### Publications

- Monthly Kenya Peace and Conflict Monitor.
- County Peace Profiles.
- Election Peace and Risk Assessments.
- Conflict Trend Reports.
- Humanitarian Situation Briefs.
- Annual Peace and Security Report.
- Special Research and Policy Briefs.

### Functional requirements

- Report generation.
- Charts and statistical visualizations.
- Geographic summaries.
- Citation and source management.
- Publication approval workflow.
- PDF export.
- Publication archive.
- Public and restricted publication classifications.

Every publication must identify its reporting period, methodology, sources and limitations.

---

# 3. User Roles and Access Control

The platform shall implement role-based access control (RBAC).

| Role                        | Main permissions                                      |
| --------------------------- | ----------------------------------------------------- |
| Super Administrator         | Technical configuration and account administration    |
| Institutional Administrator | Institutional settings and authorized user management |
| Research Analyst            | Data analysis and research                            |
| Verification Officer        | Incident review and verification                      |
| Peace Monitor               | Authorized community reporting                        |
| Response Coordinator        | Referral and intervention tracking                    |
| Partner Viewer              | Restricted institutional intelligence                 |
| Public User                 | Approved public information and reports               |

### Access control requirements

- Multi-factor authentication for privileged accounts.
- Strong password policies.
- Session management.
- Permission-based data access.
- Audit logging.
- Account suspension.
- Secure password recovery.
- Role separation.
- Periodic access reviews.

No individual should have unrestricted access to every sensitive dataset merely because they are an administrator.

---

# 4. Data Architecture

## 4.1 Core database entities

The relational database should include:

1. Users.
2. Organizations.
3. Roles and permissions.
4. Incidents.
5. Reports.
6. Sources.
7. Evidence records.
8. Verification assessments.
9. Counties and administrative boundaries.
10. Risk assessments.
11. Early warnings.
12. Response referrals.
13. Interventions.
14. Humanitarian impact records.
15. Publications.
16. Audit logs.
17. Data access records.

## 4.2 Geospatial data

The system shall support:

- County boundaries.
- Sub-county boundaries where reliable data is available.
- Aggregated incident locations.
- Geographical trend visualization.
- Spatial queries.
- Time-based map filtering.

PostgreSQL with PostGIS shall provide the primary geospatial database capability.

Sensitive coordinates shall be protected, generalized or withheld from public views.

## 4.3 Data classification

All stored information shall be assigned a security classification.

**Public:** Approved reports, aggregated statistics and published research.

**Internal:** Working analytical material and non-public operational records.

**Confidential:** Restricted reports, sensitive sources and partner information.

**Highly restricted:** Reporter identities, sensitive evidence and information that could expose vulnerable individuals or communities.

---

# 5. Technical Architecture and Technology Requirements

## 5.1 Architecture decision

The initial implementation shall use a **TypeScript monorepo with a modular-monolith backend**, a separately deployed web frontend, a PostgreSQL/PostGIS data platform and a Python analytics worker where justified.

The architecture shall prioritize maintainability, security, auditable workflows and a controlled Nairobi County pilot. It shall not introduce microservices, Kubernetes or machine-learning infrastructure before operational evidence demonstrates a need.

## 5.2 Approved baseline stack

| Layer                | Selected technology                                                                      | Purpose and decision                                                                |
| -------------------- | ---------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| Runtime              | Node.js 26 LTS                                                                           | Primary JavaScript/TypeScript runtime; use an Active LTS release, not Current/Alpha |
| Package manager      | pnpm                                                                                     | Workspace and dependency management                                                 |
| Monorepo             | pnpm workspaces; Turborepo optional                                                      | Shared contracts, UI and tooling without premature service splitting                |
| Web application      | Next.js App Router, React and TypeScript                                                 | Responsive institutional application, public pages and authenticated workspace      |
| Styling and UI       | Tailwind CSS; accessible component primitives such as Radix UI                           | Consistent design system and accessible interaction patterns                        |
| Backend API          | NestJS with TypeScript                                                                   | Modular API, authorization, workflows and domain services                           |
| API contract         | REST with OpenAPI 3.1                                                                    | Documented, testable integration contract                                           |
| Validation           | Shared Zod schemas for cross-layer contracts; NestJS DTO validation where appropriate    | Consistent input validation and typed boundaries                                    |
| Database             | PostgreSQL 18.x baseline                                                                 | Relational system of record; use a supported, patched minor release                 |
| Geospatial extension | PostGIS 3.7.x, subject to host compatibility                                             | Spatial storage, indexing and queries                                               |
| ORM/query layer      | Drizzle ORM plus reviewed SQL migrations                                                 | Typed PostgreSQL access and explicit PostGIS SQL where needed                       |
| Maps                 | MapLibre GL JS                                                                           | Interactive map rendering in the web application                                    |
| GIS research         | QGIS                                                                                     | Desktop GIS preparation, validation and exploratory spatial analysis                |
| Analytics            | Python 3.x, Pandas and GeoPandas                                                         | Reproducible data cleaning, descriptive statistics and geospatial analysis          |
| Background jobs      | Start with database-backed jobs; add Redis and BullMQ only when justified                | Avoid operating extra infrastructure before workload requires it                    |
| Evidence storage     | S3-compatible object storage with private buckets                                        | Controlled storage of approved attachments and evidence                             |
| Local infrastructure | Docker Compose                                                                           | Reproducible local database, PostGIS and supporting services                        |
| Testing              | Vitest or Jest for unit tests; Supertest for API tests; Playwright for browser workflows | Automated quality gates                                                             |
| Observability        | OpenTelemetry-compatible instrumentation; Sentry or equivalent error tracking            | Operational visibility and fault diagnosis                                          |
| CI/CD                | GitHub Actions                                                                           | Linting, type checks, tests, dependency checks and controlled deployments           |
| Security baseline    | OWASP ASVS 5.x, dependency scanning, secret scanning and threat modelling                | Security requirements and verification                                              |

**Version policy:** Pin compatible versions in the lockfile and document them in the repository. Use current stable releases at project setup, but do not automatically upgrade production dependencies. Confirm compatibility across Node.js, Next.js, NestJS, Drizzle, PostgreSQL and PostGIS before adopting a new major version.

PostgreSQL 18.x is the conservative production baseline for the first pilot. PostgreSQL 19 may be evaluated after the hosting provider, PostGIS build, database driver and migration tooling are verified together. Do not use release-candidate or alpha software in production.

## 5.3 Frontend requirements

The frontend shall use Next.js App Router and TypeScript. It shall provide:

- Public institutional pages and approved publications.
- Authenticated staff and partner workspaces.
- Role-aware navigation and page-level authorization checks.
- Responsive layouts for desktop, tablet and mobile.
- Accessible forms, tables, filters, charts and map controls.
- Clear distinctions between public, internal and restricted information.
- Loading, empty, error, offline and permission-denied states.
- A reusable design system with documented tokens and components.

The frontend must never be treated as the sole security boundary. All sensitive authorization must be enforced by the backend.

## 5.4 Backend requirements

NestJS shall be organized by domain modules, initially including:

- Identity and access management.
- Organizations and memberships.
- Incident management.
- Community reports.
- Sources and evidence.
- Verification.
- Geospatial data.
- Risk assessments and early warnings.
- Referrals and interventions.
- Humanitarian impact.
- Research and publications.
- Audit and data governance.

Modules shall expose explicit service boundaries. Controllers shall remain thin. Business rules belong in domain/application services, not React components or database controllers.

The API shall use versioned routes, consistent error responses, pagination, filtering, request validation, rate limiting and OpenAPI documentation. Every sensitive operation shall be authorized server-side and recorded in an audit trail.

## 5.5 Data and geospatial requirements

PostgreSQL is the authoritative system of record. PostGIS shall support geometry columns, spatial indexes and spatial queries.

Requirements:

- Use UUID primary keys for externally referenced records.
- Store timestamps in UTC and preserve the source's reported local-time context where relevant.
- Store incident time precision and uncertainty explicitly.
- Store county and sub-county references using maintained administrative boundary datasets.
- Separate raw submissions from normalized incident records.
- Preserve source provenance, verification decisions and correction history.
- Use database constraints and transactions for integrity-critical workflows.
- Use reviewed SQL migrations; never rely on an unreviewed schema push in production.
- Apply least-privilege database roles.
- Keep personally identifying reporter data logically separated from general incident intelligence.
- Generalize, aggregate or suppress sensitive coordinates in public outputs.

The platform shall not infer precise incident coordinates from vague descriptions. Location precision and confidence must be recorded.

## 5.6 Map and tile requirements

MapLibre GL JS shall render the web map. QGIS shall support internal GIS analysis and preparation of approved geographic layers.

The project must select a suitable tile/style provider or operate its own tile infrastructure for production. Do not use the public OpenStreetMap standard tile servers as an unrestricted production tile backend. Review provider terms, attribution, rate limits, availability and data-residency implications.

Public map layers shall contain only approved and appropriately generalized information. Reporter home locations, contact details, exact sensitive locations and protected facilities must not be exposed.

## 5.7 Analytics and AI requirements

Python shall initially be used for reproducible batch analysis and research workflows, not as an additional general-purpose API unless a demonstrated requirement emerges.

Initial analytics shall prioritize transparent descriptive statistics, temporal trends, spatial aggregation, duplicate assistance and analyst-reviewed indicators.

Any model or automated classification must have documented purpose, training/evaluation data, limitations, error analysis, versioning and human oversight. AI must not independently verify incidents, label individuals or communities as threats, determine guilt, or dispatch interventions. Do not build covert monitoring or scrape private messaging groups.

## 5.8 Authentication, authorization and security

Use a standards-based identity provider supporting OpenID Connect (OIDC), multi-factor authentication and secure session management. Select the provider after evaluating deployment model, cost, data protection, audit capability and operational support.

Required controls:

- Role-based access control, with organization and record-level scope where needed.
- Least privilege and separation of duties.
- MFA for privileged and sensitive roles.
- Secure, HttpOnly, SameSite cookies where cookie sessions are used.
- CSRF protection where applicable.
- Rate limiting and abuse controls.
- Input validation and output encoding.
- Secure upload validation, file-size limits and malware scanning.
- Encryption in transit and at rest.
- Secret management outside source control.
- Security headers and dependency scanning.
- Immutable or tamper-evident audit records for sensitive actions.
- Tested backup restoration and incident response procedures.

Do not implement custom password cryptography or store plaintext secrets. Never commit `.env` files, access tokens, private keys, credentials or real sensitive reports.

## 5.9 Privacy, data governance and responsible operation

Before live sensitive reporting begins, the institution shall document its lawful basis, data controller/processor responsibilities, retention schedule, access policy, data-subject rights process, incident response process and applicable Data Protection Impact Assessment.

The platform shall apply data minimization and purpose limitation. Reporter identity and contact details shall be optional unless a documented operational or legal reason requires them. Anonymous reporting must not be advertised as absolutely untraceable unless the technical design and threat model support that claim.

Public releases shall be reviewed for re-identification risk. Data shall not be used for political profiling, ethnicity-based risk scoring, targeted surveillance or law-enforcement targeting.

## 5.10 Deployment and environments

Maintain separate development, test/staging and production environments. Production data shall not be copied into local development environments.

Use Docker Compose for local development. Use automated CI checks for linting, formatting, type checking, unit tests, integration tests, dependency scanning and build verification. Production deployments shall require reviewed changes and documented rollback procedures.

The hosting provider shall be selected after evaluating security controls, backups, regional availability, data location, contractual terms, cost, operational support and applicable Kenyan legal obligations.

## 5.11 Architecture constraints

- Begin with a modular monolith; do not split into microservices without a written architecture decision record.
- Do not add Kubernetes for the initial controlled pilot.
- Do not introduce Redis, a message broker, Elasticsearch or a data lake without a documented need.
- Do not expose database access directly to the browser.
- Do not place secrets in source code or documentation.
- Do not use live personal or sensitive data in development fixtures.
- Do not publish unverified reports or exact protected locations.
- Record significant technology changes in Architecture Decision Records (ADRs).

---

# 6. External Data Integrations

The platform should support lawful and documented integrations with:

| Source                  | Potential use                                |
| ----------------------- | -------------------------------------------- |
| ACLED                   | Conflict event datasets                      |
| UCDP                    | Historical organized violence datasets       |
| GDELT                   | Public news and event monitoring             |
| Ushahidi                | Community reporting and mapping capabilities |
| Official Kenyan sources | Public institutional information             |
| Humanitarian sources    | Displacement and humanitarian situation data |

Every integration must document:

- Data ownership.
- Licensing and usage conditions.
- API availability.
- Attribution requirements.
- Update frequency.
- Data limitations.
- Source reliability.

The platform must distinguish imported historical information from independently verified platform records.

---

# 7. Security and Privacy Requirements

Security is a core product requirement, not a future enhancement.

### Required controls

1. Encryption in transit and at rest.
2. Secure authentication.
3. Multi-factor authentication.
4. Role-based permissions.
5. Audit trails.
6. Secure file uploads.
7. Malware scanning for uploaded files.
8. Rate limiting and abuse prevention.
9. Input validation.
10. Protection against common web application vulnerabilities.
11. Backup and disaster recovery.
12. Incident response procedures.

### Privacy requirements

- Collect only necessary personal information.
- Establish lawful processing grounds.
- Obtain meaningful consent where consent is the appropriate basis.
- Establish retention periods.
- Provide appropriate data subject rights procedures.
- Restrict access to sensitive reports.
- Conduct a Data Protection Impact Assessment before high-risk live processing.
- Establish procedures for security incidents and data breaches.

No sensitive informant data shall be included in publicly downloadable datasets.

---

# 8. Functional User Workflows

## Workflow A: Community Incident Reporting

Community reporter submits a report → system creates a reference → initial screening → verification officer reviews evidence → analyst assesses credibility → approved record enters intelligence database → appropriate warning or report is considered.

## Workflow B: Early Warning

Verified incident records and approved external data enter the analysis pipeline → analytical engine identifies emerging patterns → analyst reviews indicators → warning is approved or rejected → authorized partner receives relevant information → response is tracked.

## Workflow C: Peacebuilding Intervention

An approved warning is assessed → response coordinator identifies an appropriate partner → referral is made securely → partner acknowledges receipt → intervention progress is recorded → outcome is evaluated.

## Workflow D: Research Publication

Analyst selects an approved dataset → conducts analysis → documents sources and methodology → research reviewer checks the findings → publication receives approval → public or restricted report is released.

---

# 9. Non-Functional Requirements

| Requirement     | Initial target                                                   |
| --------------- | ---------------------------------------------------------------- |
| Availability    | Target 99.5% during pilot                                        |
| Interface       | Responsive desktop and mobile                                    |
| Performance     | Common dashboard queries under 3 seconds under agreed pilot load |
| Authentication  | MFA for privileged accounts                                      |
| Auditability    | Record all sensitive access and modifications                    |
| Backups         | Daily encrypted backups                                          |
| Recovery        | Documented recovery procedure tested before pilot                |
| Scalability     | Support expansion to additional counties                         |
| Accessibility   | Target WCAG 2.2 AA                                               |
| Maintainability | Documented modules and APIs                                      |

Performance targets shall be tested against realistic pilot workloads rather than assumed.

---

# 10. Minimum Integrated Pilot Release

Although the long-term product contains eight modules, the first release must connect the complete operational lifecycle.

The pilot release shall include:

1. National intelligence dashboard.
2. Incident database.
3. Community reporting.
4. Verification workflow.
5. Interactive map.
6. Basic early-warning analysis.
7. Response referral tracking.
8. Humanitarian impact records.
9. Research and report generation.
10. User management and access control.

The early-warning component shall initially use transparent rules and analyst-reviewed indicators rather than unvalidated predictive AI.

The public interface shall display only approved, appropriately aggregated information.

---

# 11. Product Acceptance Criteria

The integrated pilot is ready for controlled testing when:

- Authorized users can authenticate securely.
- Users can submit and retrieve reports according to permissions.
- Verification officers can assess and update incident records.
- Duplicate reports can be identified and linked.
- Approved incidents appear on the appropriate map.
- Sensitive information remains restricted.
- Analysts can generate basic trend assessments.
- Analysts can create and review early-warning bulletins.
- Coordinators can record and track partner referrals.
- Researchers can produce sourced reports.
- All sensitive changes are auditable.
- Backup and recovery procedures have been tested.
- Security and privacy assessments have been completed.
- The system passes documented user acceptance tests.

---

# 12. Testing Strategy

The development team shall implement:

**Unit testing:** Test individual functions and components.

**Integration testing:** Test communication between modules and external services.

**Security testing:** Assess authentication, authorization, data exposure and common vulnerabilities.

**Data quality testing:** Test incident classification, duplication and verification processes.

**Usability testing:** Evaluate reporting and analysis workflows with representative users.

**Performance testing:** Evaluate dashboard and API performance.

**User acceptance testing:** Validate that the complete platform satisfies approved requirements.

**Pilot simulation:** Use historical or synthetic scenarios before accepting live sensitive reports.

---

# 13. Deployment and Implementation Phases

### Phase 1: Product discovery and design

- Research existing systems.
- Conduct stakeholder consultations.
- Establish data standards.
- Finalize interface design.
- Approve technical architecture.

### Phase 2: Core development

- Database implementation.
- Authentication.
- Incident management.
- Reporting.
- Verification.
- Mapping.

### Phase 3: Intelligence and response development

- Analytics.
- Early-warning indicators.
- Intervention tracking.
- Humanitarian module.
- Research publications.

### Phase 4: Security and integration

- Security assessment.
- Privacy assessment.
- External data integrations.
- Performance testing.
- Backup and recovery testing.

### Phase 5: Controlled pilot

- Select participating partners.
- Train authorized users.
- Use controlled geographical and operational scope.
- Evaluate information quality.
- Assess preventive response processes.
- Document findings and improvements.

### Phase 6: Public release and expansion

- Publish approved information.
- Expand partner participation.
- Improve analytical capability.
- Expand geographical coverage.
- Introduce additional languages and reporting channels.

---

# 14. Product Success Metrics

The platform shall be evaluated using measurable indicators.

**Information quality**

- Verification success rate.
- Duplicate report rate.
- Source diversity.
- Correction frequency.

**Operational efficiency**

- Time from submission to initial screening.
- Time from screening to verification.
- Time from warning approval to partner acknowledgement.

**Peacebuilding outcomes**

- Number of appropriate referrals.
- Percentage of referrals acknowledged.
- Number of preventive interventions documented.
- Evidence of successful de-escalation.
- Partner assessment of usefulness.

**Technical performance**

- System availability.
- Security incidents.
- API performance.
- Successful backup restoration.
- User satisfaction.

The initiative shall not equate the number of reports or warnings with the amount of violence prevented. Outcome evaluation must be evidence-based.

---

# 15. Key Product Risks

| Risk                                | Mitigation                                      |
| ----------------------------------- | ----------------------------------------------- |
| False reports                       | Verification and corroboration                  |
| Political manipulation              | Non-partisan governance                         |
| Reporter exposure                   | Confidentiality and access controls             |
| Incorrect risk assessments          | Transparent indicators and human review         |
| Data breaches                       | Security engineering and monitoring             |
| Institutional mistrust              | Transparent methodology and accountability      |
| Low community participation         | Local engagement and safe reporting             |
| Funding constraints                 | Modular development and diversified funding     |
| Duplication of existing initiatives | Interoperability and partnership-first strategy |

---

# 16. Product Governance

The platform shall have:

- A product owner.
- A technical lead.
- A research and intelligence lead.
- A data protection and security lead.
- A peacebuilding operations lead.

During the initial independent development period, some responsibilities may be combined. Sensitive decisions must nevertheless receive appropriate independent review.

Product changes affecting privacy, public risk assessments or institutional independence shall require documented approval.

---

# 17. Long-Term Product Vision

The Kenya Peace Intelligence Platform is intended to evolve into a regional and eventually continental peace intelligence infrastructure.

Future capabilities may include:

- Multilingual reporting.
- Regional conflict intelligence.
- Advanced geospatial analysis.
- Cross-border conflict trend analysis.
- Institutional data exchange.
- Research partnerships.
- Humanitarian early warning.
- Advanced peacebuilding evaluation.

Expansion shall follow successful validation, partnerships, local expertise and adequate operational capacity.

---

## Final Product Principle

The platform exists to support peace, not to monitor people for political or security targeting.

It shall collect responsibly, verify rigorously, analyse transparently and support appropriate preventive action.

**Its highest purpose is the protection of human life.**

---

**End of Product Requirements Document — Version 1.0**

---

# 18. Nairobi County Controlled Pilot Scope

The initial operational pilot shall be geographically limited to Nairobi County. The platform architecture must support future county expansion, but the first pilot shall not imply complete coverage of every community or incident in Nairobi.

Pilot preparation shall include:

- Mapping Nairobi County's administrative structure using authoritative, documented boundary data.
- Selecting a small number of participating organizations and trained peace monitors.
- Defining safe reporting channels and escalation boundaries.
- Establishing an incident taxonomy and verification handbook.
- Testing with synthetic and historical records before live sensitive submissions.
- Establishing a review board or designated independent reviewers for high-risk warnings.
- Defining pilot exit, pause and incident-response criteria.
- Publishing only approved aggregated outputs.

The pilot shall measure information quality, workflow safety, response usefulness and system reliability. It shall not claim that an alert prevented violence without a credible evaluation method.

# 19. Technical Deliverables

Before feature implementation, the development team shall produce:

1. System context and container architecture diagrams.
2. Repository structure and package boundaries.
3. Data model and entity relationship diagram.
4. Data classification and access-control matrix.
5. Threat model and security architecture.
6. API conventions and initial OpenAPI specification.
7. Migration and backup strategy.
8. Testing strategy and CI quality gates.
9. Deployment and rollback plan.
10. Architecture Decision Records for material technology choices.

# 20. Requirements for AI-Assisted Development

Codex and other AI coding assistants may support implementation, testing, documentation and code review. They shall not be treated as authorities for legal compliance, conflict verification, security approval or operational warning decisions.

AI-assisted development shall follow these rules:

- Read the master PRD and repository instructions before changing code.
- Work in small, reviewable tasks.
- Explain the proposed plan before large architectural changes.
- Never invent requirements where the PRD is silent; raise a question or record an assumption.
- Never remove security controls to make a test pass.
- Never introduce dependencies, services or infrastructure without explaining the need.
- Add or update tests for behavior changes.
- Run the relevant checks and report failures honestly.
- Do not use real personal, confidential or highly restricted data in prompts, fixtures or logs.
- Require human review for schema changes, authorization changes, security-sensitive code and production deployment.

---

## Final Technical Principle

Build a secure, modular and auditable system that can be maintained by a growing multidisciplinary team. Prefer proven, supportable technologies and transparent analytical methods over novelty. The platform must protect the people whose information makes its work possible.
