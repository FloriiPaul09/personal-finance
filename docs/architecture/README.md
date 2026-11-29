# Architecture

## Scope

Cross-cutting decisions that affect more than one area of the project (database, backend, frontend, DevOps): technology stack, authentication, structure of the backend solution, testing strategy, repository layout, and the Architecture Decision Records (ADRs) that justify them.

## Micro categories

| Document | Covers | Status |
|---|---|---|
| [authentication.md](authentication.md) | How users sign in, how sessions work, how data is owned per user | Decided — ADR-0001 |
| [backend-structure.md](backend-structure.md) | Projects of the .NET solution, vertical slices, endpoints, shared code and duplication | Decided — ADR-0002, ADR-0003; solution created |
| [testing-strategy.md](testing-strategy.md) | Test levels, tools, minimum required tests, CI | Decided — ADR-0006; test projects and Vitest set up |
| [repository-structure.md](repository-structure.md) | Monorepo layout, top-level files, repository rules | Decided — ADR-0007, ADR-0009; skeleton created |

## Architecture Decision Records

ADRs live in [`adr/`](adr/) and are named `NNNN-short-title.md`. Each one records context, decision, consequences and rejected alternatives.

- **Status values**: `Proposed`, `Accepted`, `Superseded by ADR-NNNN`.
- An accepted ADR is not rewritten: if the decision changes, a new ADR supersedes it and the old one is marked accordingly.
- Numbers follow the order in which ADRs are written, not the order of decisions (ADR-0007 records the initial stack retroactively).

| ADR | Title | Status | Date |
|---|---|---|---|
| [0001](adr/0001-authentication.md) | Authentication with ASP.NET Core Identity | Accepted | 2026-11-09 |
| [0002](adr/0002-backend-structure.md) | Backend structure — vertical slices with Domain and Infrastructure projects | Accepted | 2026-11-09 |
| [0003](adr/0003-minimal-api.md) | Endpoints with native Minimal API | Accepted | 2026-11-09 |
| [0004](adr/0004-angular-ui-library.md) | Angular Material as the UI component library | Accepted | 2026-11-09 |
| [0005](adr/0005-license.md) | MIT license for the repository | Accepted | 2026-11-09 |
| [0006](adr/0006-testing-strategy.md) | Risk-focused testing strategy | Accepted | 2026-11-09 |
| [0007](adr/0007-tech-stack.md) | Technology stack (retroactive) | Accepted | 2026-11-09 |
| [0008](adr/0008-local-development-environment.md) | Local development environment | Accepted | 2026-11-09 |
| [0009](adr/0009-repository-workflow.md) | Repository workflow — branches, commits and dependency updates | Accepted | 2026-11-09 |
| [0010](adr/0010-data-model-and-user-isolation.md) | Data model, keys and per-user isolation | Accepted | 2026-11-10 |
| [0011](adr/0011-persistence-testing.md) | Persistence tests — one container, one database per test class | Accepted | 2026-11-10 |
| [0012](adr/0012-api-foundation.md) | API foundation — endpoint discovery, secure-by-default authorization, validation and tooling | Accepted | 2026-11-12 |
| [0013](adr/0013-error-responses-and-concurrency.md) | Error responses, optimistic concurrency over HTTP and access to other users' data | Accepted | 2026-11-12 |
| [0014](adr/0014-authentication-endpoints-and-sessions.md) | Authentication endpoints, CSRF, sessions and authentication in tests | Accepted | 2026-11-12 |
| [0015](adr/0015-resource-conventions-and-accounts.md) | Resource endpoint conventions and the accounts module | Accepted | 2026-11-12 |
| [0016](adr/0016-categories-module.md) | The categories module | Accepted | 2026-11-12 |
| [0017](adr/0017-transactions-and-tags.md) | Transactions, tags, paging and offline-safe creation | Accepted | 2026-11-12 |
| [0018](adr/0018-transfers-module.md) | The transfers module | Accepted | 2026-11-12 |
| [0019](adr/0019-budgets-module.md) | The budgets module | Accepted | 2026-11-12 |
| [0020](adr/0020-dashboard-module.md) | The dashboard module | Accepted | 2026-11-12 |
| [0021](adr/0021-frontend-foundation.md) | Frontend foundation — theme, structure, navigation, state, API client and i18n | Accepted | 2026-11-13 |
| [0022](adr/0022-frontend-api-integration.md) | Frontend integration with the API — antiforgery, errors, versions, paging and ids | Accepted | 2026-11-16 |
| [0023](adr/0023-frontend-authentication.md) | Frontend authentication — session, guards, expired sessions, forms and end-to-end tests | Accepted | 2026-11-17 |
| [0024](adr/0024-frontend-shared-components.md) | Frontend shared components — amounts, dates, page states and a component catalog | Accepted | 2026-11-17 |
| [0025](adr/0025-frontend-accounts-and-categories.md) | Frontend accounts and categories — reference data, selectors, archive and delete | Accepted | 2026-11-17 |
| [0026](adr/0026-frontend-transactions-and-transfers.md) | Frontend transactions and transfers — quick entry, movement list, filters, undo | Accepted | 2026-11-17 |
| [0027](adr/0027-frontend-budgets.md) | Frontend budgets — progress of the month, budget form, stop and delete | Accepted | 2026-11-17 |
| [0028](adr/0028-frontend-dashboard.md) | Frontend dashboard — home page of the month and chart library | Accepted | 2026-11-17 |
| [0029](adr/0029-precise-openapi-contract.md) | A precise OpenAPI contract, written at build time | Accepted | 2026-11-19 |
| [0030](adr/0030-continuous-integration.md) | Continuous integration with GitHub Actions | Accepted | 2026-11-24 |
| [0031](adr/0031-dependency-security.md) | Dependency security and .NET version upgrades | Accepted | 2026-11-24 |
| [0032](adr/0032-container-images.md) | Container images and the Compose setup of a real instance | Accepted | 2026-11-28 |

## Current state

- **Initial architecture complete**: stack (ADR-0007), authentication (ADR-0001), backend structure (ADR-0002), endpoint style (ADR-0003), UI library (ADR-0004, documented in [frontend/ui-components.md](../frontend/ui-components.md)), license (ADR-0005), testing strategy (ADR-0006), repository layout.
- **Repository published** on GitHub as the public repository [`FloriiPaul09/personal-finance`](https://github.com/FloriiPaul09/personal-finance), skeleton created by `[DevOps]` (ADR-0008, ADR-0009): .NET solution `PersonalFinance.slnx`, Angular workspace with pnpm and Vitest, Compose with PostgreSQL.
- **Data model implemented** by `[DB]` (ADR-0010, ADR-0011): domain entities and rules, `AppDbContext` with Identity, isolation filter and interceptor, `InitialCreate` migration, default categories; see [database/README.md](../database/README.md).
- **Backend API complete** in `[Backend]` (blocks 1–9, ADR-0012–ADR-0020): foundation (endpoint discovery, fallback policy, current user, validation, OpenAPI, architecture tests, ADR-0012), error handling (ProblemDetails with codes, versions with `ETag` / `If-Match`, ADR-0013), authentication (login, CSRF, rate limiting, initial user, keys in the database, ADR-0014), accounts together with the conventions of every resource (enums as strings, amounts as numbers, list envelope, ADR-0015), categories (ADR-0016), transactions and tags (ADR-0017), transfers (ADR-0018), budgets (ADR-0019), dashboard (ADR-0020): every MVP endpoint is implemented. The OpenAPI document is precise enough to generate the client's types without corrections (numbers, months, `If-Match` / `ETag`, error shape, camelCase field names) and is written at build time on request (ADR-0029); see [backend/README.md](../backend/README.md).
- **Frontend MVP complete** in `[Frontend]` (blocks 1–8): foundation done (theme with dark mode from the system, structure by feature with boundaries checked by Sheriff, shell with navigation bar or rail, stores with signals, types generated from OpenAPI, `@angular/localize`, ADR-0021); backend integration done (antiforgery at startup without blocking offline, `ApiError` with messages by code, `If-Match` from the version, cursor pager, UUIDv7 ids, ADR-0022); authentication done (login, session asked on the first protected page, `canMatch` guards, expired session back to the login, logout with a reload, settings, Signal Forms, Playwright on the real stack, ADR-0023); shared components done (Italian amount input with `number` values, `YYYY-MM-DD` date adapter tested in three time zones, month selector, page states, development-only catalog, ADR-0024); accounts and categories done (pages and forms, one list of each in `core` refreshed through `DataChanges`, selectors, archive with undo and delete only when allowed, ADR-0025); transactions and transfers done (quick entry with recent categories, kind tabs with transfers as their own feature, list by day with infinite scroll and filters in the URL, "Annulla" after saving, tags with suggestions, ADR-0026); budgets done (progress of the month with an amber warning, budget form with its history, stop with "Annulla", categories that cannot get a budget disabled with the reason, ADR-0027); dashboard done (home page of the month from one request, totals per currency, top 3 budgets, spending as bars with their list, current balances, Chart.js 4 with ng2-charts only in `shared/charts`, chart colors as tokens, ADR-0028); API types generated from the document the API build writes, without adjustments (ADR-0029); see [frontend/README.md](../frontend/README.md).
- **Continuous integration** in `[DevOps]` (block 1, ADR-0030): every pull request and push to `main` builds and tests backend and frontend with coverage, checks the OpenAPI contract, runs the end-to-end tests and validates Compose; titles are checked by commitlint; `ci` and `pr-title` are required to merge; see [devops/ci-cd.md](../devops/ci-cd.md).
- **Dependency security** in `[DevOps]` (block 2, ADR-0031): Dependabot alerts and grouped security updates, no manual pins, dependency review on pull requests; a new .NET major is one planned change with its own ADR.
- **Container images** in `[DevOps]` (block 3, ADR-0032): API on `aspnet` chiseled-extra and frontend on `nginx-unprivileged` (static files and `/api` proxy, one origin), `compose.app.yaml` beside the development `compose.yaml`, secrets required, built and smoke-tested in CI.
- Detail questions are handed off to the other areas (see below).

## Decisions

| Date | Decision | Reference |
|---|---|---|
| 2026-11-09 | Angular + ASP.NET Core (LTS) + EF Core/Npgsql + PostgreSQL + Docker Compose, monorepo on GitHub | [ADR-0007](adr/0007-tech-stack.md) |
| 2026-11-09 | ASP.NET Core Identity from day one, cookie-based session, registration disabled by default, `UserId` on every user-owned entity | [ADR-0001](adr/0001-authentication.md) |
| 2026-11-09 | Three backend projects: `Api` (vertical slices by module), `Domain` (no dependencies), `Infrastructure` (EF Core, Identity); no repository layer | [ADR-0002](adr/0002-backend-structure.md) |
| 2026-11-09 | Native Minimal API: one endpoint per slice, automatic registration, one route group per module | [ADR-0003](adr/0003-minimal-api.md) |
| 2026-11-09 | Angular Material + CDK as UI foundation, shared wrappers for missing components, separate chart library | [ADR-0004](adr/0004-angular-ui-library.md) |
| 2026-11-09 | MIT license; contributions accepted under the same license | [ADR-0005](adr/0005-license.md) |
| 2026-11-09 | Risk-focused testing: domain unit, API integration on real PostgreSQL with per-endpoint isolation tests, architecture tests, Vitest, a few Playwright E2E; coverage without threshold | [ADR-0006](adr/0006-testing-strategy.md) |
| 2026-11-09 | Monorepo layout with `.github/`, `backend/`, `frontend/`, `docs/` and project-wide files at the root | [repository-structure.md](repository-structure.md) |
| 2026-11-09 | Database in Docker and applications on the host; versioned development defaults; PostgreSQL 18 pinned once in Compose and read by Testcontainers; pnpm 11 | [ADR-0008](adr/0008-local-development-environment.md) |
| 2026-11-09 | Repository `personal-finance` (projects `PersonalFinance.*`), strict GitHub Flow with squash merge, commits `type(area[/module])`, Dependabot | [ADR-0009](adr/0009-repository-workflow.md) |
| 2026-11-10 | `Guid` keys everywhere, snake_case tables, named query filter + composite foreign keys `(user_id, id)`, signed amounts, transfers as two legs, computed balances, budgets with `effective_from` (decided in `[DB]`) | [ADR-0010](adr/0010-data-model-and-user-isolation.md) |
| 2026-11-10 | Persistence tests: one container per run, migrated template, one database per test class; `Infrastructure.Tests` and `Testing` projects (decided in `[DB]`) | [ADR-0011](adr/0011-persistence-testing.md) |
| 2026-11-12 | API foundation: `IEndpoint<TModule>` discovered at startup, fallback policy requiring authentication, `HttpCurrentUser`, built-in validation, manual mapping, no mediator, OpenAPI + Scalar in Development, ArchUnitNET and banned `IgnoreQueryFilters` (decided in `[Backend]`) | [ADR-0012](adr/0012-api-foundation.md) |
| 2026-11-12 | Errors as ProblemDetails with stable `code` and `traceId`; domain codes `400` / `409` / `500` by family; duplicates from unique indexes `409`; `ETag` + mandatory `If-Match` (`428` / `412`); other users' data `404` (decided in `[Backend]`) | [ADR-0013](adr/0013-error-responses-and-concurrency.md) |
| 2026-11-12 | Custom auth endpoints, registration only when enabled, `SameSite=Strict` + antiforgery tokens, password ≥ 12, lockout 5 / 15 min, sliding 14-day cookie, login rate limiter, Data Protection keys in the database, test authentication handler (decided in `[Backend]`) | [ADR-0014](adr/0014-authentication-endpoints-and-sessions.md) |
| 2026-11-12 | Resource conventions: enums as `camelCase` strings, amounts as JSON numbers, every list in `{ items }`, one response type per resource; accounts with balance computed in SQL, archive actions, delete only without movements (decided in `[Backend]`) | [ADR-0015](adr/0015-resource-conventions-and-accounts.md) |
| 2026-11-12 | Categories: flat list with filters, `PUT` of name + kind + parent, restore one category at a time, delete only when unused (decided in `[Backend]`) | [ADR-0016](adr/0016-categories-module.md) |
| 2026-11-12 | Transactions: kind + positive amount in, `signedAmount` out; client UUIDv7 ids for offline-safe creates; cursor paging; tags by name (decided in `[Backend]`) | [ADR-0017](adr/0017-transactions-and-tags.md) |
| 2026-11-12 | Transfers: one response with both legs, listed through transactions, one version for the whole transfer, client ids (decided in `[Backend]`) | [ADR-0018](adr/0018-transfers-module.md) |
| 2026-11-12 | Budgets: entries as a resource, months `yyyy-MM`, progress of a month equal to the domain, stop vs delete (decided in `[Backend]`) | [ADR-0019](adr/0019-budgets-module.md) |
| 2026-11-12 | Dashboard: one request, sums per currency, spending per top-level category, archived accounts in the totals (decided in `[Backend]`) | [ADR-0020](adr/0020-dashboard-module.md) |
| 2026-11-13 | Frontend foundation: M3 theme `azure` with dark mode from the system, Roboto and Material Symbols self-hosted, folders by feature with Sheriff boundaries, navigation bar / rail with a new expense button, stores with signals and `httpResource`, OpenAPI types with hand-written services, `@angular/localize` (source `it`), `v8` coverage (decided in `[Frontend]`) | [ADR-0021](adr/0021-frontend-foundation.md) |
| 2026-11-16 | Frontend integration with the API: antiforgery requested at startup (never blocking), every error an `ApiError` with an Italian message by `code` and a global snackbar, explicit `If-Match` from the body version, `cursorPager`, UUIDv7 ids with `uuid`, types from a committed and adjusted OpenAPI snapshot (decided in `[Frontend]`) | [ADR-0022](adr/0022-frontend-api-integration.md) |
| 2026-11-17 | Frontend authentication: session store asked by `canMatch` guards (never at startup), "unavailable" page, one interceptor for expired sessions, logout with a full reload, settings behind an account button, Signal Forms, Playwright in `frontend/e2e` on the real stack with phone and desktop projects and one login per run (decided in `[Frontend]`) | [ADR-0023](adr/0023-frontend-authentication.md) |
| 2026-11-17 | Frontend shared components: amounts as `number` with an Italian parser and a Signal Forms amount input, own `YYYY-MM-DD` date adapter (no `Date`, no `Temporal` until Safari), month selector, small page-state components, income green from a generated palette, catalog in development only (decided in `[Frontend]`) | [ADR-0024](adr/0024-frontend-shared-components.md) |
| 2026-11-17 | Frontend accounts and categories: forms as pages, accounts and categories read once in `core` and read again after writes through `DataChanges`, archive with "Annulla" and delete with confirmation only when the API allows it, categories in a tab per kind, Material selects as selectors, currency suggestions from `Intl`, snackbar and date adapter kept out of the initial bundle (decided in `[Frontend]`) | [ADR-0025](adr/0025-frontend-accounts-and-categories.md) |
| 2026-11-17 | Frontend transactions and transfers: quick entry as one page with the amount focused, the 6 recent categories and the last account kept on the device; tabs "Uscita / Entrata / Trasferimento" with transfers as their own feature; movement list by day with infinite scroll, period and filters in the URL shown as chips; delete from the edit page with confirmation; "Annulla" after saving; tags as chips with suggestions; `PageExit` back only to a page of the app (decided in `[Frontend]`) | [ADR-0026](adr/0026-frontend-transactions-and-transfers.md) |
| 2026-11-17 | Frontend budgets: budgets of a month with rows opening their expenses, progress bar in `shared/ui` with three states and an amber warning token, budget form per category with the month and the history, "Ferma" with "Annulla" and delete of an entry with confirmation, categories that cannot get a budget disabled with the reason, amounts in euros until budgets have a currency (decided in `[Frontend]`) | [ADR-0027](adr/0027-frontend-budgets.md) |
| 2026-11-17 | Frontend dashboard: Chart.js 4 with ng2-charts as the chart library, only in `shared/charts` and only the parts a chart draws; chart colors as tokens checked for color blindness, always beside the figures in text; home page with the month in the URL (never in the future), totals per currency, the 3 budgets closest to their limit, spending per category as ranked bars with their list, current balances; first-use invitation; E2E on an account in its own currency (decided in `[Frontend]`) | [ADR-0028](adr/0028-frontend-dashboard.md) |
| 2026-11-19 | Precise OpenAPI contract: numbers only as JSON numbers (`NumberHandling = Strict`), `YearMonth` and `?month=` as `yyyy-MM` strings, `If-Match` / `ETag` / `412` / `428` and a `ProblemDetails` schema by convention, `errors` keys in camelCase, document written at build time on request; frontend types generated without adjustments (decided in `[Backend]`) | [ADR-0029](adr/0029-precise-openapi-contract.md) |
| 2026-11-24 | CI with GitHub Actions: every job on every pull request and push to `main`, end-to-end tests included; a summarizing `ci` job and `pr-title` as required checks; coverage in the run summary without a service; commitlint configured in `.github/commitlint`; actions pinned to commit SHAs (decided in `[DevOps]`) | [ADR-0030](adr/0030-continuous-integration.md) |
| 2026-11-24 | Dependency security: Dependabot alerts and grouped security updates, manual pins of transitive packages removed, dependency review on pull requests (moderate and up), majors of the packages that follow .NET excluded from Dependabot — a new .NET is one planned change with its own ADR (decided in `[DevOps]`) | [ADR-0031](adr/0031-dependency-security.md) |
| 2026-11-28 | Container images: API on `aspnet:10.0.15-noble-chiseled-extra` (non-root, no shell, ICU), frontend on `nginx-unprivileged` with the `/api` proxy, security and cache headers; `compose.app.yaml` beside `compose.yaml`, selected by `COMPOSE_FILE` in `.env`, secrets required, database port not published; images built and smoke-tested in CI (decided in `[DevOps]`) | [ADR-0032](adr/0032-container-images.md) |

## Tests

- `Architecture.Tests` checks the dependency rules of ADR-0002 and the rules of the API with ArchUnitNET ([backend/testing.md](../backend/testing.md#architecture-tests)).
- `PostgresImageTests` checks that the PostgreSQL version is pinned once ([devops/docker.md](../devops/docker.md)).
- The remaining decisions are verified by the tests described in each micro category.

## Scalability

Architectural choices are made assuming the app may become multi-user and accept external contributors: when two options cost about the same today, prefer the one that reaches that future without a rewrite. The backend can grow from a single API host to API + worker, and from module folders to a modular monolith, without changing the structure decided in ADR-0002 and ADR-0003. Multi-user is a configuration change plus UI thanks to ADR-0001.

## Handoffs to other areas

Questions raised here that belong to another conversation. Each one is detailed in the linked document. Resolved items are marked ✅ with the place where they were decided.

### `[DB]`
- ✅ `UserId` on every owned entity, global query filters, `SaveChanges` interceptor for `UserId` / `CreatedAt` / `UpdatedAt` — decided in `[DB]`, [ADR-0010](adr/0010-data-model-and-user-isolation.md), [database/user-isolation.md](../database/user-isolation.md)
- ✅ Identity key type (`Guid`) and table naming (snake_case) — decided in `[DB]`, [ADR-0010](adr/0010-data-model-and-user-isolation.md), [database/conventions.md](../database/conventions.md)
- ✅ PostgreSQL version pinned once, shared by Compose and Testcontainers — decided in `[DevOps]`, [ADR-0008](adr/0008-local-development-environment.md)

### `[Backend]`
- ✅ Auth endpoints (custom, registration only when enabled), CSRF (antiforgery tokens), password / lockout / cookie values, login rate limiting, Data Protection keys (database) — decided in `[Backend]`, [ADR-0014](adr/0014-authentication-endpoints-and-sessions.md)
- ✅ Authorization fallback policy, `IEndpoint` discovery mechanics, OpenAPI UI (Scalar, Development only) — decided in `[Backend]`, [ADR-0012](adr/0012-api-foundation.md)
- ✅ Validation approach (built-in .NET 10), mapping (manual), mediator (none) — decided in `[Backend]`, [ADR-0012](adr/0012-api-foundation.md)
- ✅ Error model, domain side: domain errors are exceptions (`DomainException` with a stable code) — decided in `[DB]`, [ADR-0010](adr/0010-data-model-and-user-isolation.md); the HTTP mapping stays in `[Backend]`
- ✅ Architecture-test library (ArchUnitNET) — decided in `[Backend]`, [ADR-0012](adr/0012-api-foundation.md); ✅ expected status for cross-user access (`404`) — [ADR-0013](adr/0013-error-responses-and-concurrency.md); ✅ test authentication (test handler + real login) — [ADR-0014](adr/0014-authentication-endpoints-and-sessions.md) — [testing-strategy.md](testing-strategy.md)
- ✅ Testcontainers fixture on `PostgresImage.Name` and database reset between tests — decided in `[DB]`: one container per run, migrated template, one database per test class, [ADR-0011](adr/0011-persistence-testing.md), [database/testing.md](../database/testing.md)
- ✅ From `[DB]`: HTTP current user (`ICurrentUser`) — `HttpCurrentUser`, [backend/security.md](../backend/security.md#current-user)
- ✅ From `[DB]`: HTTP status for concurrency conflicts — `412` with `ETag` / `If-Match`, [ADR-0013](adr/0013-error-responses-and-concurrency.md)
- ✅ Error model, HTTP side: ProblemDetails with stable `code`, domain codes by family — [ADR-0013](adr/0013-error-responses-and-concurrency.md)
- ✅ From `[DB]`: `DefaultCategoriesInitializer.EnsureForUserAsync` called after creating the initial user and at registration — [backend/security.md](../backend/security.md#initial-user)
- ✅ From `[DB]`: exposure of signed amounts in the API — kind + positive `amount` in requests, `signedAmount` in responses, [ADR-0017](adr/0017-transactions-and-tags.md)
- From `[Frontend]`: for the trend charts of the roadmap, an endpoint over a range of months (income, expenses and spending per category per month), as ADR-0020 foresees — [ADR-0028](adr/0028-frontend-dashboard.md)
- From `[Frontend]`: when accounts in other currencies arrive, give budgets a currency and count only the expenses in that currency (today `spent` adds every currency, and the app shows budgets in euros with `BUDGET_CURRENCY`) — [ADR-0027](adr/0027-frontend-budgets.md)
- ✅ From `[Frontend]`: numbers as `number` / `integer` only, `YearMonth` as a `yyyy-MM` string (also in `?month=`), `If-Match` / `ETag` with `412` / `428`, camelCase keys in validation `errors`; the adjustments in `frontend/scripts/api-types.mjs` and the key mapping of `ApiError` are gone; document exported at build time — done in `[Backend]`, [ADR-0029](adr/0029-precise-openapi-contract.md), [backend/api-endpoints.md](../backend/api-endpoints.md#openapi)

### `[Frontend]`
- ✅ From `[Backend]`: call `GET /api/auth/antiforgery` at startup and keep Angular's default XSRF names (`XSRF-TOKEN` / `X-XSRF-TOKEN`); send `If-Match` with the version on updates and deletes; switch on the error `code` — done in `[Frontend]`, [ADR-0022](adr/0022-frontend-api-integration.md). ✅ `GET /api/auth/me` to know whether to show the login — done in `[Frontend]`, [ADR-0023](adr/0023-frontend-authentication.md), [frontend/routing.md](../frontend/routing.md#authentication)
- ✅ From `[Backend]`: lists come as `{ "items": [...] }` (✅ `ListResponse<T>` / `PageResponse<T>`, `cursorPager`, ADR-0022), enums as `camelCase` strings, amounts as JSON numbers never added on the client; accounts expose `balance` and `hasMovements` (lock the currency, offer archive instead of delete), categories come as a flat list to group by `parentId` with `isInUse` / `hasSubcategories` — done in `[Frontend]`, [ADR-0025](adr/0025-frontend-accounts-and-categories.md), [frontend/ui-components.md](../frontend/ui-components.md#archive-and-delete)
- ✅ From `[Backend]`: the end-to-end login test (Playwright) is written with the login page — done in `[Frontend]`, [ADR-0023](adr/0023-frontend-authentication.md), [frontend/testing.md](../frontend/testing.md#end-to-end-playwright)
- From `[Backend]`: the offline queue of the PWA generates a UUIDv7 `id` for each expense and transfer and sends it again unchanged (✅ `newId()` chosen when the form opens, ADR-0022, ADR-0026); ✅ a transfer leg in the list opens `/api/transfers/{transferId}` (ADR-0026); ✅ budget screens send `month` explicitly and explain "stop from this month" vs "delete" (ADR-0027); ✅ the dashboard sends `month` explicitly, shows one row per currency and has its end-to-end test (ADR-0028); ✅ lists of transactions follow `nextCursor` (ADR-0026); ✅ amounts shown from `signedAmount` (ADR-0026) — [backend/api-endpoints.md](../backend/api-endpoints.md#transactions), [ADR-0017](adr/0017-transactions-and-tags.md)
- From `[DevOps]`: Dependabot pull request #52 (jsdom 30 → 31, a major; it replaced #1) fails two tests of `shared/charts/bar-chart.spec.ts` ("draws horizontal bars in the order given, from zero, in one color" and "returns the value as it is when the browser cannot compute it"): adapt the tests (or the CSS color resolution they check) to jsdom 31 on that branch, then merge it — kept open on purpose, [devops/repository-workflow.md](../devops/repository-workflow.md#dependency-updates-dependabot)
- ✅ From `[DevOps]`: flaky unit tests — the page tests reading the snackbar after archiving or restoring (`accounts-page.spec.ts`, `categories-page.spec.ts`) failed at random in CI because `Notifier` loads the snackbar with a dynamic `import()` that Angular does not wait for — fixed in `[DevOps]`: they wait with `snackBarHarness` from `core/testing`, [frontend/testing.md](../frontend/testing.md#unit-tests-vitest)
- From `[Backend]` to `[DB]`: a `pg_trgm` index on `transactions.description` when text search slows down — [ADR-0017](adr/0017-transactions-and-tags.md)
- ✅ Theme and dark mode (M3 `azure`, from the system), i18n approach (`@angular/localize`, source `it`) — decided in `[Frontend]`, [ADR-0021](adr/0021-frontend-foundation.md), [frontend/ui-components.md](../frontend/ui-components.md)
- ✅ Chart library (block 8: Chart.js 4 with ng2-charts) — [ADR-0028](adr/0028-frontend-dashboard.md), [frontend/ui-components.md](../frontend/ui-components.md); ✅ date adapter without time-zone shift — [ADR-0024](adr/0024-frontend-shared-components.md)
- ✅ `app-structure.md`, `state-management.md`, `routing.md` (routes, shell) — [ADR-0021](adr/0021-frontend-foundation.md); ✅ login, guards, `401` handling — [ADR-0023](adr/0023-frontend-authentication.md), [frontend/routing.md](../frontend/routing.md#authentication)
- ✅ Vitest setup — done in `[DevOps]` with the Angular unit-test builder ([devops/local-development.md](../devops/local-development.md#tests))
- ✅ Vitest coverage provider (`v8`), API client (types generated with `openapi-typescript`, services by hand) — [ADR-0021](adr/0021-frontend-foundation.md); ✅ Playwright location and phone viewport — [ADR-0023](adr/0023-frontend-authentication.md), [frontend/testing.md](../frontend/testing.md#end-to-end-playwright)

### `[DevOps]`
- From `[Backend]`: HTTPS is required for login outside `localhost` (`Secure` cookies); forwarded headers behind the reverse proxy for rate limiting — [backend/security.md](../backend/security.md#to-do--open-questions)
- ✅ From `[Backend]`: enable Dependabot alerts and security updates; vulnerable transitive packages are pinned by hand until then — done in `[DevOps]`: alerts and grouped security updates on, pins removed with ASP.NET Core 10.0.15, [ADR-0031](adr/0031-dependency-security.md), [devops/repository-workflow.md](../devops/repository-workflow.md#security-updates)
- HTTPS and reverse proxy, how the app is reached from the phone (LAN/VPN vs public) — [authentication.md](authentication.md)
- ✅ `Auth__*` variables in `.env.example` — [devops/configuration.md](../devops/configuration.md)
- ✅ CI workflow: jobs on pull requests vs main branch, coverage reporting, Docker for Testcontainers, when E2E tests run — done in `[DevOps]`: every job on every pull request and push to `main`, coverage in the run summary, Testcontainers on the runner's Docker, [ADR-0030](adr/0030-continuous-integration.md), [devops/ci-cd.md](../devops/ci-cd.md)
- ✅ From `[Frontend]`: run the Playwright tests in CI (`pnpm e2e` in `frontend/`) — done in `[DevOps]`: the `e2e` job on every pull request and push to `main`, PostgreSQL from `compose.yaml`, .NET SDK and Node from the repository, Chromium with `--with-deps`, report and traces uploaded on failure, [ADR-0030](adr/0030-continuous-integration.md), [devops/ci-cd.md](../devops/ci-cd.md#jobs)
- ✅ From `[Frontend]`: run `pnpm lint` and `pnpm test:coverage` (`lcov` report) in `frontend/` on every pull request — done in `[DevOps]`: the `frontend` job (plus `pnpm build`), lcov merged with the backend coverage in the run summary, [devops/ci-cd.md](../devops/ci-cd.md#coverage)
- ✅ From `[Backend]` / `[Frontend]`: check the API contract in CI — done in `[DevOps]`: the `api-contract` job, [devops/ci-cd.md](../devops/ci-cd.md#jobs). ✅ The document is exported at build time (`dotnet build backend/src/Api -p:OpenApiGenerateDocuments=true` → `backend/artifacts/openapi/openapi.json`, [ADR-0029](adr/0029-precise-openapi-contract.md)); the CI job runs that build (.NET SDK only, no database), then `pnpm api:types --file ../backend/artifacts/openapi/openapi.json` in `frontend/`, and fails when `frontend/src/app/core/api/openapi.json` or `schema.ts` change (`git diff --exit-code`) — [frontend/app-structure.md](../frontend/app-structure.md#api-types)
- ✅ Repository name, `.editorconfig` / `.gitattributes`, branch strategy, dependency updates — [ADR-0009](adr/0009-repository-workflow.md)
- ✅ Compose for development — [ADR-0008](adr/0008-local-development-environment.md); ✅ images and the Compose setup of a real instance — done in `[DevOps]`, [ADR-0032](adr/0032-container-images.md), [devops/docker.md](../devops/docker.md); HTTPS, exposure and backups — next block
- ✅ License section in the README, `CONTRIBUTING.md`; `LICENSE` with copyright holder Paul Florii, 2026 — [ADR-0005](adr/0005-license.md)

## To do / open questions

None for the initial phase. This macro reopens when a new cross-cutting decision is needed (e.g. multi-user rollout, Worker host, native clients): each one gets its own ADR.

---
_Last updated: 2026-11-28_
