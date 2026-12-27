# Sankalpam contributor instructions

- Read README.md and docs/ARCHITECTURE.md. Check the current branch, local changes and release target before editing.
- Preserve mobile number and PIN login, Bharani SSO and Tamil text. Keep domain and callbacks unchanged.
- Limit edits to this task. Use synthetic fixtures and sandbox endpoints. Never commit credentials, production exports or personal details.
- Verify a synthetic pending provider appears once, then check the booking date and language switch.
- Report changed paths, checks run and skipped, risks and rollback. Treat publishing, DNS changes and database writes as separate operations requiring explicit scope.
