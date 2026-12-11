# Delivery plan

Status: proposed, awaiting scope approval. No application implementation has started.
No app version exists yet; this plan has not been applied to a release.

## Initial delivery arc

### M00: evidence and integration spikes

Status: partial. Kind: discovery.

Public feature research and local project inspection are recorded. Remaining: signed-in
web capture, installed iOS capture, owner repo decision, and Meta login/capability spike.
Confirm whether current advertising reflects features actually accessible on each platform.

Done when access gaps and provider capabilities are documented, and the owner approves
M01/M02 scope. Do not describe discovery as verified reverse engineering of the full apps.

### M01: monorepo foundation

Status: proposed. Kind: system. Depends on approved M00 scope.

Create a feature branch/worktree in the selected repository. Set up web, Expo, API, worker,
shared packages, local Supabase migrations, environment validation, seeded data, and CI.
Provide native hot reload and Compose deployment modes. Build a web primitive specimen
and mobile shell. No billing packages, tables, routes, or subscription checks.

Done when clean install, lint, strict types, domain tests, web/API/worker builds, mobile
bundle/Expo Doctor, and Compose configuration checks pass. Run local services and verify
health and DB persistence after restart. Compare the specimen to available source evidence;
report any visual parity gate that remains blocked.

### M02: authenticated multi-account planner

Status: proposed. Kind: proving surface. Depends on M01 gate.

Web and iOS sign up, confirmation, login, password recovery, new password, and logout;
two independent planning accounts; image/video/carousel import and durable storage;
caption/alt-text editing; optional datetime; drag/drop and accessible reorder; collision
resolution in one transaction; calendar; account timezone; cross-device persistence.
Published references are read-only. Manual share/export is supported. No live auto-post
is implied by this milestone.

Done when a user can plan and reorder scheduled posts for one account without changing
another account, reload both clients, and see the same order and dates. Tests cover stale
edits, DST, blank schedules, account isolation, rollback, and a claimed publishing job.
Review at desktop/mobile sizes and in the iOS simulator/device. Human gate before expansion.

## Full-parity backlog

The following are scope obligations, not yet approved surface milestones. Cut their precise
milestone graph after M02 proves conventions, following the owner's process skill.

- Publishing: OAuth, synchronization, photos/carousels/Reels/Stories, covers, first comment,
  capabilities, people/location/product tags, reminders, retry/reconciliation, reconnect.
- Creation: photo editor and original presets, split images, text/frames/graphics/templates,
  background removal, blemish/whitening, resizing, video trim/music/voiceover/transitions,
  speech-to-text, export rendering, stock sources, URL imports, Top 9.
- Writing: caption library, formatting/symbols, hashtag finder/SEO, reusable groups.
- Insight and engagement: post/account/audience metrics, best-time insights, hashtag
  comparisons, permitted competitor insights, comment reply/hide, content ideas calendar.
- Collaboration: invites, permissions, per-account access, backups/export, audit history,
  multi-device conflict handling, deletion.
- Cross-platform parity: Facebook/TikTok authorization and publishing with per-target
  status/capability validation; native integrations for supported import sources.
- Launch sweep: accessibility, security, queue recovery/load, device testing, backups and
  restore drill, deployment runbook, TestFlight, observability, retention and deletion.

Each feature must link to source evidence, have web/iOS applicability recorded, and pass
its own acceptance checks. An unavailable API or license becomes an explicit owner decision,
not an unmentioned omission or a mocked success.

## Review and recording

Keep changes on disk until the owner requests commits/pushes/PRs, per the git skill.
Never merge for the owner. Starting the runtime for their ongoing preview is distinct
from a temporary verification server, which must be stopped after its checks.
