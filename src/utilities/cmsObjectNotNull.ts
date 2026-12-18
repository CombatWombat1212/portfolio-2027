export const cmsObjectNotNull = <T extends object>(
  value: string | number | T | null | undefined,
): value is T => typeof value === 'object' && value !== null
