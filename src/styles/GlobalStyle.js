import { createGlobalStyle } from "styled-components"
import fonts from "./fonts"
import variables from "./variables"
import TransitionStyles from "./TransitionStyles"

const GlobalStyle = createGlobalStyle`
  ${fonts};
  ${variables};

  html {
    box-sizing: border-box;
    width: 100%;
    scroll-behavior: smooth;
    scroll-padding-top: 24px;
    scrollbar-width: thin;
    scrollbar-color: ${({ theme }) => theme.colors[theme.mode].borderStrong}
      ${({ theme }) => theme.colors[theme.mode].background};
  }

  *,
  *:before,
  *:after {
    box-sizing: inherit;
  }

  ::selection {
    background-color: ${({ theme }) =>
      theme.mode === "light"
        ? "rgba(158, 66, 41, 0.16)"
        : "rgba(224, 122, 95, 0.28)"};
    color: ${({ theme }) => theme.colors[theme.mode].text};
  }

  :focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors[theme.mode].accent};
    outline-offset: 2px;
  }

  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
      scroll-behavior: auto !important;
    }
    ::view-transition-group(*),
    ::view-transition-old(*),
    ::view-transition-new(*) {
      animation: none !important;
    }
  }

  /* View Transitions API: crisp crossfade & smooth shared-element morph */
  ::view-transition-old(root),
  ::view-transition-new(root) {
    animation-duration: 200ms;
  }

  ::view-transition-group(*) {
    animation-duration: 280ms;
    animation-timing-function: cubic-bezier(0.22, 1, 0.36, 1);
  }

  /* Heading anchors injected by gatsby-remark-autolink-headers */
  .anchor-link {
    margin-left: 6px;
    opacity: 0;
    color: ${({ theme }) => theme.colors[theme.mode].textMuted};
    transition: opacity 0.12s ease, color 0.12s ease;
    vertical-align: middle;
    display: inline-block;

    svg {
      vertical-align: middle;
    }

    &:after {
      display: none;
    }
  }
  h2:hover > .anchor-link,
  h3:hover > .anchor-link,
  h4:hover > .anchor-link,
  .anchor-link:focus {
    opacity: 1;
  }
  .anchor-link:hover {
    color: ${({ theme }) => theme.colors[theme.mode].accent};
  }

  ::-webkit-scrollbar-track {
    background: ${({ theme }) => theme.colors[theme.mode].background};
  }
  ::-webkit-scrollbar-thumb {
    background-color: ${({ theme }) => theme.colors[theme.mode].borderStrong};
    border: 3px solid ${({ theme }) => theme.colors[theme.mode].background};
    border-radius: 10px;
  }

  body {
    margin: 0;
    width: 100%;
    min-height: 100%;
    overflow-x: hidden;
    -moz-osx-font-smoothing: grayscale;
    -webkit-font-smoothing: antialiased;
    background-color: ${({ theme }) => theme.colors[theme.mode].background};
    color: ${({ theme }) => theme.colors[theme.mode].text};
    font-family: var(--font-sans);
    font-size: var(--fz-md);
    line-height: 1.65;
    letter-spacing: -0.008em;
    transition: background-color 0.18s ease, color 0.18s ease;

    @media (max-width: 767px) {
      overflow-y: auto;
      -webkit-overflow-scrolling: touch;
    }

    @media (min-width: 768px) {
      overflow-y: hidden;
    }

    &.hidden {
      overflow: hidden;
    }
  }

  #root {
    min-height: 100vh;
    display: grid;
    grid-template-rows: 1fr auto;
    grid-template-columns: 100%;
  }

  section {
    margin: 0 auto;
    padding: 0;
    max-width: 780px;
  }

  h1, h2, h3 {
    color: ${({ theme }) => theme.colors[theme.mode].text};
    font-family: var(--font-serif);
    font-weight: 500;
    letter-spacing: -0.02em;
    line-height: 1.2;
    font-optical-sizing: auto;
  }

  h4, h5, h6 {
    color: ${({ theme }) => theme.colors[theme.mode].text};
    font-weight: 600;
    letter-spacing: -0.015em;
    line-height: 1.3;
  }

  /* Unified editorial section heading — clean Fraunces title with full-width hairline rule */
  .numbered-heading,
  .section-heading {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 16px;
    margin: 0 0 24px;
    padding-bottom: 12px;
    width: 100%;
    border-bottom: 1px solid ${({ theme }) => theme.colors[theme.mode].border};
    font-family: var(--font-serif);
    font-size: clamp(1.35rem, 2.6vw, 1.6rem);
    font-weight: 500;
    letter-spacing: -0.02em;
    color: ${({ theme }) => theme.colors[theme.mode].text};
    font-optical-sizing: auto;
  }

  img,
  svg,
  .gatsby-image-wrapper {
    width: 100%;
    max-width: 100%;
    vertical-align: middle;
  }

  img[alt=""],
  img:not([alt]) {
    filter: blur(5px);
  }

  svg {
    width: 100%;
    height: 100%;
    fill: currentColor;
    vertical-align: middle;

    &.feather {
      fill: none;
    }
  }

  a {
    display: inline-block;
    text-decoration: none;
    text-decoration-skip-ink: auto;
    color: inherit;
    position: relative;
    transition: color 0.16s ease;

    &:hover,
    &:focus {
      color: ${({ theme }) => theme.colors[theme.mode].accent};
    }

    &.inline-link {
      ${({ theme }) => theme.mixins.inlineLink};
    }
  }

  button {
    cursor: pointer;
    border: 0;
    border-radius: 0;
  }

  input, textarea, select {
    background-color: ${({ theme }) => theme.colors[theme.mode].surface};
    border: 1px solid ${({ theme }) => theme.colors[theme.mode].border};
    border-radius: var(--border-radius-sm);
    padding: 9px 12px;
    color: ${({ theme }) => theme.colors[theme.mode].text};
    transition: border-color 0.15s ease, background-color 0.15s ease;

    &:focus {
      outline: none;
      border-color: ${({ theme }) => theme.colors[theme.mode].accent};
    }
  }

  p {
    margin: 0 0 15px 0;
    line-height: 1.65;

    &:last-child,
    &:last-of-type {
      margin: 0;
    }

    & > a {
      ${({ theme }) => theme.mixins.inlineLink};
    }

    & > code {
      background-color: ${({ theme }) =>
        theme.mode === "light"
          ? "rgba(26, 25, 23, 0.06)"
          : "rgba(242, 237, 228, 0.09)"};
      color: inherit;
      font-size: var(--fz-sm);
      border-radius: var(--border-radius-sm);
      padding: 0.15em 0.45em;
    }
  }

  blockquote {
    border-left: 2px solid ${({ theme }) => theme.colors[theme.mode].accent};
    margin: 1.5rem 0;
    padding: 0.85rem 1.4rem;
    background: ${({ theme }) => theme.colors[theme.mode].accentSoft};
    border-radius: 0 var(--border-radius-sm) var(--border-radius-sm) 0;

    p {
      font-style: normal;
      font-size: var(--fz-lg);
      color: ${({ theme }) => theme.colors[theme.mode].textSecondary};
    }
  }

  hr {
    background-color: ${({ theme }) => theme.colors[theme.mode].border};
    height: 1px;
    border: 0;
    margin: 2rem 0;
  }

  code {
    font-family: var(--font-mono);
    font-size: var(--fz-sm);
  }

  .gatsby-image-outer-wrapper {
    height: 100%;
  }

  ${TransitionStyles};

  *::-webkit-scrollbar {
    width: 8px;
  }
`

export default GlobalStyle
