import { css } from "styled-components"

// Site fonts (Inter, JetBrains Mono) are self-hosted from static/fonts with
// font-display: swap; see gatsby-ssr.js. Until they arrive the page renders in
// a local fallback scaled to Inter's metrics so lines don't rewrap on swap.
const Fonts = css`
  @font-face {
    font-family: "Inter Fallback";
    src: local("Arial"), local("ArialMT"), local("Liberation Sans"),
      local("Helvetica");
    size-adjust: 106.6%;
    ascent-override: 90.5%;
    descent-override: 22.5%;
    line-gap-override: 0%;
  }
`

export default Fonts
