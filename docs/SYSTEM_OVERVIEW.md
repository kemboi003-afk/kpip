# System overview

CivicWatch is planned as one controlled platform for receiving reports, assessing sources, normalizing incidents, conducting human-reviewed analysis, coordinating authorized referrals, and producing approved research. The initial pilot geography is Nairobi County. The current web app is a responsive workspace shell with honest unavailable states. The API provides process health and a database readiness query; no report, incident, analytics or publication workflows are connected yet. The initial identity/access/audit schema and migration are implemented but have not been applied.

```mermaid
flowchart LR
  Source[Authorized monitors and assessed sources] --> Intake[Report intake]
  Intake --> Verify[Screening and human verification]
  Verify --> Incident[Normalized incident records]
  Incident --> Analysis[Analyst-reviewed indicators]
  Analysis --> Warning[Human-reviewed warning]
  Warning --> Referral[Authorized referral and intervention tracking]
  Incident --> Research[Research and publication review]
  Referral --> Research
  Research --> Public[Approved public outputs]
  Identity[OIDC identity provider, not selected] --> Policy[Server-side access policy]
  Policy --> Intake
  Policy --> Verify
  Policy --> Analysis
  Policy --> Referral
  Audit[Audit events] --- Policy
  Audit --- Verify
  Audit --- Referral
```

Reports are distinct from normalized incidents. One or more reports may be linked to an incident after review; report volume alone is not independent corroboration. Reporter contact data and restricted evidence require tighter access than ordinary incident intelligence. Public outputs must be approved and aggregated or suppressed when location or source details could expose people.

The initial technical boundary is a Next.js web app, a NestJS modular API, shared TypeScript contracts/UI, PostgreSQL/PostGIS, and a Python analytics workspace. There is no production environment or provider selection.
