/** A future grid tile. Instants must include an explicit UTC offset. */
export type PlannedPost = Readonly<{
  id: string
  accountId: string
  scheduledAt: string | null
  status: 'draft' | 'scheduled' | 'published' | 'publishing'
}>

/** Reorders one account's complete movable grid with optimistic concurrency. */
export type ReorderCommand = Readonly<{
  accountId: string
  expectedRevision: number
  currentRevision: number
  orderedIds: readonly string[]
  minimumIntervalMs?: number
}>

/** New position and schedule, committed together by the persistence layer. */
export type ScheduleChange = Readonly<{
  id: string
  position: number
  scheduledAt: string | null
}>

/** A rejected schedule command; persistence must leave the account unchanged. */
export class SchedulingError extends Error {
  constructor(
    public readonly code: 'stale' | 'invalid' | 'locked',
    message: string
  ) {
    super(message)
    this.name = 'SchedulingError'
  }
}

function instant(value: string): number {
  const timestamp = Date.parse(value)
  if (!/^\d{4}-\d\d-\d\dT\d\d:\d\d(?::\d\d(?:\.\d{1,3})?)?(Z|[+-]\d\d:\d\d)$/.test(value) || !Number.isFinite(timestamp)) {
    throw new SchedulingError('invalid', 'Schedule must be an ISO datetime with an offset')
  }
  return timestamp
}

/** Preserves time slots while assigning them in reverse grid order; never dates a draft. */
export function reorderSchedule(
  posts: readonly PlannedPost[],
  command: ReorderCommand
): readonly ScheduleChange[] {
  const interval = command.minimumIntervalMs ?? 60_000
  if (!Number.isSafeInteger(interval) || interval < 1) {
    throw new SchedulingError('invalid', 'Minimum interval must be a positive integer')
  }
  if (!Number.isSafeInteger(command.currentRevision) || command.currentRevision < 0 ||
      command.expectedRevision !== command.currentRevision) {
    throw new SchedulingError('stale', 'The account changed; reload before reordering')
  }
  if (posts.some((post) => post.accountId !== command.accountId)) {
    throw new SchedulingError('invalid', 'Posts must belong to one account')
  }
  if (posts.some((post) => post.status === 'published' || post.status === 'publishing')) {
    throw new SchedulingError('locked', 'Published or publishing posts cannot be reordered')
  }
  if (posts.some((post) => (post.status === 'scheduled') !== (post.scheduledAt !== null))) {
    throw new SchedulingError('invalid', 'Only scheduled posts may have a datetime')
  }
  const byId = new Map(posts.map((post) => [post.id, post]))
  if (byId.size !== posts.length || new Set(command.orderedIds).size !== posts.length ||
      command.orderedIds.length !== posts.length || command.orderedIds.some((id) => !byId.has(id))) {
    throw new SchedulingError('invalid', 'Order must contain every post exactly once')
  }
  const slots = posts.flatMap((post) => post.scheduledAt === null ? [] : [instant(post.scheduledAt)])
    .sort((a, b) => a - b)
  for (let i = 1; i < slots.length; i++) {
    slots[i] = Math.max(slots[i]!, slots[i - 1]! + interval)
  }
  let slot = slots.length - 1
  return command.orderedIds.map((id, position) => {
    const post = byId.get(id)!
    const timestamp = post.scheduledAt === null ? null : slots[slot--]!
    if (timestamp !== null && !Number.isFinite(new Date(timestamp).getTime())) {
      throw new SchedulingError('invalid', 'Schedule exceeds supported datetime range')
    }
    return { id, position, scheduledAt: timestamp === null ? null : new Date(timestamp).toISOString() }
  })
}
