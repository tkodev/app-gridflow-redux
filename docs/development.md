# Development and deployment

Status: design, not executable tooling yet. Commands below define the scripts to implement
in M01. They must not be reported as working until tested in a clean checkout.

## Recommended daily environment

Run Node 24 + pnpm + Turborepo on macOS, Expo/Metro and Xcode natively, and Supabase in
containers. Pin Node and pnpm in the repository, pin the CLI as a dev dependency, commit
the lockfile, and provide `.env.example` files with runtime schema validation.

This avoids mounting the iOS toolchain into a Linux container and keeps Fast Refresh and
native debugging direct. A devcontainer can support web/API work later, but is not required
for the default workflow. Devbox is unnecessary for this stack's initial setup.

[Expo supports pnpm monorepos and automatic Metro workspace configuration](https://docs.expo.dev/guides/monorepos/).
Keep Expo's compatible React/native dependencies aligned; share framework-neutral domain
code rather than forcing web UI primitives into React Native.

## Script contract

```text
pnpm setup          validate versions, install, prepare non-secret local configuration
pnpm db:start       start local Supabase through the pinned CLI
pnpm db:reset       explicitly destructive local-only reset and seed
pnpm dev            run web, API, worker and Metro through Turbo
pnpm dev:web        run web, API and worker without Metro
pnpm ios            build/run the Expo development client on a simulator
pnpm check          lint, strict types, unit/integration tests
pnpm build          build web/API/worker and shared packages
pnpm mobile:check   Expo Doctor and iOS JS export/bundle validation
```

Use the [Supabase CLI local stack](https://supabase.com/docs/guides/local-development) for
development, including migrations, Auth, Storage, and a local mail inbox for confirmation
and password reset. Hosted development Supabase is an alternative using the same schema.
Do not copy production data into seeds. A reset script must refuse hosted/production URLs.

## Network and auth URLs

Reserve explicit per-project ports and document web, API, Metro, Studio and mail inbox URLs.
An iOS simulator can reach Mac-hosted services via loopback. A physical phone needs reachable
LAN URLs for the API and Supabase plus firewall access; `localhost` means the phone itself.
Bind local infrastructure to trusted interfaces and avoid exposing its default credentials.

Use Expo development-client deep links for confirmation/recovery callbacks and separate
web callback URLs. Allowlist each. Public Expo variables contain only publishable values.
Service role keys, database credentials, provider secrets, and encryption keys stay server-side.

Meta OAuth, webhooks, and media fetches require appropriate public endpoints. A controlled
HTTPS tunnel can expose selected integration routes during testing. Do not expose Supabase
Studio, Postgres, or the whole local stack. Test media access from outside the Mac.

## Compose deployment

Default deployment: web + API + worker + Caddy, attached to hosted Supabase. Separate worker
from request handling so restarting the web app cannot lose scheduled work. Add health checks,
restart policies, graceful worker shutdown, non-root images, persistent state where required,
and an explicit migration task. Publish only the reverse proxy; keep internal services private.

Optional self-hosted mode: a pinned release of the [official Supabase Compose stack](https://supabase.com/docs/guides/self-hosting/docker),
connected through documented internal/public endpoints. Include Auth, Storage, gateway, and
database services, not just a Postgres container. Generate deployment secrets outside git.
Configure SMTP, HTTPS, redirect URLs, backups, object-storage persistence, and restore tests.
Keep the CLI development stack distinct from production self-hosting.

Compose deploys server services, not an iOS binary. Local iOS development builds use Xcode;
TestFlight/App Store distribution requires Apple signing and an explicit release step. EAS
can build/distribute from the app directory if the owner chooses it; it is not mandatory.

## Current machine

Observed on 2026-11-03: Node 24.11.1, pnpm 10.28.0, Docker CLI 29.4.0, Xcode 26.4,
an iOS 26.4 simulator runtime, and no booted simulator. Docker could not connect to
`/Users/xuser/.orbstack/run/docker.sock`. Start OrbStack before container-based verification.
No tool installation or daemon startup was performed during discovery.
