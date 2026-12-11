import { describe, expect, it } from 'vitest'
import { reorderSchedule, SchedulingError, type PlannedPost } from './scheduling.js'

const post = (id: string, scheduledAt: string | null, accountId = 'account'): PlannedPost => ({
  id, accountId, scheduledAt, status: scheduledAt ? 'scheduled' : 'draft'
})
const at = (hour: number) => `2027-01-01T${String(hour).padStart(2, '0')}:00:00.000Z`
const command = (orderedIds: string[]) => ({
  accountId: 'account', currentRevision: 2, expectedRevision: 2, orderedIds
})

describe('reorderSchedule', () => {
  it('reassigns existing slots in reverse grid order without mutating input', () => {
    const posts = [post('a', at(12)), post('b', at(11)), post('c', at(10))]
    expect(reorderSchedule(posts, command(['c', 'a', 'b']))).toEqual([
      { id: 'c', position: 0, scheduledAt: at(12) },
      { id: 'a', position: 1, scheduledAt: at(11) },
      { id: 'b', position: 2, scheduledAt: at(10) }
    ])
    expect(posts[0]?.scheduledAt).toBe(at(12))
  })
  it('keeps drafts undated between scheduled posts', () => {
    expect(reorderSchedule([post('a', at(10)), post('d', null), post('b', at(11))],
      command(['a', 'd', 'b']))).toEqual([
      { id: 'a', position: 0, scheduledAt: at(11) },
      { id: 'd', position: 1, scheduledAt: null },
      { id: 'b', position: 2, scheduledAt: at(10) }
    ])
  })
  it('cascades collisions through the entire schedule', () => {
    const result = reorderSchedule([post('a', at(10)), post('b', at(10)), post('c', at(10))], command(['a', 'b', 'c']))
    expect(result.map((p) => p.scheduledAt)).toEqual([
      '2027-01-01T10:02:00.000Z', '2027-01-01T10:01:00.000Z', at(10)
    ])
  })
  it('compares instants rather than wall times across a DST fold', () => {
    const result = reorderSchedule([
      post('a', '2027-11-07T01:30:00-04:00'), post('b', '2027-11-07T01:30:00-05:00')
    ], command(['a', 'b']))
    expect(result.map((p) => p.scheduledAt)).toEqual(['2027-11-07T06:30:00.000Z', '2027-11-07T05:30:00.000Z'])
  })
  it.each([['a', 'a'], ['a'], ['a', 'foreign']])('rejects incomplete or invalid permutations: %j', (...ids) => {
    expect(() => reorderSchedule([post('a', null), post('b', null)], command(ids))).toThrow(SchedulingError)
  })
  it('rejects stale revisions and cross-account data', () => {
    expect(() => reorderSchedule([], { ...command([]), expectedRevision: 1 })).toThrow(/reload/)
    expect(() => reorderSchedule([post('a', null, 'other')], command(['a']))).toThrow(/one account/)
  })
  it.each(['published', 'publishing'] as const)('rejects a %s post', (status) => {
    expect(() => reorderSchedule([{ ...post('a', null), status }], command(['a']))).toThrow(/cannot be reordered/)
  })
  it('rejects offset-free times and inconsistent status', () => {
    expect(() => reorderSchedule([post('a', '2027-01-01T10:00')], command(['a']))).toThrow(/offset/)
    expect(() => reorderSchedule([{ ...post('a', at(10)), status: 'draft' }], command(['a']))).toThrow(/Only scheduled/)
  })
  it('allows an empty grid', () => {
    expect(reorderSchedule([], command([]))).toEqual([])
  })
})
