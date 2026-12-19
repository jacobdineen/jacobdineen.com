import React from "react"
import styled from "styled-components"

const StyledFooter = styled.footer`
  width: 100%;
  max-width: 820px;
  margin: 0 auto;
  padding: 0 24px 40px;

  @media (max-width: 767px) {
    padding: 0 16px 32px;
  }

  .footer-inner {
    width: 100%;
    padding: 20px 0 0;
    border-top: 1px solid ${({ theme }) => theme.colors[theme.mode].border};
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 8px;
    font-family: var(--font-sans);
    font-size: 0.78rem;
    color: ${({ theme }) => theme.colors[theme.mode].textMuted};

    @media (max-width: 480px) {
      font-size: 0.74rem;
    }
  }

  a {
    color: inherit;
    text-decoration: none;
    transition: color 0.14s ease;

    &:hover {
      color: ${({ theme }) => theme.colors[theme.mode].accent};
    }

    &:after {
      display: none;
    }
  }
`

const Footer = () => {
  const year = new Date().getFullYear()
  return (
    <StyledFooter>
      <div className="footer-inner">
        <span>
          © {year} Jacob Dineen · Phoenix, AZ ·{" "}
          <a href="mailto:jdineen@asu.edu">jdineen@asu.edu</a>
        </span>
        <span>
          Built with{" "}
          <a
            href="https://www.gatsbyjs.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Gatsby
          </a>{" "}
          ·{" "}
          <a
            href="https://github.com/jacobdineen/jacobdineen.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            source
          </a>
        </span>
      </div>
    </StyledFooter>
  )
}

export default Footer
