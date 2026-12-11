# Proposed architecture

## Stack

- Tooling: Node 24, pnpm workspaces, Turborepo, strict TypeScript, shared lint/format config.
- Web: Next.js App Router, React, Tailwind v4, shadcn/Radix, CVA, React Hook Form,
  TanStack Query, dnd-kit. Use client rendering only where interaction requires it.
- iOS: Expo, Expo Router, native gestures, image/media pickers, SecureStore, notifications,
  and native sharing. Use development builds for native feature verification.
- API: NestJS modules, validated DTOs, OpenAPI, explicit authorization and service boundaries.
- Worker: separate NestJS application context for dispatch, media processing, reminders,
  imports, and analytics synchronization. PostgreSQL durable jobs/outbox initially avoid
  adding Redis as another required service.
- Data: Supabase Postgres, Auth, Storage, Realtime. SQL migrations and generated DB types.
- Deployment: Docker Compose for web, API, worker, and HTTPS reverse proxy. Hosted Supabase
  by default; a separately pinned official self-hosted Supabase Compose stack is optional.

Pin compatible versions from live package registries during implementation. Do not copy
example Expo versions from documentation without checking release and peer compatibility.

## Layout

```text
apps/web/src/{app,components,constants,hooks,queries,themes,types,utils}
apps/mobile/src/{app,components,constants,hooks,queries,types,utils}
apps/api/src/{auth,workspaces,accounts,media,posts,scheduling,providers,teams,insights}
apps/worker/src/{dispatch,rendering,reminders,sync}
packages/domain       # pure order, scheduling, validation, capability rules
packages/contracts    # API schemas and generated client types
packages/api-client   # platform-neutral authenticated client
packages/config       # TypeScript, lint, format conventions
supabase/{migrations,tests,seed.sql,config.toml}
infra/{docker,caddy,supabase}
docs/
```

## Boundaries

Supabase handles identity; NestJS verifies access tokens and enforces workspace/account
membership for commands. User-scoped reads and Realtime use RLS; never expose a service
role key or provider token to either client. Use explicit authorized DB transactions for
business writes. A privileged worker must still scope every job to its recorded owner.

Authentication and post data are dynamic. The owner's static-site fetching convention
cannot apply to private live planner data. Keep fixed UI copy in constants; keep user
posts in the database and async state in TanStack Query. Store UTC instants with IANA
time zones, using explicit conversion at input and presentation boundaries.

## Data model

- `profiles` references Auth users; `workspaces`, `workspace_members`, `invitations`.
- `planning_accounts` records display identity, timezone, grid preference, revision.
- `provider_connections` stores provider identity and capabilities; encrypted credential
  records are private to backend roles, with refresh/expiry/revocation metadata.
- `posts` contains kind, caption, first comment, status, order, optional schedule,
  publishing mode, revision, show-in-feed setting, and archive timestamps.
- `media_assets`, `post_media`, `editing_recipes`, `rendered_variants` separate originals,
  carousel order, covers, transforms, validation results, and export files.
- `publication_targets`, `publish_attempts`, `provider_containers`, `jobs`, `outbox_events`
  support per-destination lifecycle and recovery. Partial cross-post success is representable.
- `caption_templates`, `hashtag_groups`, `hashtag_group_items`, `content_ideas`.
- `metric_snapshots`, `comments`, `notification_devices`, `audit_events`.

Use UUIDs, owner/account foreign keys, RLS, explicit status constraints, revision fields,
uniqueness constraints for provider IDs and active jobs, and indexed due-job lookups.

## Media and provider safety

Private storage with signed upload/download URLs, MIME and size validation, ownership
checks, and worker probing/transcoding. Provider imports must enforce URL/redirect/IP
allowlists to prevent SSRF. Grant Meta a reachable URL with a lifetime sufficient for
container processing. Localhost storage cannot be fetched by Meta.

OAuth uses server-owned, expiring, single-use state bound to the intended workspace/account.
Encrypt tokens, redact logs, verify webhooks, handle refresh and revocation, and cancel
pending work on disconnect. Revalidate permissions immediately before publishing.

## Realtime and offline

Queries are keyed by account and workspace. Realtime invalidates snapshots rather than
mutating schedule fragments. Optimistic changes roll back or refetch on stale revisions.
iOS may cache drafts and queue uploads, but schedule mutations require server confirmation;
do not imply guaranteed offline scheduling.

## Verification

Unit-test schedule/order/DST rules. Integration-test account isolation, RLS, rollback,
reorder-versus-worker races, job recovery, and auth callbacks. Keep a small web e2e suite
for signup/recovery and planner persistence; native tests cover picking media, dragging,
deep links, and share/reminder flows. Add provider contract fixtures and real-account
smoke checks separately. No production credentials in test fixtures.

Development and deployment details: [Environment](../development.md).
