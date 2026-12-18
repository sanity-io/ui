export const FORM_ELEMENT_DENSITY = ['regular', 'loose'] as const
export type FormElementDensity = (typeof FORM_ELEMENT_DENSITY)[number]

export const FORM_ELEMENT_TEXT = [1, 2] as const
export type FormElementText = (typeof FORM_ELEMENT_TEXT)[number]
