# Design evidence

Status: unverified. No Figma source or authenticated application capture is available.
This file is not a pixel contract and contains no invented Preview token values.

Required evidence before claiming faithful UI parity:

1. Capture web authentication, account switcher, empty/populated grid, upload, post editor,
   scheduling, calendar, analytics, team settings, and error/loading states.
2. Capture iOS onboarding, camera/library permission prompts, grid gestures, post editing,
   scheduling, share sheet, reminders, account switching, and recovery deep links.
3. Record real responsive layout, type, spacing, control states, focus, and navigation.
4. Distinguish common workflows from platform-specific behavior and obsolete tutorial UI.

Use original branding and licensed assets. Build web primitives with shadcn/Radix,
Tailwind v4 semantic tokens, CVA, `cn()`, and atomic component folders under `src/`.
Use native Expo screens and controls with shared semantic token values where appropriate.

Keyboard access, clear focus, screen-reader labels, non-drag reorder controls, adequate
contrast, reduced motion, upload progress, error recovery, and empty states are required.
Screenshots alone do not establish exact values where structured design data exists.
