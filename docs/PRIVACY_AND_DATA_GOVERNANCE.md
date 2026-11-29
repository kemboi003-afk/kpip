# Privacy and data governance

This document records design constraints, not legal advice or a completed compliance assessment. Live sensitive reporting is not enabled.

## Classifications

| Classification    | Examples                                                                   | Handling baseline                                                  |
| ----------------- | -------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| Public            | Approved publications and reviewed aggregates                              | Release only after publication and re-identification review        |
| Internal          | Working analysis and non-public operations                                 | Authenticated, role-scoped access                                  |
| Confidential      | Restricted reports, sensitive source details, partner records              | Need-to-know access, audit sensitive reads and exports             |
| Highly Restricted | Reporter contact identities, sensitive evidence, vulnerable-person details | Separate storage/access, minimal collection, strict audited access |

## Required governance before live data

- Identify controller/processor roles, lawful basis and purpose for each collection.
- Determine Kenyan legal obligations with qualified review; document data-subject rights and correction paths.
- Complete a Data Protection Impact Assessment where required before high-risk processing.
- Set retention and deletion/anonymization periods with legal, safety and operational review.
- Publish clear privacy notices and consent choices where consent is the appropriate basis.
- Minimize personal information; optional contacts must remain separate from reports.
- Define breach escalation, access review, backup/restore and incident response procedures.
- Review public releases for re-identification risk and suppress unsafe locations or small groups.
- Do not send personal or sensitive data to external AI services.

Software implementation alone does not establish legal compliance. No legal status, lawful basis, partner relationship or approved data controller is assumed by this repository.
