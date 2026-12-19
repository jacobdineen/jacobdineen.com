import styled from "styled-components"
import venueTierStyles from "@styles/venueTierStyles"

// Clean academic publication row: title, authors, venue/date, inline links.
const PublicationListItem = styled.article`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  width: 100%;
  text-align: left;
  padding: 14px 0;
  border-bottom: 1px solid
    ${({ theme }) => theme.colors[theme.mode].borderSubtle};
  background: transparent;
  color: ${({ theme }) => theme.colors[theme.mode].text};

  &:first-child {
    padding-top: 4px;
  }

  &:last-child {
    border-bottom: none;
  }

  .title {
    font-family: var(--font-sans);
    font-size: 0.98rem;
    font-weight: 500;
    color: ${({ theme }) => theme.colors[theme.mode].text};
    margin-bottom: 4px;
    line-height: 1.4;
    letter-spacing: -0.01em;

    a {
      color: inherit;
      text-decoration: none;
      transition: color 0.14s ease;

      &:after {
        display: none;
      }
    }

    a:hover {
      color: ${({ theme }) => theme.colors[theme.mode].accent};
    }
  }

  .authors {
    font-family: var(--font-sans);
    font-size: 0.84rem;
    color: ${({ theme }) => theme.colors[theme.mode].textSecondary};
    margin-bottom: 6px;
    line-height: 1.5;

    .me {
      color: ${({ theme }) => theme.colors[theme.mode].text};
      font-weight: 600;
    }

    a {
      display: inline;
      color: inherit;
      text-decoration: none;
      border-bottom: 1px dotted transparent;
      transition: color 0.14s ease, border-color 0.14s ease;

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
    margin-bottom: 6px;
    font-size: 0.76rem;
    color: ${({ theme }) => theme.colors[theme.mode].textMuted};

    .venue {
      border: 1px solid ${({ theme }) => theme.colors[theme.mode].border};
      color: ${({ theme }) => theme.colors[theme.mode].textSecondary};
      font-family: var(--font-sans);
      font-size: 0.74rem;
      font-weight: 500;
      padding: 1px 7px;
      border-radius: 4px;
      background: transparent;
      line-height: 1.45;

      ${venueTierStyles}
    }

    .award {
      color: ${({ theme }) => theme.colors[theme.mode].textSecondary};
      font-family: var(--font-sans);
      font-size: 0.74rem;
      font-weight: 500;
    }

    .date {
      color: ${({ theme }) => theme.colors[theme.mode].textMuted};
      font-family: var(--font-mono);
      font-size: 0.74rem;
    }
  }

  .actions {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 4px 12px;
    font-size: 0.78rem;

    a.action-link,
    button.action-link {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 1px 0;
      border: none;
      border-bottom: 1px solid transparent;
      color: ${({ theme }) => theme.colors[theme.mode].textSecondary};
      font-family: var(--font-sans);
      font-size: 0.78rem;
      font-weight: 500;
      text-decoration: none;
      transition: color 0.14s ease, border-color 0.14s ease;
      background: transparent;
      white-space: nowrap;

      svg {
        width: 12px;
        height: 12px;
        display: block;
        opacity: 0.75;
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

    button.action-link {
      cursor: pointer;
      line-height: inherit;

      &.copied {
        color: ${({ theme }) =>
          theme.mode === "light" ? "#15803d" : "#4ade80"};
      }
    }
  }

  @media (max-width: 768px) {
    .title {
      font-size: 0.94rem;
    }

    .authors {
      font-size: 0.8rem;
    }
  }
`

export default PublicationListItem
