# Test strategy

## Layers

- Unit tests for domain transitions, validation, aggregation/suppression and permissions.
- API integration tests for persistence, migrations, transaction behavior and authorization denials.
- Playwright end-to-end journeys for staff login, report screening, verification, warning review, referral, research review and public access.
- Privacy tests asserting public APIs omit reporter identities, restricted evidence and precise sensitive geometry.
- Security tests for malformed input, upload restrictions, rate limits, session controls and access boundaries.
- Data-quality tests for provenance, duplicate suggestions, conflicting evidence, uncertainty and corrections.
- Performance tests against agreed synthetic pilot loads; do not assume targets without measurements.

## Quality gate

For each meaningful change, run relevant formatting, lint, type-check, unit/integration tests and builds. Run end-to-end and privacy/security checks for affected sensitive workflows. Report commands and actual results. Do not call a stage complete when a required check was skipped.

## Current state

The API has unit tests for environment validation and database readiness; shared contracts have health-schema tests. UI and database packages currently have no tests. PostgreSQL integration/migration tests and browser journeys remain unverified because Docker is unavailable.
