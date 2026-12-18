import React, { useState } from "react"
import { graphql, useStaticQuery } from "gatsby"
import styled from "styled-components"

const StyledCVSection = styled.section`
  width: 100%;
  max-width: none;
  margin: 0;
  padding: 0;
  scroll-margin-top: 84px;

  .cv-toolbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 8px;
    margin: -4px 0 12px;
    font-family: var(--font-sans);
    font-size: 0.8rem;
    color: ${({ theme }) => theme.colors[theme.mode].textMuted};
  }

  .cv-toolbar-actions {
    display: flex;
    align-items: center;
    gap: 14px;
  }

  .cv-action {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 2px 0;
    border: none;
    border-bottom: 1px solid transparent;
    color: ${({ theme }) => theme.colors[theme.mode].textSecondary};
    font-family: var(--font-sans);
    font-size: 0.8rem;
    font-weight: 500;
    text-decoration: none;
    background: transparent;
    cursor: pointer;
    transition: color 0.14s ease, border-color 0.14s ease;

    &:hover {
      color: ${({ theme }) => theme.colors[theme.mode].accent};
      border-bottom-color: ${({ theme }) => theme.colors[theme.mode].accent};
    }

    &:after {
      display: none;
    }
  }

  .cv-frame {
    width: 100%;
    height: 560px;
    border: 1px solid ${({ theme }) => theme.colors[theme.mode].border};
    border-radius: 6px;
    background: ${({ theme }) => theme.colors[theme.mode].backgroundSecondary};
    overflow: hidden;
    transition: height 0.25s ease;
  }

  .cv-frame.expanded {
    height: 90vh;
  }

  @media (max-width: 767px) {
    .cv-frame {
      height: 420px;
    }
    .cv-frame.expanded {
      height: 80vh;
    }
  }

  .cv-pages {
    height: 100%;
    overflow-y: auto;
    overscroll-behavior: contain;
    background: ${({ theme }) => theme.colors[theme.mode].backgroundSecondary};
    padding: 10px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    outline: none;

    &:focus-visible {
      box-shadow: inset 0 0 0 2px
        ${({ theme }) => theme.colors[theme.mode].accent};
    }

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
  }

  .cv-frame iframe {
    width: 100%;
    height: 100%;
    border: 0;
    display: block;
  }
`

const Cv = () => {
  const [expanded, setExpanded] = useState(false)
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
      <div className="cv-toolbar">
        <span>{expanded ? "Expanded view" : "Preview"}</span>
        <div className="cv-toolbar-actions">
          <button
            type="button"
            className="cv-action"
            onClick={() => setExpanded(e => !e)}
            aria-label={expanded ? "Collapse CV" : "Expand CV"}
          >
            {expanded ? "Collapse" : "Expand"}
          </button>
          <a
            href={cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="cv-action"
          >
            Open PDF ↗
          </a>
          <a href={cvUrl} download className="cv-action">
            Download
          </a>
        </div>
      </div>
      <div className={`cv-frame${expanded ? " expanded" : ""}`}>
        {pages.length > 0 ? (
          <div
            className="cv-pages"
            role="region"
            aria-label="CV preview"
            tabIndex={0}
          >
            {pages.map((page, i) => (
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
                loading="lazy"
                decoding="async"
              />
            ))}
          </div>
        ) : (
          <iframe
            src={`${cvUrl}#view=FitH`}
            title="Jacob Dineen CV"
            loading="lazy"
          />
        )}
      </div>
    </StyledCVSection>
  )
}

export default Cv
