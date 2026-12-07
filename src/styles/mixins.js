import { css } from "styled-components"

/* Editorial primary button — crisp ink or terracotta fill */
const button = css`
  color: #faf8f4;
  background-color: var(--accent);
  border: 1px solid var(--accent);
  border-radius: var(--border-radius-sm);
  font-size: var(--fz-sm);
  font-family: var(--font-sans);
  font-weight: 500;
  line-height: 1;
  text-decoration: none;
  padding: 0.85rem 1.5rem;
  transition: var(--transition);

  &:hover,
  &:focus-visible {
    background-color: var(--accent-hover);
    border-color: var(--accent-hover);
  }
  &:active {
    transform: translateY(1px);
  }
  &:after {
    display: none !important;
  }
`

const mixins = {
  flexCenter: css`
    display: flex;
    justify-content: center;
    align-items: center;
  `,

  flexBetween: css`
    display: flex;
    justify-content: space-between;
    align-items: center;
  `,

  link: css`
    display: inline-block;
    text-decoration: none;
    text-decoration-skip-ink: auto;
    color: inherit;
    position: relative;
    transition: var(--transition);

    &:hover,
    &:focus-visible {
      color: var(--accent);
    }
  `,

  inlineLink: css`
    display: inline-block;
    position: relative;
    color: var(--accent);
    text-decoration: underline;
    text-decoration-color: currentColor;
    text-decoration-thickness: 1px;
    text-underline-offset: 3px;
    transition: var(--transition);

    &:hover,
    &:focus-visible {
      color: var(--accent-hover);
    }
  `,

  button,

  smallButton: css`
    color: var(--accent);
    background-color: transparent;
    border: 1px solid var(--accent);
    border-radius: var(--border-radius-sm);
    padding: 0.55rem 1.1rem;
    font-size: var(--fz-xs);
    font-family: var(--font-sans);
    font-weight: 500;
    line-height: 1;
    text-decoration: none;
    transition: var(--transition);

    &:hover,
    &:focus-visible {
      background-color: var(--accent);
      color: #faf8f4;
    }
    &:active {
      transform: translateY(1px);
    }
    &:after {
      display: none !important;
    }
  `,

  bigButton: css`
    color: #faf8f4;
    background-color: var(--accent);
    border: 1px solid var(--accent);
    border-radius: var(--border-radius-sm);
    padding: 1rem 1.75rem;
    font-size: var(--fz-md);
    font-family: var(--font-sans);
    font-weight: 500;
    line-height: 1;
    text-decoration: none;
    transition: var(--transition);

    &:hover,
    &:focus-visible {
      background-color: var(--accent-hover);
      border-color: var(--accent-hover);
    }
    &:active {
      transform: translateY(1px);
    }
    &:after {
      display: none !important;
    }
  `,

  boxShadow: css`
    box-shadow: 0 2px 10px rgba(26, 25, 23, 0.05);
    transition: var(--transition);

    &:hover,
    &:focus-visible {
      box-shadow: 0 8px 24px rgba(26, 25, 23, 0.09);
      transform: translateY(-1px);
    }
  `,

  resetList: css`
    list-style: none;
    padding: 0;
    margin: 0;
  `,
}

export default mixins
