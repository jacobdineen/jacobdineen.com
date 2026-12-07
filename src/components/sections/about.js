import React from "react"
import PropTypes from "prop-types"
import { Link } from "gatsby"
import { StaticImage } from "gatsby-plugin-image"
import styled from "styled-components"
import {
  IconGitHub,
  IconSemanticScholar,
  IconOrcid,
  IconAlphaxiv,
  IconTwitter,
} from "@components/icons"
import {
  IconLinkedinMono,
  IconMail,
  IconGScholarMono,
} from "@components/icons/mono"

const SidebarIcons = styled.div`
  display: flex;
  gap: 2px;
  justify-content: center;
  flex-wrap: nowrap;

  @media (max-width: 767px) {
    justify-content: flex-start;
  }

  a {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 28px;
    height: 28px;
    background: transparent;
    border: none;
    border-radius: 4px;
    color: ${({ theme }) => theme.colors[theme.mode].textMuted};
    transition: color 0.16s ease;

    &:hover {
      color: ${({ theme }) => theme.colors[theme.mode].accent};
    }

    &:after {
      display: none;
    }

    @media (min-width: 768px) {
      width: 30px;
      height: 30px;
    }
  }

  svg {
    width: 15px;
    height: 15px;

    @media (min-width: 768px) {
      width: 16px;
      height: 16px;
    }
  }
`

const StyledAboutSection = styled.div`
  width: 100%;
  margin: 0 auto;
  background: transparent;
  padding: 0;

  .inner {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
    padding: 0;
    width: 100%;
  }

  @media (max-width: 767px) {
    .inner {
      flex-direction: row;
      gap: 12px;
      padding: 0;
    }
  }

  @media (min-width: 768px) {
    .inner {
      gap: 14px;
    }
  }
`

const StyledText = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  width: 100%;

  @media (max-width: 767px) {
    align-items: flex-start;
    text-align: left;
  }

  .site-name {
    font-family: var(--font-serif);
    font-size: 1.25rem;
    font-weight: 500;
    color: ${({ theme }) => theme.colors[theme.mode].text};
    margin: 0 0 3px 0;
    line-height: 1.15;
    letter-spacing: -0.02em;
    font-optical-sizing: auto;

    @media (min-width: 768px) {
      font-size: clamp(1.65rem, 2.6vw, 2rem);
      margin: 0 0 6px 0;
    }

    a {
      color: inherit;
      text-decoration: none;
      transition: color 0.15s ease;

      &:after {
        display: none;
      }

      &:hover {
        color: ${({ theme }) => theme.colors[theme.mode].accent};
      }
    }
  }

  .tagline {
    font-family: var(--font-sans);
    font-size: 0.74rem;
    font-weight: 400;
    color: ${({ theme }) => theme.colors[theme.mode].textSecondary};
    margin: 0 0 8px 0;
    line-height: 1.45;

    @media (min-width: 768px) {
      font-size: 0.84rem;
      margin: 0 0 14px 0;
    }
  }
`

const StyledPic = styled.div`
  position: relative;
  width: 52px;
  min-width: 52px;
  display: flex;
  justify-content: center;
  flex-shrink: 0;

  @media (min-width: 768px) {
    width: 132px;
    min-width: 132px;
  }

  @media (min-width: 1080px) {
    width: 148px;
    min-width: 148px;
  }

  a {
    display: block;
    position: relative;
    width: 100%;
    border-radius: 50%;
    padding: 3px;
    border: 1px solid ${({ theme }) => theme.colors[theme.mode].border};
    transition: border-color 0.18s ease, opacity 0.18s ease;

    &:after {
      display: none;
    }

    &:hover {
      border-color: ${({ theme }) => theme.colors[theme.mode].accent};
    }
  }

  .img {
    position: relative;
    border-radius: 50%;
    box-shadow: none;
  }
`

const About = ({ isHome = true }) => {
  const NameTag = isHome ? "h1" : "div"

  return (
    <StyledAboutSection id="about">
      <div className="inner">
        <StyledPic>
          <Link to="/" aria-label="Home">
            <StaticImage
              className="img"
              src="../../images/me.jpg"
              width={340}
              quality={85}
              formats={["AUTO", "WEBP", "AVIF"]}
              alt="Jacob Dineen"
            />
          </Link>
        </StyledPic>
        <StyledText>
          <NameTag className="site-name">
            <Link to="/">Jacob Dineen</Link>
          </NameTag>
          <div className="tagline">
            CS PhD Student, ASU &middot; AI Safety &amp; Post-Training
          </div>
          <SidebarIcons aria-label="Social and academic profiles">
            <a
              href="https://github.com/jacobdineen"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <IconGitHub />
            </a>
            <a
              href="https://www.linkedin.com/in/jacobdineen/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <IconLinkedinMono />
            </a>
            <a
              href="https://x.com/jakedineenasu"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X (Twitter)"
            >
              <IconTwitter />
            </a>
            <a
              href="https://scholar.google.com/citations?user=2sYaEtQAAAAJ&hl=en"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Google Scholar"
            >
              <IconGScholarMono />
            </a>
            <a
              href="https://www.semanticscholar.org/author/Jacob-Dineen/1576998836"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Semantic Scholar"
            >
              <IconSemanticScholar />
            </a>
            <a
              href="https://orcid.org/0000-0002-0013-0740"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="ORCID"
            >
              <IconOrcid />
            </a>
            <a
              href="https://www.alphaxiv.org/@jacob-dineen"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="alphaXiv"
            >
              <IconAlphaxiv />
            </a>
            <a href="mailto:jdineen@asu.edu" aria-label="Send email">
              <IconMail />
            </a>
          </SidebarIcons>
        </StyledText>
      </div>
    </StyledAboutSection>
  )
}

About.propTypes = {
  isHome: PropTypes.bool,
}

export default About
