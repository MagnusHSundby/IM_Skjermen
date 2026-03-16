/**
 * Formats a departure time relative to now:
 * - Past / 0 min  → "Nå"
 * - 1–15 min      → "X min"
 * - > 15 min      → wall-clock "HH:MM"
 */
/** Always returns wall-clock HH:MM regardless of how soon the departure is. */
export function formatClockTime(date: Date): string {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

export function formatDepartureTime(expectedArrival: Date): string {
  const now = new Date()
  const timeDiff = Math.floor((expectedArrival.getTime() - now.getTime()) / 1000 / 60)

  if (timeDiff <= 0) return 'Nå'
  if (timeDiff <= 15) return `${timeDiff} min`

  return expectedArrival.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}
