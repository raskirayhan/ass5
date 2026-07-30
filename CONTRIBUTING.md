# Contributing

Thanks for helping improve FixItNow.

## Before You Start

- Read the README and inspect the relevant module before changing behavior.
- Never commit `.env` files, access tokens, payment keys, database dumps, or seeded credentials.
- Open an issue first for a larger feature or a database-model change.

## Pull Requests

- Create a focused branch from the default branch.
- Keep application changes separate from unrelated formatting or generated output.
- Describe behavior changes, migrations, environment requirements, and rollback considerations.
- Update API annotations or documentation when an endpoint changes.

## Verification

Run the checks that apply to your change:

```bash
npm run lint
npm run build
```

Database migrations and seed commands must be run only against a disposable local database. Do not include generated secrets or local environment files in a pull request.
