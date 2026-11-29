# Initial data model

Status: initial identity/access/audit schema is implemented in `packages/database/src/schema.ts` and `packages/database/migrations/0001_identity_access_audit.sql`. It has not been applied to a running database. The incident and report entities below remain conceptual.

## Entities and relationships

```mermaid
erDiagram
  ORGANIZATION ||--o{ MEMBERSHIP : has
  USER ||--o{ MEMBERSHIP : joins
  USER ||--o{ ROLE_ASSIGNMENT : receives
  ROLE ||--o{ ROLE_ASSIGNMENT : assigned
  ROLE ||--o{ ROLE_PERMISSION : grants
  PERMISSION ||--o{ ROLE_PERMISSION : included
  REPORT ||--o| REPORT_CONTACT : may_have
  REPORT ||--o{ REPORT_SOURCE : cites
  SOURCE ||--o{ REPORT_SOURCE : referenced_by
  REPORT ||--o{ EVIDENCE : supports
  REPORT ||--o{ REPORT_INCIDENT : linked_as_candidate
  INCIDENT ||--o{ REPORT_INCIDENT : linked_from
  INCIDENT ||--o{ VERIFICATION_ASSESSMENT : assessed
  USER ||--o{ VERIFICATION_ASSESSMENT : reviews
  INCIDENT ||--o{ INCIDENT_HISTORY : changes
  INCIDENT ||--o| INCIDENT_LOCATION : has_restricted_location
  INCIDENT ||--o| INCIDENT_PUBLIC_GEOMETRY : may_publish_as
  INCIDENT ||--o{ RISK_ASSESSMENT : informs
  RISK_ASSESSMENT ||--o{ WARNING : may_produce
  WARNING ||--o{ REFERRAL : may_authorize
  REFERRAL ||--o{ INTERVENTION : tracks
  INCIDENT ||--o{ HUMANITARIAN_IMPACT : linked_to
  PUBLICATION ||--o{ CITATION : contains
  USER ||--o{ AUDIT_EVENT : actor
```

## Core design rules

- Use UUID identifiers, UTC timestamps and actor references on mutable records.
- Preserve source-reported event time, time precision and uncertainty separately from record creation time.
- `reports` stores incoming submissions; `incidents` stores normalized events. Linking is reviewable and never automatically verifies or merges records.
- Store optional reporter contact details in a separately authorized `report_contact_records` entity. Avoid exposing its key through ordinary report or incident APIs.
- Keep source metadata and evidence references with provenance, access classification, integrity metadata and audit history. Evidence content is private object storage only after that provider is approved.
- Store precise restricted geometry separately from generalized/public geometry; never infer precision from vague descriptions.
- Verification assessments, incident history, risk assessments, warning lifecycle, referral events, publication approvals and audit events are append-oriented histories.
- Model memberships and scoped role assignments separately from users to support organizations and least privilege.
- Classify records as Public, Internal, Confidential or Highly Restricted; implement query authorization and retention rules before live sensitive data.

## Deferred schema decisions

Field-level retention periods, legal basis, deletion/anonymization rules, authoritative administrative boundary source, identity provider, evidence storage provider, attachment scanning, tenant isolation and database roles require documented review. No migration is authorized by this conceptual ERD.
