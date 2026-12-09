# nestjs-prisma

A movie catalog REST API built with [NestJS](https://nestjs.com), [Prisma ORM](https://www.prisma.io) and PostgreSQL.

## Features

- JWT authentication (access + refresh tokens, cookie-based refresh) with `argon2` password hashing
- Movies, actors, reviews and movie posters, modelled with Prisma
- Request validation (`class-validator`), a global response interceptor and an exception filter
- Swagger / OpenAPI documentation
- Observability via [NestJS Observe](https://observe.nestjs.com)
- Unit and e2e tests with Vitest

## Tech stack

| Area          | Choice                                          |
| ------------- | ----------------------------------------------- |
| Framework     | NestJS 12 (ESM)                                 |
| ORM           | Prisma 7 with the `@prisma/adapter-pg` driver   |
| Database      | PostgreSQL (Docker Compose)                     |
| Auth          | `@nestjs/jwt`, `@nestjs/passport`, `argon2`     |
| Docs          | `@nestjs/swagger`                               |
| Tests         | Vitest                                          |
| Package mgr   | Bun                                             |

## Prerequisites

- [Bun](https://bun.sh)
- [Docker](https://www.docker.com) with Docker Compose

## Getting started

```bash
# 1. Install dependencies
bun install

# 2. Create your env file and fill in the values (see "Environment variables")
cp .env.example .env

# 3. Start PostgreSQL
docker compose up -d

# 4. Generate the Prisma client and apply migrations
bunx prisma generate
bunx prisma migrate deploy

# 5. Run the app
bun run start:dev
```

The API listens on `http://localhost:3000` (or `PORT`). Swagger UI is available at `http://localhost:3000/docs`.

## Environment variables

| Variable                    | Description                                                       |
| --------------------------- | ----------------------------------------------------------------- |
| `NODE_ENV`                  | `development` or `production`                                     |
| `PORT`                      | HTTP port (default `3000`)                                        |
| `DATABASE_URL`              | PostgreSQL connection string used by Prisma                       |
| `PRISMA_POSTGRES_USER`      | Database user for the `postgres` container                        |
| `PRISMA_POSTGRES_PASSWORD`  | Database password for the `postgres` container                    |
| `PRISMA_POSTGRES_DB`        | Database name for the `postgres` container                        |
| `PRISMA_POSTGRES_PORT`      | Host port for the container (default `5434`)                      |
| `JWT_SECRET`                | Secret used to sign JWTs                                          |
| `JWT_ACCESS_TOKEN_TTL`      | Access token lifetime (for example `15m`)                         |
| `JWT_REFRESH_TOKEN_TTL`     | Refresh token lifetime (for example `7d`)                         |
| `COOKIE_DOMAIN`             | Domain for the refresh-token cookie (for example `localhost`)     |
| `OBSERVE_APP_KEY`           | NestJS Observe app key (optional)                                 |
| `OBSERVE_APP_SECRET`        | NestJS Observe app secret (optional)                              |

Docker Compose starts a single PostgreSQL container, so your `DATABASE_URL` should look like:

```
postgresql://<PRISMA_POSTGRES_USER>:<PRISMA_POSTGRES_PASSWORD>@localhost:5434/<PRISMA_POSTGRES_DB>
```

## API overview

Full, interactive documentation is served at `/docs`.

| Resource | Endpoints                                                                                   |
| -------- | ------------------------------------------------------------------------------------------- |
| Auth     | `POST /auth/register`, `POST /auth/login`, `POST /auth/refresh`, `GET /auth/logout`, `GET /auth/@me` |
| Movies   | `GET /movies`, `POST /movies`, `GET /movies/:id`, `PUT /movies/:id`, `DELETE /movies/:id`   |
| Actors   | `POST /actors`                                                                              |
| Reviews  | `POST /reviews`                                                                             |

## Database

The schema lives in `prisma/schema.prisma` (models: `User`, `Movie`, `MoviePoster`, `Review`, `Actor`; enum: `Genre`). The generated client is written to `src/generated/prisma`.

```bash
# Create and apply a new migration during development
bunx prisma migrate dev --name <migration-name>

# Regenerate the client after changing the schema
bunx prisma generate
```

## Scripts

| Command               | Description                    |
| --------------------- | ------------------------------ |
| `bun run start`       | Start the app                  |
| `bun run start:dev`   | Start in watch mode            |
| `bun run start:debug` | Start in debug + watch mode    |
| `bun run build`       | Compile to `dist/`             |
| `bun run start:prod`  | Run the compiled build         |
| `bun run lint`        | Lint with oxlint               |
| `bun run format`      | Format with Prettier           |
| `bun run test`        | Unit tests                     |
| `bun run test:cov`    | Unit tests with coverage       |
| `bun run test:e2e`    | End-to-end tests               |

## Observability

The app is instrumented with [NestJS Observe](https://observe.nestjs.com) (traces, errors, logs and metrics). To connect it, run:

```bash
npx @nestjs/observe link
```

It writes `OBSERVE_APP_KEY` and `OBSERVE_APP_SECRET` to `.env`. In production, set both variables in the environment instead.

## License

UNLICENSED (private project).
