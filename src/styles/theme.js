// src/styles/theme.js
import mixins from "./mixins"

const theme = {
  bp: {
    mobileS: `max-width: 330px`,
    mobileM: `max-width: 400px`,
    mobileL: `max-width: 480px`,
    tabletS: `max-width: 600px`,
    tabletL: `max-width: 768px`,
    desktopXS: `max-width: 900px`,
    desktopS: `max-width: 1080px`,
    desktopM: `max-width: 1200px`,
    desktopL: `max-width: 1400px`,
  },
  mixins,
  colors: {
    /* Editorial Paper & Ink — warm archival paper, deep charcoal ink, muted terracotta */
    light: {
      background: "#faf8f4",
      backgroundSecondary: "#f2efe8",
      surface: "#ffffff",
      card: "#ffffff",
      cardHover: "#fdfcf9",
      text: "#1a1917",
      textSecondary: "#5a564f",
      textMuted: "#757068",
      footerBackground: "#f2efe8",
      footerText: "#5a564f",
      border: "#dcd5c9",
      borderSubtle: "#eae4d8",
      borderStrong: "#bdb4a5",
      accent: "#9e4229",
      accentHover: "#7d321d",
      accentSoft: "rgba(158, 66, 41, 0.08)",
      accentBorder: "rgba(158, 66, 41, 0.3)",
    },
    /* Evening Study — warm obsidian charcoal, ivory ink, sunlit terracotta */
    dark: {
      background: "#141311",
      backgroundSecondary: "#1a1816",
      surface: "#1d1b18",
      card: "#1c1a17",
      cardHover: "#23201c",
      text: "#f2ede4",
      textSecondary: "#aba499",
      textMuted: "#8c857b",
      footerBackground: "#1a1816",
      footerText: "#aba499",
      border: "#2e2a25",
      borderSubtle: "#24211d",
      borderStrong: "#474139",
      accent: "#e07a5f",
      accentHover: "#ec967f",
      accentSoft: "rgba(224, 122, 95, 0.13)",
      accentBorder: "rgba(224, 122, 95, 0.38)",
    },
  },
}

export default theme
