import { css } from "styled-components"

// Restrained academic monochrome/blue venue badges.
// Apply to the venue label element itself: `.venue { ${venueTierStyles} }`.
const venueTierStyles = css`
  &.tier-top {
    color: ${({ theme }) => (theme.mode === "light" ? "#1d4ed8" : "#60a5fa")};
    border-color: ${({ theme }) =>
      theme.mode === "light"
        ? "rgba(29, 78, 216, 0.25)"
        : "rgba(96, 165, 250, 0.3)"};
    background: ${({ theme }) =>
      theme.mode === "light"
        ? "rgba(29, 78, 216, 0.07)"
        : "rgba(96, 165, 250, 0.12)"};
  }

  &.tier-conf,
  &.tier-ws {
    color: ${({ theme }) => (theme.mode === "light" ? "#374151" : "#d1d5db")};
    border-color: ${({ theme }) =>
      theme.mode === "light" ? "#e5e7eb" : "#2f3542"};
    background: ${({ theme }) =>
      theme.mode === "light" ? "#f3f4f6" : "#1f2430"};
  }

  &.tier-pre {
    color: ${({ theme }) => theme.colors[theme.mode].textMuted};
    border-style: solid;
    border-color: ${({ theme }) => theme.colors[theme.mode].border};
    background: transparent;
  }
`

export default venueTierStyles
