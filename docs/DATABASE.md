
## Sankalpam — Database

Compare `schema.sql` and `migration_*.sql` against Supabase history. Trace `js/db.js` calls and preserve ordering, approval state and booking dates.

## Validation

Use a disposable environment. Confirm denied access for unrelated users and compare counts before and after the change. Never replay a baseline schema on an existing database. Document compatibility with the previous release.
