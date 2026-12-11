# Observations

## The problem

Visual grid planning and a real publishing schedule must agree across devices. A user
must be able to plan several accounts without losing drafts or inadvertently posting to
the wrong one. Preview's public product scope extends beyond a simple grid.

## The hardest failure mode

A reorder races with a publishing worker or another device. The grid appears saved,
but stale jobs publish content twice, at an old time, or in the wrong order.

Direction: make Postgres the schedule authority. Apply order and schedule changes in
one transaction with an account revision check. Workers must revalidate revisions and
claim due work atomically. Handle uncertain provider responses through reconciliation,
not blind retries. See the [scheduling contract](../scheduling.md).

## Key decisions

- Separate a user's app login from their Instagram authorization and planning accounts.
- Keep planning useful without Instagram login. Provider capabilities determine what
  can be published, synchronized, tagged, or measured.
- Share domain rules and API contracts between web, iOS, and API. Native UI remains native.
- Run durable publishing on the server, independent of browser tabs and iOS backgrounding.
- Store original media and reversible editing recipes separately from rendered exports.
- Track unverified advertised behavior separately from observed behavior.
- Treat missing API metrics as unavailable, never as zero or synthetic measurements.

## What to prove first

After the system foundation, build authentication, two planning accounts, media upload,
optional scheduling, and reorder with an atomic schedule update on both web and iOS.
Verify persistence across sessions and devices and rejection of stale concurrent edits.

## Access gaps

- Web navigation reached `https://preview.app/login`. Two browser snapshots failed with
  `Preview automation snapshot timed out after 15000ms.` No signed-in flow was inspected.
- No installed Preview iOS application was inspected. App Store descriptions and public
  mobile tutorials are evidence of advertised features, not current interaction parity.
- Notion's tkodev Start Here could not be fetched: `Unknown tool({"name":"notion.fetch"})`.
  User-specific project context beyond the local checkout remains provisional.
- Meta's direct documentation returned HTTP 429. Its official Postman collection provides
  partial API evidence; each chosen login route still needs a real-account capability spike.
- Docker CLI exists, but the OrbStack socket was unavailable. Local containers cannot run
  until the container engine starts. Node 24.11.1, pnpm 10.28.0, and Xcode 26.4 are installed.
