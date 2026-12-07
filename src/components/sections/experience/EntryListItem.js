import styled from "styled-components"

// Hairline-divided editorial row for Education and Experience entries.
const EntryListItem = styled.article`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  width: 100%;
  text-align: left;
  padding: 20px 0 20px 14px;
  border-bottom: 1px solid
    ${({ theme }) => theme.colors[theme.mode].borderSubtle};
  border-left: 2px solid transparent;
  background: transparent;
  color: ${({ theme }) => theme.colors[theme.mode].text};
  transition: border-left-color 0.16s ease;

  &:first-child {
    padding-top: 8px;
  }

  &:last-child {
    border-bottom: none;
  }

  &:hover {
    border-left-color: ${({ theme }) => theme.colors[theme.mode].accent};
  }

  .entry-header {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    width: 100%;
    flex-wrap: wrap;
    margin-bottom: 3px;
  }

  .title {
    display: block;
    font-family: var(--font-serif);
    font-size: 1.1rem;
    font-weight: 500;
    color: ${({ theme }) => theme.colors[theme.mode].text};
    line-height: 1.3;
    letter-spacing: -0.015em;
    font-optical-sizing: auto;
  }

  .subtitle {
    font-size: 0.86rem;
    color: ${({ theme }) => theme.colors[theme.mode].textSecondary};
    margin-bottom: 8px;
  }

  .meta {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 8px;
    font-family: var(--font-mono);
    font-size: 0.7rem;
    color: ${({ theme }) => theme.colors[theme.mode].textMuted};

    .chip {
      color: ${({ theme }) => theme.colors[theme.mode].textMuted};
      font-family: var(--font-mono);
      font-size: 0.7rem;
    }

    .chip + .chip::before {
      content: "·";
      margin-right: 8px;
      opacity: 0.6;
    }
  }

  .body {
    width: 100%;
    margin-top: 4px;
    color: ${({ theme }) => theme.colors[theme.mode].textSecondary};

    &.collapsed li:nth-of-type(n + 3) {
      display: none;
    }

    ul {
      list-style: none;
      margin: 0;
      padding: 0;
    }

    li {
      position: relative;
      padding: 3px 0 3px 16px;
      font-size: 0.86rem;
      line-height: 1.6;

      &:before {
        content: "–";
        position: absolute;
        left: 0;
        top: 3px;
        color: ${({ theme }) => theme.colors[theme.mode].textMuted};
      }
    }

    p {
      font-size: 0.86rem;
      line-height: 1.6;
      margin: 6px 0;
    }

    a {
      color: ${({ theme }) => theme.colors[theme.mode].accent};
      text-decoration: underline;
      text-decoration-thickness: 1px;
      text-underline-offset: 2px;
      font-weight: 500;

      &:hover {
        color: ${({ theme }) => theme.colors[theme.mode].accentHover};
      }
    }

    strong {
      color: ${({ theme }) => theme.colors[theme.mode].text};
      font-weight: 500;
    }
  }

  .coursework {
    width: 100%;
    margin-top: 6px;
  }

  .card-toggle,
  .coursework-toggle {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    background: none;
    border: none;
    color: ${({ theme }) => theme.colors[theme.mode].textMuted};
    font-size: 0.72rem;
    font-family: var(--font-mono);
    cursor: pointer;
    padding: 2px 0;
    margin-top: 8px;
    transition: color 0.15s ease;

    svg {
      width: 11px;
      height: 11px;
      transition: transform 0.2s ease;
    }

    &:hover {
      color: ${({ theme }) => theme.colors[theme.mode].accent};
    }
  }

  .card-toggle.expanded svg,
  .coursework-toggle.expanded svg {
    transform: rotate(90deg);
  }

  .coursework-list {
    font-size: 0.78rem;
    color: ${({ theme }) => theme.colors[theme.mode].textSecondary};
    line-height: 1.65;
    margin-top: 6px;
  }

  @media (max-width: 768px) {
    padding: 16px 0 16px 10px;

    .title {
      font-size: 1rem;
    }
  }
`

export default EntryListItem
