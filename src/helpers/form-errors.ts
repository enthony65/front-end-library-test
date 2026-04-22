export function isAntdFormValidateError(e: unknown): boolean {
  if (typeof e !== 'object' || e === null) {
    return false
  }
  const rec = e as Record<string, unknown>
  return Array.isArray(rec.errorFields)
}

export function getErrorMessage(e: unknown, fallback: string): string {
  if (e instanceof Error) {
    return e.message
  }
  if (typeof e === 'object' && e !== null && 'message' in e && typeof (e as { message: unknown }).message === 'string') {
    return (e as { message: string }).message
  }
  return fallback
}
