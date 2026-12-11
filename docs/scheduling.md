# Scheduling contract

Status: proposed behavior derived from the owner's requirements, not verified Preview behavior.

## Invariants

- Orders and schedules are scoped to one planning account and stream. Feed includes Reels
  marked show-in-feed. Story and TikTok streams do not consume Feed slots.
- Grid position zero is the newest future post at the top left. Publication order is the
  reverse of scheduled grid order: the bottom scheduled future tile publishes first.
- A post with no datetime is a draft. Reordering never silently gives it a datetime or job.
- Reminder versus auto-publish is explicit and separate from having a datetime.
- Posted content and a job already claimed for publication are immutable to grid moves.
- Persist UTC instants and the scheduling IANA timezone. Reject nonexistent DST local
  times; require an offset choice for ambiguous times. Changing display timezone preserves
  instants unless the user explicitly requests to reinterpret wall-clock times.

## Reorder behavior

Input: account ID, full permutation of movable post IDs, expected account revision,
and idempotency key. Reject duplicates, missing/foreign IDs, stale revisions, or locked IDs.

1. Lock the account and relevant posts in a transaction.
2. Find the scheduled subset and its existing time slots. Normalize duplicate/too-close
   slots in chronological order using the account's minimum interval.
3. Apply the requested grid order. Assign the earliest slot to its last scheduled tile,
   the next slot to the preceding scheduled tile, and so on. Drafts remain undated.
4. Update positions, dates, post revisions, account revision, pending jobs, and outbox
   events atomically. Return the complete changed-post list and new revision.

Proposed default minimum interval: one minute. This is an app rule, not a claimed Meta
limit. Provider rate limits are enforced separately at dispatch. If a move would touch a
claimed job, reject and refresh; do not silently skip it and save a contradictory grid.

Example, scheduled subset in grid order:

```text
Before: A 12:00, B 11:00, C 10:00
Drag C to top
After:  C 12:00, A 11:00, B 10:00
Publish: B, then A, then C
```

An undated D remains undated wherever it is moved. The preview shows intended final
order; an undated tile cannot promise a future publication sequence until scheduled.

## Explicit datetime changes

Proposed policy: assigning a datetime moves that post to its corresponding chronological
position among scheduled tiles. Preserve relative order of other scheduled posts and
leave unrelated draft order intact. Compute final grid and schedule together server-side.

If the requested instant conflicts, keep the edited post's requested time and cascade the
conflicting scheduled posts later by the minimum interval until all slots are valid. Show
all affected times in the save result. Reject when cascading touches claimed work.

Clearing a datetime cancels its pending job, returns it to draft, and retains its current
grid position. Times in the past are rejected by normal scheduling. Use a separate explicit
publish-now command. Missed schedules become visible overdue work; never publish a backlog
silently after an outage. For an overdue reminder, notify with a deduplication key.

## Concurrency and publication

Workers claim due jobs with row locks/`SKIP LOCKED`, a lease, and account/post revision
checks. The worker and reorder path use the same account lock. A claimed job makes its
post immutable until completion, explicit cancellation before provider action, or recovery.
Stale queued revisions terminate without publishing.

Persist provider container IDs and the publication attempt before external calls. A timeout
after submission is an unknown outcome requiring reconciliation. No general exactly-once
guarantee exists across a database and an external API; prevent routine duplicates through
unique active jobs, attempt keys, provider status checks, and explicit uncertain states.

Separate container processing, publishing, first comment, and metrics follow-up so a failed
comment cannot cause the main post to publish again. Revalidate media/account capabilities
at dispatch. Token expiry or revocation pauses affected jobs and asks for reconnection.

## Required checks

Reorder permutations; inverse grid chronology; scheduled/draft mixes; duplicate slots;
cascade across many posts; clearing/assigning dates; DST gap/fold; account timezone changes;
published/claimed locks; stale concurrent edits; idempotent requests; unauthorized account
IDs; transaction rollback; worker/reorder races; uncertain provider responses; overdue work.
