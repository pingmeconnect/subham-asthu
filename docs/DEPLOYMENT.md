
## Sankalpam — Deployment

## Local checks

Run `python3 -m http.server 8080 --bind 127.0.0.1`. Inspect `js/config.js` for remote targets before opening `/#admin` with a mock backend. Local serving does not emulate the SSO issuer.

## Release

Confirm Pages source and `CNAME`. Record the prior commit and cache version. Roll back with a reviewed revert and verify the service worker updates on returning browsers.

1. Record the source SHA, destination and last working release. Check automatic build triggers before pushing.
2. In a test environment, run this acceptance check. Verify a synthetic pending provider appears once, then check the booking date and language switch.
3. Check direct access, SSO and logout with isolated test sessions. Keep live sessions untouched.
4. If checks regress, restore the last compatible release. Handle data changes separately using [recovery guidance](BACKUP.md).
