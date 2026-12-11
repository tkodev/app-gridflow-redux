# Brief

Status: proposed, pending owner review. Research date: 2026-11-03.

Build a web and iOS content planner with Preview's functional breadth, without billing,
subscriptions, paid tiers, or feature entitlements. Working name: Gridflow.

The owner's explicit requirements are multiple Instagram accounts per user; sign up,
sign in, password recovery, sign out; drag-and-drop planning linked to scheduling;
automatic conflict resolution across scheduled posts; and optional post dates.

Use Turborepo, the owner's usual Next.js stack, Expo for iOS, a structured NestJS backend,
Supabase, and Docker Compose with an optional local Supabase environment.

Full parity is the destination. Milestones sequence delivery; they do not remove features.
Features dependent on external APIs or licensed content remain tracked until proven or
an explicit alternative is approved. Recreate workflows with original implementation
and assets. Do not copy Preview's proprietary presets, caption corpus, music, or branding.

Primary inventory: [Preview research](../research/preview.md).
Proposed behavior: [Solution](03-solution.md).
Implementation sequence: [Plan](06-plan.md).

## Existing project

`/Users/xuser/repos/tkodev/gridflow-app-v1` is a separate, clean checkout with a Next.js
planner and Supabase integration. Its PRD limits the MVP to mock planning and reserves
Instagram scheduling for later. It has no documented milestone graph. This proposal
does not change that repository. Whether to migrate reusable code or evolve it in place
is pending owner choice. This directory currently contains discovery documents only.
