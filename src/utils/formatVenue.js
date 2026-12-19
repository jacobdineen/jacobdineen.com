// Normalize long workshop venue names into concise academic badge labels
// while keeping raw frontmatter `venue` intact for SEO/JSON-LD/BibTeX.
const SHORT_VENUE_MAP = {
  "cvpr workshop on visual concepts (viscon), 2026": "VisCon @ CVPR 2026",
}

const formatVenueDisplay = venue => {
  if (!venue) return { label: "", award: null }
  let raw = String(venue).trim()
  let award = null

  const awardMatch = raw.match(/\s*\((Oral|Spotlight|Best Paper[^)]*)\)\s*$/i)
  if (awardMatch) {
    award = awardMatch[1]
    raw = raw.slice(0, awardMatch.index).trim()
  }

  const mapped = SHORT_VENUE_MAP[raw.toLowerCase()]
  return { label: mapped || raw, award }
}

export default formatVenueDisplay
