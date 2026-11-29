# Kenya Peace Intelligence Platform

KPIP is an integrated platform for responsible collection, verification, analysis and coordination of conflict-related information. The first controlled pilot is scoped to Nairobi County. This repository is the engineering foundation; it does not imply legal status, partnerships, live data access or pilot readiness.

## Repository status

The project is being built in stages. See [docs/BUILD_STATUS.md](docs/BUILD_STATUS.md) for implemented capabilities, checks and the next task. Product requirements and implementation guidance are preserved in `docs/`; exact supplied source copies are in `docs/source/`.

## Toolchain

- Node.js 26 LTS (see `.nvmrc`)
- pnpm 12.18.0
- Docker Desktop with Compose v2 for local PostgreSQL/PostGIS
- Python 3.11+ for the analytics workspace

## Local development

1. Install the toolchain above.
2. Copy `.env.example` to `.env` and set only local development values.
3. Start the local database with `pnpm db:up`.
4. Install dependencies with `pnpm install`.
5. Apply the reviewed local schema with `pnpm db:migrate`.
6. Run `pnpm dev` to start the web app and API.

The local database is for synthetic development data only. Public live reporting is not enabled. See `docs/DEPLOYMENT_AND_OPERATIONS.md` for environment boundaries.

## Common commands

| Command           | Purpose                               |
| ----------------- | ------------------------------------- |
| `pnpm dev`        | Start web and API development servers |
| `pnpm lint`       | Lint workspace packages               |
| `pnpm typecheck`  | Type-check workspace packages         |
| `pnpm test`       | Run workspace tests                   |
| `pnpm build`      | Build web and API applications        |
| `pnpm db:up`      | Start local PostGIS                   |
| `pnpm db:down`    | Stop local PostGIS                    |
| `pnpm db:migrate` | Apply reviewed local SQL migrations   |
