# Security threat model

Status: initial design notes; not a completed threat assessment or penetration test.

## Assets

Reporter identities and contact details; source identities; raw reports; restricted evidence; precise incident geometry; partner contact information; authentication sessions; role assignments; draft warnings; audit history; public outputs.

## Main threats and planned mitigations

| Threat                                                         | Potential harm                                  | Required controls                                                                                                                |
| -------------------------------------------------------------- | ----------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| Unauthorized account or privilege escalation                   | Exposure or alteration of sensitive records     | OIDC with MFA for privileged roles, least privilege, server-side guards, scoped assignments, denied-access tests, access reviews |
| Reporter/source identity leakage                               | Retaliation or loss of trust                    | Separate contact store, minimal collection, record-level authorization, redacted logs, access audit, response procedures         |
| Public re-identification from coordinates or sparse aggregates | Exposure of reporters or vulnerable communities | Separate precise and generalized geometry, aggregation/suppression review, public payload privacy tests                          |
| False or manipulated reports                                   | Harmful analysis or escalation                  | Intake validation, provenance, independent corroboration review, human verification, correction/retraction history               |
| Unsafe warning or referral                                     | Misdirected operational action                  | Analyst assessment, named independent reviewer, approval/expiry/withdrawal lifecycle, no automated security dispatch             |
| Malicious evidence upload                                      | Malware or data exfiltration                    | File allowlists, size limits, private storage, malware scanning plan, no public buckets                                          |
| Secret or personal-data leakage through source control/logs    | Account compromise or privacy harm              | `.env` ignore rules, secret scanning, structured redaction, synthetic-only development                                           |
| Dependency or supply-chain compromise                          | Application compromise                          | Exact lockfile, reviewed updates, CI dependency scanning, supported stable releases                                              |
| Data loss or ransomware                                        | Loss of sensitive records and service           | Encrypted backups, least-privilege storage, tested restore and incident response before pilot                                    |

## Boundaries and open work

Assume hostile external input and possible account compromise. Trust boundaries include browser/API, API/database, application/object storage, identity provider, CI/dependency registry and public export. A detailed data-flow threat model, DPIA, retention design, security test plan and incident response process are required before live sensitive processing. None has been operationally validated yet.
