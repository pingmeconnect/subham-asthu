
## Sankalpam — Handover

## First task

Start with [the local checks](DEPLOYMENT.md) and [architecture](ARCHITECTURE.md). Preserve mobile number and PIN login, Bharani SSO and Tamil text. Keep domain and callbacks unchanged.

**Acceptance example** — Verify a synthetic pending provider appears once, then check the booking date and language switch.

## Transfer checklist

- [ ] Record the ticket, desired behavior, source commit and deployed version. Guide baseline `c758b434`.
- [ ] Grant named access only to the required repository and test services. Keep account recovery and billing details in the private register.
- [ ] Identify the Static GitHub Pages site dependencies and check [data boundaries](DATABASE.md).
- [ ] Validate [backup and restore](BACKUP.md) before migration. Test independent access before disconnecting shared services.
- [ ] Return the diff, test results, known gaps, rollback target and next owner. Remove temporary grants after acceptance.

