import { describe, expect, it } from 'vitest'
import { formatRelative, formatToday } from './format'

describe('formatToday', () => {
  it('écrit la date en français avec une majuscule', () => {
    expect(formatToday(new Date(2026, 11, 27))).toBe('Dimanche 27 décembre')
  })
})

describe('formatRelative', () => {
  const now = new Date('2026-12-27T12:00:00Z')
  const ago = (ms: number) => new Date(now.getTime() - ms).toISOString()

  it.each([
    [10_000, "à l'instant"],
    [12 * 60_000, '12 min'],
    [3 * 3_600_000, '3 h'],
    [50 * 3_600_000, '2 j'],
  ])('%i ms → %s', (ms, expected) => {
    expect(formatRelative(ago(ms), now)).toBe(expected)
  })
})
