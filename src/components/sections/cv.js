import React, { useState } from "react"
import { graphql, useStaticQuery } from "gatsby"
import styled from "styled-components"

const StyledCVSection = styled.section`
  width: 100%;
  max-width: none;
  margin: 0;
  padding: 0;
  scroll-margin-top: 84px;

  .cv-bar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 10px 16px;
    padding: 12px 14px;
    border: 1px solid ${({ theme }) => theme.colors[theme.mode].border};
    border-radius: 6px;
    background: ${({ theme }) => theme.colors[theme.mode].backgroundSecondary};
    font-family: var(--font-sans);
    font-size: 0.85rem;
    color: ${({ theme }) => theme.colors[theme.mode].textSecondary};
  }

  .cv-meta {
    color: ${({ theme }) => theme.colors[theme.mode].textSecondary};
    font-size: 0.85rem;
  }

  .cv-toolbar-actions {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 14px;
  }

  .cv-action {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 2px 0;
    border: none;
    border-bottom: 1px solid transparent;
    color: ${({ theme }) => theme.colors[theme.mode].accent};
    font-family: var(--font-sans);
    font-size: 0.84rem;
    font-weight: 500;
    text-decoration: none;
    background: transparent;
    cursor: pointer;
    transition: color 0.14s ease, border-color 0.14s ease;

    &:hover {
      color: ${({ theme }) => theme.colors[theme.mode].accentHover};
      border-bottom-color: ${({ theme }) =>
        theme.colors[theme.mode].accentHover};
    }

    &:after {
      display: none;
    }
  }

  .cv-action--secondary {
    color: ${({ theme }) => theme.colors[theme.mode].textSecondary};

    &:hover {
      color: ${({ theme }) => theme.colors[theme.mode].accent};
      border-bottom-color: ${({ theme }) => theme.colors[theme.mode].accent};
    }
  }

  .cv-preview {
    margin-top: 12px;
    padding: 12px;
    border: 1px solid ${({ theme }) => theme.colors[theme.mode].border};
    border-radius: 6px;
    background: ${({ theme }) => theme.colors[theme.mode].backgroundSecondary};
    display: flex;
    flex-direction: column;
    gap: 12px;

    img {
      display: block;
      width: 100%;
      height: auto;
      background: #ffffff;
      border-radius: 2px;
      box-shadow: ${({ theme }) =>
        theme.mode === "light"
          ? "0 1px 3px rgba(17, 24, 39, 0.1)"
          : "0 1px 4px rgba(0, 0, 0, 0.45)"};
    }

    iframe {
      width: 100%;
      height: 75vh;
      border: 0;
      display: block;
    }
  }
`

const Cv = () => {
  const [showPreview, setShowPreview] = useState(false)
  const cvUrl = "/cv/JacobDineen_CV.pdf"
  const { cvPreview } = useStaticQuery(graphql`
    query {
      cvPreview {
        pages
      }
    }
  `)
  const pages = (cvPreview && cvPreview.pages) || []

  return (
    <StyledCVSection id="cv">
      <h2 className="section-heading">Curriculum Vitae</h2>
      <div className="cv-bar">
        <span className="cv-meta">
          PDF{pages.length > 0 ? ` (${pages.length} pages)` : ""}
        </span>
        <div className="cv-toolbar-actions">
          <a
            href={cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="cv-action"
          >
            Open PDF ↗
          </a>
          <a href={cvUrl} download className="cv-action cv-action--secondary">
            Download
          </a>
          <button
            type="button"
            className="cv-action cv-action--secondary"
            onClick={() => setShowPreview(prev => !prev)}
            aria-expanded={showPreview}
          >
            {showPreview ? "Hide preview" : "Preview inline"}
          </button>
        </div>
      </div>
      {showPreview && (
        <div className="cv-preview" role="region" aria-label="CV preview">
          {pages.length > 0 ? (
            pages.map((page, i) => (
              <img
                key={page}
                src={page}
                srcSet={`${page.replace(
                  /\.webp$/,
                  "-600.webp"
                )} 600w, ${page} 1200w`}
                sizes="(max-width: 767px) 92vw, 760px"
                width="1200"
                height="1553"
                alt={`CV, page ${i + 1} of ${pages.length}`}
                loading={i === 0 ? "eager" : "lazy"}
                decoding="async"
              />
            ))
          ) : (
            <iframe
              src={`${cvUrl}#view=FitH`}
              title="Jacob Dineen CV"
              loading="lazy"
            />
          )}
        </div>
      )}
    </StyledCVSection>
  )
}

export default Cv
