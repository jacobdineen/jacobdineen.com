import React from "react"
import PropTypes from "prop-types"
import { StaticImage } from "gatsby-plugin-image"
import styled from "styled-components"
import {
  IconGitHub,
  IconSemanticScholar,
  IconOrcid,
  IconAlphaxiv,
  IconTwitter,
} from "@components/icons"
import { IconLinkedinMono, IconGScholarMono } from "@components/icons/mono"

const StyledAboutSection = styled.section`
  width: 100%;
  padding: 0 0 24px;
  border-bottom: 1px solid ${({ theme }) => theme.colors[theme.mode].border};

  .inner {
    display: flex;
    align-items: center;
    gap: 24px;

    @media (max-width: 559px) {
      flex-direction: column;
      align-items: flex-start;
      gap: 16px;
    }
  }
`

const StyledPic = styled.div`
  position: relative;
  width: 112px;
  height: 112px;
  min-width: 112px;
  border-radius: 50%;
  overflow: hidden;
  flex-shrink: 0;
  border: 1px solid ${({ theme }) => theme.colors[theme.mode].border};

  .img {
    width: 100%;
    height: 100%;
    border-radius: 50%;
  }
`

const StyledText = styled.div`
  display: flex;
  flex-direction: column;
  min-width: 0;
  flex: 1;

  .name {
    font-family: var(--font-sans);
    font-size: 1.65rem;
    font-weight: 600;
    color: ${({ theme }) => theme.colors[theme.mode].text};
    margin: 0 0 6px 0;
    line-height: 1.2;
    letter-spacing: -0.02em;
  }

  .affiliation {
    font-family: var(--font-sans);
    font-size: 0.9rem;
    font-weight: 400;
    color: ${({ theme }) => theme.colors[theme.mode].textSecondary};
    margin: 0 0 6px 0;
    line-height: 1.45;

    a {
      color: ${({ theme }) => theme.colors[theme.mode].accent};
      text-decoration: none;

      &:hover {
        color: ${({ theme }) => theme.colors[theme.mode].accentHover};
        text-decoration: underline;
        text-underline-offset: 2px;
      }
    }
  }

  .bio {
    font-family: var(--font-sans);
    font-size: 0.92rem;
    font-weight: 400;
    color: ${({ theme }) => theme.colors[theme.mode].textSecondary};
    margin: 0 0 12px 0;
    line-height: 1.55;

    a {
      color: ${({ theme }) => theme.colors[theme.mode].accent};
      text-decoration: underline;
      text-decoration-thickness: 1px;
      text-underline-offset: 2px;

      &:hover {
        color: ${({ theme }) => theme.colors[theme.mode].accentHover};
      }
    }
  }
`

const ProfileLinks = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 12px;

  a {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    font-family: var(--font-sans);
    font-size: 0.8rem;
    font-weight: 400;
    color: ${({ theme }) => theme.colors[theme.mode].textSecondary};
    text-decoration: none;
    line-height: 1.4;
    white-space: nowrap;
    transition: color 0.15s ease;

    &:hover {
      color: ${({ theme }) => theme.colors[theme.mode].accent};
    }

    &:after {
      display: none;
    }

    svg {
      width: 14px;
      height: 14px;
      flex-shrink: 0;
      opacity: 0.82;
    }
  }
`

const About = ({ isHome = true }) => {
  const NameTag = isHome ? "h1" : "div"

  return (
    <StyledAboutSection id="about">
      <div className="inner">
        <StyledPic>
          <StaticImage
            className="img"
            src="../../images/me.jpg"
            width={260}
            quality={85}
            formats={["AUTO", "WEBP", "AVIF"]}
            alt="Jacob Dineen"
            loading="eager"
          />
        </StyledPic>
        <StyledText>
          <NameTag className="name">Jacob Dineen</NameTag>
          <p className="affiliation">
            CS PhD Student, Arizona State University (
            <a
              href="https://arc-asu.github.io/"
              target="_blank"
              rel="noopener noreferrer"
            >
              ARC Lab
            </a>
            ) &middot; <a href="mailto:jdineen@asu.edu">jdineen@asu.edu</a>
          </p>
          <p className="bio">
            Advised by{" "}
            <a
              href="http://xuanyu.me/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Ben Zhou
            </a>
            . Research on LLM post-training, reinforcement learning for
            reasoning, agent security &amp; control, and evaluation.
          </p>
          <ProfileLinks aria-label="Academic and social profiles">
            <a
              href="https://scholar.google.com/citations?user=2sYaEtQAAAAJ&hl=en"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Google Scholar"
            >
              <IconGScholarMono />
              <span>Google Scholar</span>
            </a>
            <a
              href="https://github.com/jacobdineen"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <IconGitHub />
              <span>GitHub</span>
            </a>
            <a
              href="https://x.com/jakedineenasu"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X (Twitter)"
            >
              <IconTwitter />
              <span>X</span>
            </a>
            <a
              href="https://www.linkedin.com/in/jacobdineen/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <IconLinkedinMono />
              <span>LinkedIn</span>
            </a>
            <a
              href="https://www.semanticscholar.org/author/Jacob-Dineen/1576998836"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Semantic Scholar"
            >
              <IconSemanticScholar />
              <span>Semantic Scholar</span>
            </a>
            <a
              href="https://orcid.org/0000-0002-0013-0740"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="ORCID"
            >
              <IconOrcid />
              <span>ORCID</span>
            </a>
            <a
              href="https://www.alphaxiv.org/@jacob-dineen"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="alphaXiv"
            >
              <IconAlphaxiv />
              <span>alphaXiv</span>
            </a>
          </ProfileLinks>
        </StyledText>
      </div>
    </StyledAboutSection>
  )
}

About.propTypes = {
  isHome: PropTypes.bool,
}

export default About
