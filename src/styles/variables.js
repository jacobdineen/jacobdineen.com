import { css } from "styled-components"

const variables = css`
  :root {
    --dark-navy: #0f1115;
    --navy: #0f1115;
    --light-navy: #161920;
    --lightest-navy: #272b36;
    --navy-shadow: rgba(15, 17, 21, 0.18);

    --dark-slate: #4b5563;
    --slate: #6b7280;
    --light-slate: #e5e7eb;
    --lightest-slate: #f3f4f6;
    --white: #ffffff;

    --accent: #1d4ed8;
    --accent-hover: #1e40af;
    --green: #1d4ed8;
    --green-tint: rgba(29, 78, 216, 0.07);

    --font-sans: "Inter", "Inter Fallback", -apple-system, BlinkMacSystemFont,
      "Helvetica Neue", "Helvetica", "Arial", sans-serif;
    --font-serif: var(--font-sans);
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
    --nav-height: 56px;
    --nav-scroll-height: 56px;

    --tab-height: 42px;
    --tab-width: 120px;

    --easing: cubic-bezier(0.22, 1, 0.36, 1);
    --transition: color 0.16s ease, background-color 0.16s ease,
      border-color 0.16s ease, opacity 0.16s ease, transform 0.16s ease;
  }

  body.dark-mode {
    --accent: #60a5fa;
    --accent-hover: #93c5fd;
    --green: #60a5fa;
    --green-tint: rgba(96, 165, 250, 0.12);
  }
`

export default variables
