import styled from "styled-components"

const StyledText = styled.div`
  display: flex;
  flex-direction: column;
  align-items: stretch;
  text-align: left;
  padding: 0;
  margin: 0;
  width: 100%;

  p {
    font-family: var(--font-sans);
    color: ${({ theme }) => theme.colors[theme.mode].textSecondary};
    font-size: 0.92rem;
    line-height: 1.65;
  }

  a {
    color: ${({ theme }) => theme.colors[theme.mode].accent};
    text-decoration: none;
    transition: color 0.14s ease;

    &:hover,
    &:focus {
      color: ${({ theme }) => theme.colors[theme.mode].accentHover};
    }

    &:after {
      display: none;
    }
  }

  .inner {
    width: 100%;
  }
`

export default StyledText
