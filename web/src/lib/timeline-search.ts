import { z } from 'zod'

/** Zoom levels. Day and Hour unlock only inside editor-flagged deep-dive windows (ADR 005). */
export const LEVELS = ['era', 'decade', 'year', 'month', 'day', 'hour'] as const
export type Level = (typeof LEVELS)[number]

export const LAYERS = ['people', 'places', 'themes'] as const
export type Layer = (typeof LAYERS)[number]

const DEFAULT_LAYERS: Layer[] = ['people', 'places']

/**
 * The URL is the source of truth for timeline view state (ADR 001).
 * `lo`/`hi` are fractional years (e.g. 1829.25). `layers` is a comma list, e.g. "people,places".
 * Invalid values fall back to defaults rather than throwing, so a hand-edited URL never crashes the app.
 */
export const timelineSearchSchema = z.object({
  level: z.enum(LEVELS).catch('decade'),
  lo: z.number().finite().optional().catch(undefined),
  hi: z.number().finite().optional().catch(undefined),
  sel: z.string().min(1).optional().catch(undefined),
  layers: z.string().optional().catch(undefined),
})

export type TimelineSearch = z.infer<typeof timelineSearchSchema>

export function parseLayers(raw: string | undefined): Layer[] {
  if (raw === undefined) return DEFAULT_LAYERS
  if (raw === '') return []
  const wanted = new Set(raw.split(','))
  return LAYERS.filter((l) => wanted.has(l))
}

export function serializeLayers(layers: readonly Layer[]): string {
  return LAYERS.filter((l) => layers.includes(l)).join(',')
}
