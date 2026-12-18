import styled from "styled-components"

// Clean academic CV row for Experience and Education entries.
const EntryListItem = styled.article`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  width: 100%;
  text-align: left;
  padding: 18px 0;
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
    font-family: var(--font-sans);
    font-size: 1rem;
    font-weight: 600;
    color: ${({ theme }) => theme.colors[theme.mode].text};
    line-height: 1.35;
    letter-spacing: -0.015em;
  }

  .subtitle {
    font-family: var(--font-sans);
    font-size: 0.88rem;
    color: ${({ theme }) => theme.colors[theme.mode].textSecondary};
    margin-bottom: 8px;
  }

  .meta {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 8px;
    font-family: var(--font-mono);
    font-size: 0.76rem;
    color: ${({ theme }) => theme.colors[theme.mode].textMuted};
    flex-shrink: 0;

    .chip {
      color: ${({ theme }) => theme.colors[theme.mode].textMuted};
      font-family: var(--font-mono);
      font-size: 0.76rem;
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
      font-size: 0.88rem;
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
      font-size: 0.88rem;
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
      font-weight: 600;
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
    font-size: 0.8rem;
    font-weight: 500;
    font-family: var(--font-sans);
    cursor: pointer;
    padding: 2px 0;
    margin-top: 8px;
    transition: color 0.14s ease;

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
    font-size: 0.82rem;
    color: ${({ theme }) => theme.colors[theme.mode].textSecondary};
    line-height: 1.6;
    margin-top: 6px;
  }

  @media (max-width: 768px) {
    padding: 15px 0;

    .title {
      font-size: 0.96rem;
    }
  }
`

export default EntryListItem
