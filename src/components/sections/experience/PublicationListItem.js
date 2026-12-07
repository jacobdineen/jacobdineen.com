import styled from "styled-components"
import venueTierStyles from "@styles/venueTierStyles"

// Dual-mode publication item:
// - Default (list mode): hairline-divided journal TOC row on the warm canvas.
// - $featuredCard: elevated archival-paper card with figure showcase for Selected Work.
const PublicationListItem = styled.article`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  width: 100%;
  text-align: left;
  position: relative;
  color: ${({ theme }) => theme.colors[theme.mode].text};

  ${({ $featuredCard, $featuredAccent, theme }) =>
    $featuredCard
      ? `
        padding: 0 0 18px;
        border-radius: 6px;
        border: 1px solid ${theme.colors[theme.mode].border};
        background: ${theme.colors[theme.mode].card};
        overflow: hidden;
        transition: border-color 0.18s ease, transform 0.2s ease,
          box-shadow 0.2s ease;

        > *:not(.thumb) {
          margin-left: 18px;
          margin-right: 18px;
        }

        .actions {
          width: calc(100% - 36px);
          margin-top: auto;
          padding-top: 10px;
          gap: 4px 9px;
          border-top: 1px solid ${theme.colors[theme.mode].borderSubtle};

          a.chip-link,
          button.chip-link {
            font-size: 0.67rem;
            gap: 3px;

            svg.icon-arxiv {
              width: 19px;
              height: 10px;
            }
          }
        }

        .title {
          margin-top: 15px;
          font-size: 1.04rem;
          text-wrap: balance;
        }

        &:hover {
          border-color: ${theme.colors[theme.mode].borderStrong};
        }

        @media (prefers-reduced-motion: no-preference) {
          &:hover {
            transform: translateY(-2px);
            box-shadow: ${
              theme.mode === "light"
                ? "0 12px 28px -18px rgba(26, 25, 23, 0.22)"
                : "0 12px 28px -18px rgba(0, 0, 0, 0.75)"
            };
          }
        }
      `
      : `
        padding: 18px 0 18px ${$featuredAccent ? "14px" : "0"};
        border-bottom: 1px solid ${theme.colors[theme.mode].borderSubtle};
        border-left: ${
          $featuredAccent
            ? `2px solid ${theme.colors[theme.mode].accent}`
            : "2px solid transparent"
        };
        background: transparent;

        &:first-child {
          padding-top: 4px;
        }

        &:last-child {
          border-bottom: none;
        }
      `}

  &:hover,
  &:focus-within {
    z-index: 20;
  }

  .thumb {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 162px;
    padding: 14px 16px;
    overflow: hidden;
    background: #ffffff;
    border-bottom: 1px solid
      ${({ theme }) => theme.colors[theme.mode].borderSubtle};

    @media (max-width: 480px) {
      height: 136px;
    }

    &:after {
      display: none;
    }

    img {
      width: auto;
      height: auto;
      max-width: 100%;
      max-height: 100%;
      object-fit: contain;
      display: block;
      transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
    }
  }

  @media (prefers-reduced-motion: no-preference) {
    &:hover .thumb img {
      transform: scale(1.025);
    }
  }

  .title .preview {
    display: none;
  }

  @media (hover: hover) and (pointer: fine) {
    .title {
      position: relative;
      z-index: 3;
    }

    .title .preview {
      display: flex;
      flex-direction: column;
      gap: 8px;
      position: absolute;
      top: calc(100% + 8px);
      left: 0;
      z-index: 30;
      width: min(390px, 80vw);
      padding: 12px;
      border-radius: 6px;
      border: 1px solid ${({ theme }) => theme.colors[theme.mode].border};
      background: ${({ theme }) => theme.colors[theme.mode].surface};
      box-shadow: ${({ theme }) =>
        theme.mode === "light"
          ? "0 18px 40px -18px rgba(26, 25, 23, 0.25)"
          : "0 18px 40px -18px rgba(0, 0, 0, 0.85)"};
      font-family: var(--font-sans);
      font-variation-settings: normal;
      letter-spacing: 0;
      opacity: 0;
      visibility: hidden;
      pointer-events: none;
      transform: translateY(4px);
      transition: opacity 0.16s ease, transform 0.16s ease,
        visibility 0s linear 0.16s;

      img {
        width: 100%;
        height: 136px;
        object-fit: contain;
        background: #ffffff;
        border: 1px solid #eae4d8;
        border-radius: 4px;
        padding: 6px;
        display: block;
      }
    }

    .title:hover .preview {
      opacity: 1;
      visibility: visible;
      transform: translateY(0);
      transition: opacity 0.18s ease 0.28s, transform 0.18s ease 0.28s,
        visibility 0s linear 0.28s;
    }

    @media (prefers-reduced-motion: reduce) {
      .title .preview,
      .title:hover .preview {
        transform: none;
      }
    }
  }

  .preview-text {
    font-size: 0.78rem;
    font-weight: 400;
    line-height: 1.55;
    color: ${({ theme }) => theme.colors[theme.mode].textSecondary};
  }

  .preview-meta {
    font-family: var(--font-mono);
    font-size: 0.65rem;
    color: ${({ theme }) => theme.colors[theme.mode].textMuted};
  }

  .title {
    font-family: var(--font-serif);
    font-size: 1.08rem;
    font-weight: 500;
    color: ${({ theme }) => theme.colors[theme.mode].text};
    margin-bottom: 5px;
    line-height: 1.32;
    letter-spacing: -0.015em;
    font-optical-sizing: auto;

    a {
      color: inherit;
      text-decoration: none;
      transition: color 0.15s ease;

      &:after {
        display: none;
      }
    }

    a:hover {
      color: ${({ theme }) => theme.colors[theme.mode].accent};
    }
  }

  .authors {
    font-size: 0.82rem;
    color: ${({ theme }) => theme.colors[theme.mode].textSecondary};
    margin-bottom: 9px;
    line-height: 1.5;

    .me {
      color: ${({ theme }) => theme.colors[theme.mode].text};
      font-weight: 500;
    }

    a {
      display: inline;
      color: inherit;
      text-decoration: none;
      border-bottom: 1px dotted transparent;
      transition: color 0.15s ease, border-color 0.15s ease;

      &:after {
        display: none;
      }

      &:hover {
        color: ${({ theme }) => theme.colors[theme.mode].accent};
        border-bottom-color: ${({ theme }) =>
          theme.colors[theme.mode].accentBorder};
      }
    }
  }

  .meta {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 6px 10px;
    margin-bottom: 8px;
    font-size: 0.74rem;
    color: ${({ theme }) => theme.colors[theme.mode].textMuted};

    .chip {
      border: 1px solid ${({ theme }) => theme.colors[theme.mode].border};
      color: ${({ theme }) => theme.colors[theme.mode].textSecondary};
      font-family: var(--font-mono);
      font-size: 0.67rem;
      padding: 2px 7px;
      border-radius: 3px;
      background: transparent;

      ${venueTierStyles}
    }

    .date {
      color: ${({ theme }) => theme.colors[theme.mode].textMuted};
      font-family: var(--font-mono);
      font-size: 0.7rem;
    }
  }

  .actions {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 5px 12px;
    font-size: 0.74rem;

    /* Clean inline typographic action links (replaces boxed chip clutter) */
    a.chip-link,
    button.chip-link {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 2px 0;
      border: none;
      border-bottom: 1px solid transparent;
      color: ${({ theme }) => theme.colors[theme.mode].textSecondary};
      font-family: var(--font-mono);
      font-size: 0.7rem;
      letter-spacing: 0.01em;
      text-decoration: none;
      transition: color 0.14s ease, border-color 0.14s ease;
      background: transparent;
      white-space: nowrap;

      svg {
        width: 12px;
        height: 12px;
        display: block;
        opacity: 0.78;
      }

      svg.icon-arxiv {
        width: 22px;
        height: 11px;
      }

      &:hover {
        color: ${({ theme }) => theme.colors[theme.mode].accent};
        border-bottom-color: ${({ theme }) => theme.colors[theme.mode].accent};

        svg {
          opacity: 1;
        }
      }

      &:after {
        display: none;
      }
    }

    button.chip-link {
      cursor: pointer;
      line-height: inherit;

      &.copied {
        color: ${({ theme }) =>
          theme.mode === "light" ? "#2a6258" : "#76c0b3"};
      }
    }
  }

  .tags {
    display: flex;
    flex-wrap: wrap;
    gap: 4px 10px;
    margin-top: 8px;
  }

  .tag {
    font-family: var(--font-mono);
    font-size: 0.64rem;
    letter-spacing: 0.02em;
    text-transform: lowercase;
    padding: 1px 0;
    border: none;
    border-bottom: 1px solid transparent;
    background: transparent;
    color: ${({ theme }) => theme.colors[theme.mode].textMuted};
    cursor: pointer;
    transition: color 0.14s ease, border-color 0.14s ease;

    &::before {
      content: "#";
      opacity: 0.55;
      margin-right: 1px;
    }

    &:hover {
      color: ${({ theme }) => theme.colors[theme.mode].accent};
    }

    &.active {
      color: ${({ theme }) => theme.colors[theme.mode].accent};
      border-bottom-color: ${({ theme }) => theme.colors[theme.mode].accent};
      font-weight: 500;
    }
  }

  @media (max-width: 768px) {
    .title {
      font-size: 1rem;
    }

    .authors {
      font-size: 0.78rem;
    }
  }
`

export default PublicationListItem
