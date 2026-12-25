export const DEFAULT_TIMEOUT = 30
export const MAX_TIMEOUT = 300
export function validTimeout(seconds) {
  return Number.isInteger(seconds) && seconds >= 1 && seconds <= MAX_TIMEOUT
}
export function timeoutSeconds(value) {
  const seconds = typeof value === 'string' ? Number(value) : value
  return validTimeout(seconds) ? seconds : DEFAULT_TIMEOUT
}
