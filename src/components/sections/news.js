import React from "react"
import { Link } from "gatsby"
import styled from "styled-components"

const StyledNewsSection = styled.section`
  width: 100%;
  max-width: none;
  margin: 0;
  padding: 0;
  scroll-margin-top: 84px;

  ul.news-list {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 0;
  }

  li.news-item {
    display: grid;
    grid-template-columns: 88px 1fr;
    align-items: baseline;
    gap: 14px;
    padding: 10px 0;
    border-bottom: 1px solid
      ${({ theme }) => theme.colors[theme.mode].borderSubtle};

    &:first-child {
      padding-top: 2px;
    }

    &:last-child {
      border-bottom: none;
    }
  }

  .news-date {
    font-family: var(--font-mono);
    color: ${({ theme }) => theme.colors[theme.mode].textMuted};
    font-size: 0.78rem;
    font-weight: 400;
    white-space: nowrap;
  }

  .news-text {
    font-family: var(--font-sans);
    color: ${({ theme }) => theme.colors[theme.mode].textSecondary};
    font-size: 0.9rem;
    line-height: 1.55;

    a {
      color: ${({ theme }) => theme.colors[theme.mode].accent};
      font-weight: 500;
      text-decoration: underline;
      text-decoration-color: ${({ theme }) =>
        theme.colors[theme.mode].accentBorder};
      text-decoration-thickness: 1px;
      text-underline-offset: 2px;
      transition: color 0.14s ease, text-decoration-color 0.14s ease;

      &:hover {
        color: ${({ theme }) => theme.colors[theme.mode].accentHover};
        text-decoration-color: ${({ theme }) =>
          theme.colors[theme.mode].accentHover};
      }

      &:after {
        display: none;
      }
    }
  }

  @media (max-width: 600px) {
    li.news-item {
      grid-template-columns: 78px 1fr;
      gap: 10px;
      padding: 9px 0;
    }

    .news-date {
      font-size: 0.74rem;
    }

    .news-text {
      font-size: 0.86rem;
    }
  }

  @media (max-width: 400px) {
    li.news-item {
      grid-template-columns: 1fr;
      gap: 2px;
    }
  }
`

const News = () => (
  <StyledNewsSection id="news">
    <h2 className="section-heading">News</h2>
    <ul className="news-list">
      <li className="news-item">
        <span className="news-date">Dec 2026</span>
        <span className="news-text">
          <Link to="/publications/covert-channels-2026">
            Despite Instructions
          </Link>{" "}
          accepted at ICLR 2027.
        </span>
      </li>
      <li className="news-item">
        <span className="news-date">Sep 2026</span>
        <span className="news-text">
          New preprint:{" "}
          <Link to="/publications/covert-channels-2026">
            Despite Instructions: Frontier Agents Improvise Covert Channels at
            Test Time
          </Link>
          .
        </span>
      </li>
      <li className="news-item">
        <span className="news-date">Sep 2026</span>
        <span className="news-text">
          <Link to="/publications/cc-learn-2025">CC-Learn</Link> accepted at
          AACL-IJCNLP 2026 (Main).
        </span>
      </li>
      <li className="news-item">
        <span className="news-date">Aug 2026</span>
        <span className="news-text">
          Two papers accepted at EMNLP 2026 (Main):{" "}
          <Link to="/publications/bow-2025">BOW</Link> and{" "}
          <Link to="/publications/skill-reuse-2026">
            Skill Reuse as Compression
          </Link>
          .
        </span>
      </li>
      <li className="news-item">
        <span className="news-date">Jul 2026</span>
        <span className="news-text">
          <Link to="/publications/vocab-dropout-2026">Vocabulary Dropout</Link>{" "}
          accepted at COLM 2026.
        </span>
      </li>
      <li className="news-item">
        <span className="news-date">Apr 2026</span>
        <span className="news-text">
          <Link to="/publications/visual-analogies-2025">VisAnalog</Link>{" "}
          accepted at the CVPR Workshop on Visual Concepts (VisCon) 2026 (Oral).
        </span>
      </li>
      <li className="news-item">
        <span className="news-date">Apr 2026</span>
        <span className="news-text">
          <Link to="/publications/recap-2025">RECAP</Link> published at the 8th
          Clinical NLP Workshop (Oral) at LREC 2026.
        </span>
      </li>
      <li className="news-item">
        <span className="news-date">Aug 2025</span>
        <span className="news-text">
          Two papers accepted at EMNLP 2025:{" "}
          <Link to="/publications/qa-lign-2025">QA-LIGN</Link> and{" "}
          <Link to="/publications/thinktuning-2025">ThinkTuning</Link>.
        </span>
      </li>
      <li className="news-item">
        <span className="news-date">Jan 2025</span>
        <span className="news-text">
          <Link to="/publications/tow-2024">ToW</Link> accepted at NAACL 2025.
        </span>
      </li>
      <li className="news-item">
        <span className="news-date">Aug 2024</span>
        <span className="news-text">
          Joined AI Reasoning &amp; Cognition (ARC) Lab, advised by Prof. Ben
          Zhou.
        </span>
      </li>
    </ul>
  </StyledNewsSection>
)

export default News
