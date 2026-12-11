# Proposed solution

## Account and workspace model

One Supabase Auth identity can own or join multiple workspaces. A workspace contains
multiple planning accounts. A planning account can exist offline or connect to a provider.
Switching the active account changes queries, uploads, grid, calendar, drafts, and analytics
together. Every persisted resource belongs to a workspace and, where relevant, an account.

Roles: owner, admin, editor, viewer. Invitations and per-account access are part of full
parity; initial delivery proves owner access first. No subscription or entitlement model.

## Authentication

Email/password sign up, email confirmation, sign in, recovery request, recovery callback,
set new password, sign out, and session expiry handling on both clients. Web uses Supabase
SSR cookie handling; iOS uses persistent secure session storage and deep links. Password
recovery must validate the callback and session before accepting a new password. Define
redirect allowlists separately for development, staging, and production.

Account deletion and data export are launch requirements. Deleting an Instagram connection
must cancel its provider jobs without silently deleting planning media or drafts.

## Planner

Instagram-style three-column grid with square/rectangle display preference, posted-content
reference, and separate Feed, Reels, Stories, and eventual TikTok views. Import images,
videos, and ordered carousel media; edit captions, alt text, covers, first comment, tags,
and publishing options. Keep published references fixed in the planner until a supported
provider capability is verified. Reels shown in Feed reference the same post.

Drag/drop, swap, shuffle, multi-select actions, keyboard move controls, and native accessible
move controls update one canonical order. The [scheduling contract](../scheduling.md)
defines how dates move with that order. No date is required for a draft.

Calendar day/week/month views use the same schedule as the grid. A detail screen shows
the chosen account, publishing mode, time zone, validation issues, and status. A reorder
reports every date changed by the operation and supports a revision-aware undo.

## Publishing and assistance

Support manual export/share and reminders as well as provider auto-publishing where
authorized. Queue status, reconnect requests, processing errors, and retries are visible.
Advanced editor, reusable captions/hashtag groups, analytics, moderation, team access,
and cross-posting remain explicitly represented in the feature inventory and backlog.

Provider-unavailable features need a clear manual alternative or unavailable explanation.
Never report success before provider confirmation. No placeholder button may represent
a supposedly completed parity feature.
