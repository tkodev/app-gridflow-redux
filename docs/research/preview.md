# Preview feature inventory

Research date: 2026-11-03. This is public-documentation discovery, not verified full parity.

## Evidence levels

- Required: explicitly requested by the owner.
- Advertised: Preview's own current public page or App Store listing names the feature.
- Documented: an official tutorial describes the workflow, potentially from an older release.
- Proposed: Gridflow design decision needing review.
- Observed: directly inspected in the current app. Only the web login redirect was observed.

Web and iOS applicability below is a proposed delivery target. Public marketing does not
prove identical behavior on both clients. Recheck dates, screenshots, and actual app states.

## Required scope

Multiple Instagram accounts, full email/password lifecycle, optional schedule, drag/drop,
and conflict-aware rescheduling are owner requirements. No billing, subscriptions, trials,
paid feature gates, checkout, receipt validation, or payment-provider integration.

## Planning and organization

Official [mobile tutorial](https://thepreviewapp.com/how-to-use-preview-app-instagram/)
documents feed/Reels/Stories/TikTok views; library uploads; carousel creation; drag/drop,
swap, shuffle, multi-select deletion; placeholder posts; captions and Unicode formatting;
caption ideas; reusable hashtag groups; optional scheduling and timezones; replacing media;
video covers; show-in-feed for Reels; calendar; comments; analytics; account settings;
multiple accounts; team access; and a content ideas calendar.

The [desktop tutorial](https://thepreviewapp.com/instagram-feed-planner-desktop/)
documents browser-based planning and editing workflows. Capture actual signed-in layout
and shortcuts before specifying desktop behavior. The
[rectangle-grid guide](https://thepreviewapp.com/how-to-switch-to-the-new-instagram-rectangle-grid-style/)
documents a square/rectangle preference and switching planner views.

Gridflow target: planning, drafts, account switching, editing, and persistence on both
clients. Native picking/gestures/sharing remain platform-specific. Do not infer the owner's
automatic rescheduling rule from Preview's drag/drop marketing. It is a separate requirement.

## Publishing and engagement

The [official FAQ](https://thepreviewapp.com/faqs/) advertises automatic publication for
photos, video, carousels, Reels, and Stories; people tags; first-comment publishing; and
manual share with copied captions. Automatic publishing and reminder scheduling are
different modes. Supported media and account rules must be checked against the selected API.

The [pricing feature matrix](https://thepreviewapp.com/pricing/) additionally lists
Facebook/TikTok auto-post, location and product tags, comment replies, team permissions,
multiple devices, planned-post backup, and creation assets. Remove pricing mechanics,
not those capabilities, from Gridflow's parity inventory.

Target: both clients issue publishing commands through the server. Account login, scopes,
destination-specific validation, review approval, and provider limits gate live execution.
Reply/hide comments and product tagging need explicit capability spikes.

## Creation tools

The [App Store listing](https://apps.apple.com/us/app/preview-planner-for-instagram/id1126609754)
advertises photo filters, exposure/contrast/saturation, whitening and blemish removal,
meme creation, reposting, image splitting, covers, and account/team management.

The [current homepage](https://thepreviewapp.com/) also advertises templates, frames,
graphics, background removal, resizing, Magic Paste, video editing/trimming, clip arrangement,
music, voiceover, sound effects, transitions, and speech-to-text. These advanced tools are
part of the full inventory; their exact UI, output quality, and platform availability remain
unverified. Magic Paste's import behavior needs direct inspection and a safe URL-import design.

The [feature catalogue](https://thepreviewapp.com/features-preview-app-instagram/)
lists stock photo/video discovery and additional editing/analytics tools. Its references to
IGTV and swipe-up links indicate some material is historical. Preserve the useful underlying
workflow rather than implementing obsolete platform objects as current features.

Target: original presets and caption/template content; licensed stock/audio providers;
reversible edit recipes; real rendered exports. An editor preview effect alone does not
count as working export or publishing support. Build server render jobs with progress,
cancel/retry, and validation. Do not copy Preview's assets or proprietary content collections.

## Insights and assistance

Preview advertises account/post analytics, audience insight, posting-time recommendations,
hashtag analysis, competitor comparisons, caption/SEO discovery, and a Top 9 collage across
the sources above. These need provider-by-provider metric mapping and original content.
Unavailable metrics must show unavailable. A Top 9 based on real authorized engagement is
different from a manually chosen nine-image collage; label the alternative accurately.

## Integration feasibility

Meta's [official Instagram Postman collection](https://www.postman.com/meta/instagram/documentation/6yqw8pt/instagram-api)
describes professional-account APIs. Its Facebook Login route requires a linked Facebook
Page; the documented publishing support includes professional accounts, with Stories
restricted to business accounts. The Instagram Login section lists different scopes and
notes limitations around tagging. Do not generalize the rules of one login route to another.

The collection's Reels examples use create-container, poll status, then publish, and require
media fetchable by Meta. This informs the worker design; it is not proof every desired
feature will work for every account or login route. API permissions, app review requirements,
metric availability, media specifications, and token lifetimes need current real-account tests.

Planning without provider login remains available. Personal accounts get local planning,
export/manual share, and reminders unless an officially supported connection is verified.
Facebook and TikTok require their own authorization, review, and integration research.

## Remaining inspection checklist

1. Auth: signup, confirmation, reset, expiry, logout, and error states on both platforms.
2. Accounts: add, connect, switch, reconnect, disconnect, permissions and data ownership.
3. Planner: posted/draft separation, grid gestures, multi-select, sort semantics and undo.
4. Upload: supported formats, source options, carousel limits, progress and recoverable errors.
5. Editor: all controls, presets, export fidelity, covers, recipes and video project behavior.
6. Scheduler: timezone, optional dates, collisions, reorder behavior, missed jobs and retries.
7. Publish: manual handoff, actual auto-post, each media type, tags and first comments.
8. Other surfaces: captions/hashtags, analytics, moderation, teams, backups and cross-posting.
9. Native: permission denial, deep links, notifications, share extension/sheet and offline recovery.

Do not label the project a complete replica until this checklist and feature acceptance
tests are closed. The installed iOS application and authenticated web app remain uninspected.
