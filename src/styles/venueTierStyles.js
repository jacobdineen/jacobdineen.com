import { css } from "styled-components"

// Paul Tol muted editorial palette for venue badges (replaces synthetic tints).
// Apply to the venue label element itself: `.venue { ${venueTierStyles} }`.
const venueTierStyles = css`
  &.tier-top {
    color: ${({ theme }) => (theme.mode === "light" ? "#2b5580" : "#80b3e0")};
    border-color: ${({ theme }) =>
      theme.mode === "light"
        ? "rgba(43, 85, 128, 0.28)"
        : "rgba(128, 179, 224, 0.3)"};
    background: ${({ theme }) =>
      theme.mode === "light"
        ? "rgba(68, 119, 170, 0.07)"
        : "rgba(128, 179, 224, 0.09)"};
  }

  &.tier-conf {
    color: ${({ theme }) => (theme.mode === "light" ? "#2a6258" : "#76c0b3")};
    border-color: ${({ theme }) =>
      theme.mode === "light"
        ? "rgba(42, 98, 88, 0.28)"
        : "rgba(118, 192, 179, 0.3)"};
    background: ${({ theme }) =>
      theme.mode === "light"
        ? "rgba(68, 170, 153, 0.07)"
        : "rgba(118, 192, 179, 0.09)"};
  }

  &.tier-ws {
    color: ${({ theme }) => (theme.mode === "light" ? "#7d5818" : "#dbb26b")};
    border-color: ${({ theme }) =>
      theme.mode === "light"
        ? "rgba(125, 88, 24, 0.28)"
        : "rgba(219, 178, 107, 0.3)"};
    background: ${({ theme }) =>
      theme.mode === "light"
        ? "rgba(153, 153, 51, 0.08)"
        : "rgba(219, 178, 107, 0.09)"};
  }

  &.tier-pre {
    color: ${({ theme }) => theme.colors[theme.mode].textSecondary};
    border-style: dashed;
    border-color: ${({ theme }) => theme.colors[theme.mode].borderStrong};
    background: transparent;
  }
`

export default venueTierStyles
