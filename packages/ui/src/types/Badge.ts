export const BADGE_DENSITY = ['compact', 'regular'] as const
export type BadgeDensity = (typeof BADGE_DENSITY)[number]
