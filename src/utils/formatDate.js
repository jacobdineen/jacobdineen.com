// UTC-safe date helpers for publication frontmatter (YYYY-MM-DD or YYYY-M-DD).
// Avoids Safari `Invalid Date` on unpadded months and timezone off-by-one shifts.

const parseDateParts = date => {
  if (!date) return null
  const match = String(date)
    .trim()
    .match(/^(\d{4})-(\d{1,2})(?:-(\d{1,2}))?/)
  if (!match) return null
  const yy = Number(match[1])
  const mm = Number(match[2])
  const dd = Number(match[3] || 1)
  return { yy, mm, dd }
}

const parsePubDate = date => {
  const parts = parseDateParts(date)
  if (!parts) return null
  return new Date(Date.UTC(parts.yy, parts.mm - 1, parts.dd))
}

const getPubYear = date => {
  const parts = parseDateParts(date)
  return parts ? parts.yy : null
}

const formatPubMonthYear = date => {
  const d = parsePubDate(date)
  if (!d) return ""
  return d.toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  })
}

const formatCitationDate = date => {
  const parts = parseDateParts(date)
  if (!parts) return ""
  const pad = n => String(n).padStart(2, "0")
  return `${parts.yy}/${pad(parts.mm)}/${pad(parts.dd)}`
}

module.exports = {
  parsePubDate,
  getPubYear,
  formatPubMonthYear,
  formatCitationDate,
}
