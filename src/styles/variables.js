import { css } from "styled-components"

const variables = css`
  :root {
    --dark-navy: #141311;
    --navy: #141311;
    --light-navy: #1c1a17;
    --lightest-navy: #2e2a25;
    --navy-shadow: rgba(20, 19, 17, 0.25);

    --dark-slate: #5a564f;
    --slate: #aba499;
    --light-slate: #dcd5c9;
    --lightest-slate: #f2ede4;
    --white: #ffffff;

    --accent: #9e4229;
    --accent-hover: #7d321d;
    --green: #9e4229;
    --green-tint: rgba(158, 66, 41, 0.08);

    --font-sans: "Inter", "Inter Fallback", -apple-system, BlinkMacSystemFont,
      "Helvetica Neue", "Helvetica", "Arial", sans-serif;
    --font-serif: "Fraunces", "Fraunces Fallback", "Iowan Old Style",
      "Apple Garamond", "Baskerville", "Times New Roman", serif;
    --font-mono: "JetBrains Mono", "SF Mono", "Fira Code", "Consolas", monospace;

    --fz-xxs: 11px;
    --fz-xs: 12px;
    --fz-sm: 13px;
    --fz-md: 15px;
    --fz-lg: 17px;
    --fz-xl: 19px;
    --fz-xxl: 21px;
    --fz-heading: 28px;

    --border-radius: 6px;
    --border-radius-sm: 4px;
    --nav-height: 100px;
    --nav-scroll-height: 70px;

    --tab-height: 42px;
    --tab-width: 120px;

    --easing: cubic-bezier(0.22, 1, 0.36, 1);
    --transition: color 0.16s ease, background-color 0.16s ease,
      border-color 0.16s ease, opacity 0.16s ease, transform 0.16s ease;
  }

  body.dark-mode {
    --accent: #e07a5f;
    --accent-hover: #ec967f;
    --green: #e07a5f;
    --green-tint: rgba(224, 122, 95, 0.13);
  }
`

export default variables
