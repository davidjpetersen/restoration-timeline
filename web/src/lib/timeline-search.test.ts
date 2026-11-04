import { describe, expect, test } from 'vitest'
import { parseLayers, serializeLayers, timelineSearchSchema } from './timeline-search'

describe('timelineSearchSchema', () => {
  test('defaults to the decade level with no window', () => {
    expect(timelineSearchSchema.parse({})).toEqual({ level: 'decade' })
  })

  test('accepts a full valid state', () => {
    const state = { level: 'year', lo: 1829, hi: 1830.5, sel: 'evt_first-vision', layers: 'people' }
    expect(timelineSearchSchema.parse(state)).toEqual(state)
  })

  test('falls back instead of throwing on bad input', () => {
    const parsed = timelineSearchSchema.parse({ level: 'century', lo: 'abc', sel: '' })
    expect(parsed.level).toBe('decade')
    expect(parsed.lo).toBeUndefined()
    expect(parsed.sel).toBeUndefined()
  })
})

describe('layers', () => {
  test('missing means the defaults, empty means none', () => {
    expect(parseLayers(undefined)).toEqual(['people', 'places'])
    expect(parseLayers('')).toEqual([])
  })

  test('round-trips and drops unknown names', () => {
    expect(parseLayers('themes,people,bogus')).toEqual(['people', 'themes'])
    expect(parseLayers(serializeLayers(['places', 'people']))).toEqual(['people', 'places'])
  })
})
