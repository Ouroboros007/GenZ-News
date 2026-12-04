export function formatPublishedDate(pubDate, pubDateTZ) {
  if (!pubDate) return 'Date unavailable'

  // Convert "YYYY-MM-DD HH:MM:SS" to ISO format so all browsers parse it reliably
  const isoString = pubDate.includes('T')
    ? pubDate
    : pubDate.replace(' ', 'T') + (!pubDateTZ || pubDateTZ === 'UTC' ? 'Z' : '')

  const date = new Date(isoString)
  if (Number.isNaN(date.getTime())) return pubDate

  return date.toLocaleString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true
  })
}