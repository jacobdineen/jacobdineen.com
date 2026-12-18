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
    /* Clean Academic Minimalist — crisp white canvas, deep ink, classic academic blue */
    light: {
      background: "#ffffff",
      backgroundSecondary: "#f8f9fa",
      surface: "#ffffff",
      card: "#ffffff",
      cardHover: "#f8f9fa",
      text: "#111827",
      textSecondary: "#4b5563",
      textMuted: "#6b7280",
      footerBackground: "#ffffff",
      footerText: "#6b7280",
      border: "#e5e7eb",
      borderSubtle: "#f1f3f5",
      borderStrong: "#d1d5db",
      accent: "#1d4ed8",
      accentHover: "#1e40af",
      accentSoft: "rgba(29, 78, 216, 0.07)",
      accentBorder: "rgba(29, 78, 216, 0.28)",
    },
    /* Dark Mode — clean slate charcoal, crisp light ink, accessible academic blue */
    dark: {
      background: "#0f1115",
      backgroundSecondary: "#161920",
      surface: "#161920",
      card: "#161920",
      cardHover: "#1d212b",
      text: "#f3f4f6",
      textSecondary: "#9ca3af",
      textMuted: "#8b949e",
      footerBackground: "#0f1115",
      footerText: "#8b949e",
      border: "#272b36",
      borderSubtle: "#1d212b",
      borderStrong: "#374151",
      accent: "#60a5fa",
      accentHover: "#93c5fd",
      accentSoft: "rgba(96, 165, 250, 0.12)",
      accentBorder: "rgba(96, 165, 250, 0.34)",
    },
  },
}

export default theme
