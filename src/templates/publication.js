import React, { useState, useEffect, useRef } from "react"
import useOnClickOutside from "@hooks/useOnClickOutside"
import { graphql, Link, withPrefix } from "gatsby"
import collaboratorLinks from "@utils/collaboratorLinks"
import { canonicalKey } from "@utils/normalizeAuthor"
import {
  parsePubDate,
  formatPubMonthYear,
  formatPubDateLabel,
  formatCitationDate,
} from "@utils/formatDate"
import formatVenueDisplay from "@utils/formatVenue"
import PropTypes from "prop-types"
import styled from "styled-components"
import { Layout, ReadingProgress, Seo } from "@components"
import { Icon } from "@components/icons"
import venueTier from "@utils/venueTier"
import venueTierStyles from "@styles/venueTierStyles"

const StyledPublicationContainer = styled.div`
  width: 100%;
  max-width: 780px;
  margin: 0 auto;
  padding: 0 0 60px;

  .breadcrumb {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 24px;
    color: ${({ theme }) => theme.colors[theme.mode].textSecondary};
    font-family: var(--font-sans);
    font-size: 0.84rem;
    font-weight: 500;
    line-height: 1;

    .arrow {
      display: inline-flex;
      line-height: 1;
    }

    a {
      color: inherit;
      text-decoration: none;
      line-height: 1;

      &:hover {
        color: ${({ theme }) => theme.colors[theme.mode].accent};
        text-decoration: underline;
        text-underline-offset: 3px;
      }

      &:after {
        display: none;
      }
    }

    @media (max-width: 767px) {
      margin-bottom: 18px;
    }
  }
`

const StyledPublicationHeader = styled.header`
  margin-bottom: 28px;

  h1 {
    font-family: var(--font-sans);
    font-size: clamp(1.55rem, 3.6vw, 2.15rem);
    margin: 0 0 14px;
    color: ${({ theme }) => theme.colors[theme.mode].text};
    font-weight: 600;
    letter-spacing: -0.02em;
    line-height: 1.24;
  }

  .authors {
    font-size: 0.94rem;
    color: ${({ theme }) => theme.colors[theme.mode].textSecondary};
    margin: 0 0 14px;
    line-height: 1.6;

    .me {
      color: ${({ theme }) => theme.colors[theme.mode].text};
      font-weight: 600;
    }

    a {
      display: inline;
      color: inherit;
      text-decoration: none;
      border-bottom: 1px dotted transparent;
      transition: var(--transition);

      &:after {
        display: none;
      }

      &:hover,
      &:focus-visible {
        color: ${({ theme }) => theme.colors[theme.mode].accent};
        border-bottom-color: ${({ theme }) =>
          theme.colors[theme.mode].accentBorder};
      }
    }
  }

  .meta {
    display: flex;
    align-items: center;
    gap: 12px;
    font-family: var(--font-sans);
    font-size: var(--fz-sm);
    color: ${({ theme }) => theme.colors[theme.mode].textSecondary};
    flex-wrap: wrap;

    .venue {
      color: ${({ theme }) => theme.colors[theme.mode].textSecondary};
      font-family: var(--font-sans);
      font-size: 0.78rem;
      font-weight: 500;
      padding: 3px 9px;
      border: 1px solid ${({ theme }) => theme.colors[theme.mode].border};
      border-radius: 4px;
      background: transparent;

      ${venueTierStyles}
    }

    .award {
      font-family: var(--font-sans);
      font-size: 0.78rem;
      font-weight: 500;
      color: ${({ theme }) => theme.colors[theme.mode].textSecondary};
    }

    .date {
      font-family: var(--font-mono);
      font-size: 0.78rem;
      font-variant-numeric: tabular-nums;
      color: ${({ theme }) => theme.colors[theme.mode].textMuted};
    }
  }

  .tldr {
    margin: 0 0 16px;
    max-width: 68ch;
    font-family: var(--font-sans);
    font-size: clamp(0.98rem, 1.8vw, 1.06rem);
    line-height: 1.6;
    font-weight: 400;
    color: ${({ theme }) => theme.colors[theme.mode].textSecondary};
    text-wrap: pretty;
  }
`

const StyledFigure = styled.figure`
  margin: 8px 0 36px;
  padding: 20px;
  background: #ffffff;
  border: 1px solid ${({ theme }) => theme.colors[theme.mode].border};
  border-radius: 6px;
  display: flex;
  justify-content: center;
  align-items: center;

  img {
    display: block;
    width: 100%;
    height: auto;
    max-height: 440px;
    object-fit: contain;
  }

  @media (max-width: 768px) {
    padding: 12px;
    margin: 0 0 28px;

    img {
      max-height: 260px;
    }
  }
`

const StyledLinks = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 20px 0 32px;
  flex-wrap: wrap;

  > a,
  > button.bib-btn,
  > .share-wrapper > button.share-btn {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    padding: 7px 13px;
    background-color: ${({ theme }) => theme.colors[theme.mode].surface};
    border: 1px solid ${({ theme }) => theme.colors[theme.mode].border};
    border-radius: 5px;
    color: ${({ theme }) => theme.colors[theme.mode].text};
    font-family: var(--font-sans);
    font-size: 0.82rem;
    font-weight: 500;
    text-decoration: none;
    transition: var(--transition);
    cursor: pointer;

    &:hover {
      border-color: ${({ theme }) => theme.colors[theme.mode].accent};
      color: ${({ theme }) => theme.colors[theme.mode].accent};
      background-color: ${({ theme }) => theme.colors[theme.mode].accentSoft};
    }

    &:after {
      display: none;
    }

    svg {
      width: 15px;
      height: 15px;
      opacity: 0.8;
    }

    svg.icon-arxiv {
      width: 26px;
      height: 12px;
    }
  }

  > button.bib-btn.copied {
    background-color: ${({ theme }) => theme.colors[theme.mode].accent};
    border-color: ${({ theme }) => theme.colors[theme.mode].accent};
    color: ${({ theme }) => (theme.mode === "light" ? "#ffffff" : "#0f1115")};
  }

  .share-wrapper {
    position: relative;
    display: inline-block;
  }

  .share-menu {
    position: absolute;
    top: calc(100% + 6px);
    right: 0;
    background: ${({ theme }) => theme.colors[theme.mode].surface};
    border: 1px solid ${({ theme }) => theme.colors[theme.mode].border};
    border-radius: 6px;
    padding: 6px;
    display: grid;
    gap: 2px;
    min-width: 184px;
    z-index: 10;
    box-shadow: ${({ theme }) =>
      theme.mode === "light"
        ? "0 8px 24px rgba(15, 23, 42, 0.1)"
        : "0 10px 28px rgba(0, 0, 0, 0.45)"};

    a,
    button {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      width: 100%;
      border: none;
      border-radius: 4px;
      padding: 8px 12px;
      background: transparent;
      color: ${({ theme }) => theme.colors[theme.mode].text};
      font-family: var(--font-sans);
      font-size: 0.84rem;
      font-weight: 400;
      text-align: left;
      text-decoration: none;
      cursor: pointer;
      transition: background-color 0.12s ease, color 0.12s ease;

      svg {
        width: 15px;
        height: 15px;
        opacity: 0.75;
      }

      &:after {
        display: none;
      }

      &:hover {
        background: ${({ theme }) =>
          theme.colors[theme.mode].backgroundSecondary};
        color: ${({ theme }) => theme.colors[theme.mode].accent};
        transform: none;
      }
    }
  }

  @media (max-width: 480px) {
    gap: 6px;

    > a,
    > button.bib-btn,
    > .share-wrapper > button.share-btn {
      padding: 6px 10px;
      gap: 5px;
      font-size: 0.78rem;
    }
  }
`

const StyledAbstract = styled.div`
  margin: 40px 0;

  h2 {
    font-family: var(--font-sans);
    font-size: 1.2rem;
    margin: 0 0 14px;
    padding-bottom: 10px;
    border-bottom: 1px solid ${({ theme }) => theme.colors[theme.mode].border};
    color: ${({ theme }) => theme.colors[theme.mode].text};
    font-weight: 600;
    letter-spacing: -0.015em;
  }

  p {
    font-size: 0.96rem;
    line-height: 1.75;
    color: ${({ theme }) => theme.colors[theme.mode].textSecondary};
    background: ${({ theme }) => theme.colors[theme.mode].backgroundSecondary};
    border: 1px solid ${({ theme }) => theme.colors[theme.mode].borderSubtle};
    border-radius: 6px;
    padding: 18px 22px;
    text-align: left;
    margin: 0;
  }

  @media (max-width: 768px) {
    margin: 28px 0;

    p {
      font-size: 0.93rem;
      padding: 14px 16px;
    }
  }
`

const StyledBody = styled.div`
  margin: 32px 0;
  color: ${({ theme }) => theme.colors[theme.mode].textSecondary};
  font-size: 0.96rem;
  line-height: 1.75;

  h2,
  h3 {
    font-family: var(--font-sans);
    font-weight: 600;
    letter-spacing: -0.015em;
    color: ${({ theme }) => theme.colors[theme.mode].text};
  }

  h2 {
    font-size: 1.2rem;
    margin: 28px 0 12px;
    padding-bottom: 8px;
    border-bottom: 1px solid ${({ theme }) => theme.colors[theme.mode].border};
  }

  h3 {
    font-size: 1.04rem;
    margin: 20px 0 8px;
  }

  code {
    font-family: var(--font-mono);
    font-size: 0.84em;
    background: ${({ theme }) => theme.colors[theme.mode].backgroundSecondary};
    padding: 2px 5px;
    border-radius: 4px;
  }

  pre {
    background: ${({ theme }) => theme.colors[theme.mode].backgroundSecondary};
    border: 1px solid ${({ theme }) => theme.colors[theme.mode].border};
    border-radius: 6px;
    padding: 16px 18px;
    overflow-x: auto;

    code {
      background: transparent;
      padding: 0;
      font-size: 12px;
    }
  }
`

const StyledRelated = styled.nav`
  margin: 48px 0 0;
  padding-top: 28px;
  border-top: 1px solid ${({ theme }) => theme.colors[theme.mode].border};

  h2 {
    font-family: var(--font-sans);
    font-size: 1.2rem;
    margin: 0 0 16px;
    color: ${({ theme }) => theme.colors[theme.mode].text};
    font-weight: 600;
    letter-spacing: -0.015em;
  }

  ul {
    list-style: none;
    margin: 0 0 22px;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 0;
  }

  li {
    min-width: 0;
    padding: 12px 0;
    border-bottom: 1px solid
      ${({ theme }) => theme.colors[theme.mode].borderSubtle};

    &:first-child {
      padding-top: 0;
    }

    &:last-child {
      border-bottom: none;
    }
  }

  li a {
    font-family: var(--font-sans);
    font-size: 0.98rem;
    line-height: 1.4;
    color: ${({ theme }) => theme.colors[theme.mode].text};
    font-weight: 600;
    letter-spacing: -0.01em;
    text-decoration: none;

    &:hover {
      color: ${({ theme }) => theme.colors[theme.mode].accent};
    }

    &:after {
      display: none;
    }
  }

  li p {
    margin: 4px 0 0;
    font-size: 0.86rem;
    color: ${({ theme }) => theme.colors[theme.mode].textSecondary};
    line-height: 1.55;
  }

  .venue {
    display: inline-block;
    margin-top: 6px;
    font-family: var(--font-sans);
    font-size: 0.74rem;
    font-weight: 500;
    line-height: 1.45;
    padding: 1px 7px;
    border-radius: 4px;
    border: 1px solid ${({ theme }) => theme.colors[theme.mode].border};
    color: ${({ theme }) => theme.colors[theme.mode].textSecondary};

    ${venueTierStyles}
  }

  .related-meta {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 6px;
    margin-top: 6px;

    .venue {
      margin-top: 0;
    }

    .award {
      font-family: var(--font-sans);
      font-size: 0.74rem;
      font-weight: 500;
      color: ${({ theme }) => theme.colors[theme.mode].textSecondary};
    }
  }

  .index-links {
    display: flex;
    flex-wrap: wrap;
    gap: 20px;
    font-family: var(--font-sans);
    font-size: 0.84rem;
    font-weight: 500;

    a {
      color: ${({ theme }) => theme.colors[theme.mode].accent};
      text-decoration: none;

      &:hover {
        text-decoration: underline;
        text-underline-offset: 3px;
      }

      &:after {
        display: none;
      }
    }
  }
`

const StyledBibtex = styled.div`
  margin: 40px 0;

  .citation-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin: 0 0 14px;
    padding-bottom: 10px;
    border-bottom: 1px solid ${({ theme }) => theme.colors[theme.mode].border};
  }

  h2 {
    font-family: var(--font-sans);
    font-size: 1.2rem;
    margin: 0;
    color: ${({ theme }) => theme.colors[theme.mode].text};
    font-weight: 600;
    letter-spacing: -0.015em;
  }

  pre {
    background: ${({ theme }) => theme.colors[theme.mode].backgroundSecondary};
    border-radius: 6px;
    padding: 18px 20px;
    overflow-x: auto;
    border: 1px solid ${({ theme }) => theme.colors[theme.mode].border};
    margin: 0;

    code {
      font-family: var(--font-mono);
      font-size: 12px;
      color: ${({ theme }) => theme.colors[theme.mode].text};
      line-height: 1.65;
    }
  }

  button {
    padding: 5px 11px;
    background-color: ${({ theme }) => theme.colors[theme.mode].surface};
    border: 1px solid ${({ theme }) => theme.colors[theme.mode].border};
    border-radius: 5px;
    color: ${({ theme }) => theme.colors[theme.mode].textSecondary};
    font-family: var(--font-sans);
    font-size: 0.78rem;
    font-weight: 500;
    cursor: pointer;
    transition: var(--transition);

    &:hover,
    &.copied {
      border-color: ${({ theme }) => theme.colors[theme.mode].accent};
      color: ${({ theme }) => theme.colors[theme.mode].accent};
      background-color: ${({ theme }) => theme.colors[theme.mode].accentSoft};
    }
  }

  @media (max-width: 768px) {
    margin: 28px 0;

    pre {
      padding: 14px 16px;

      code {
        font-size: 12px;
      }
    }
  }
`

const StyledSlides = styled.div`
  margin: 40px 0;

  h2 {
    font-family: var(--font-sans);
    font-size: 1.2rem;
    margin: 0 0 14px;
    padding-bottom: 10px;
    border-bottom: 1px solid ${({ theme }) => theme.colors[theme.mode].border};
    color: ${({ theme }) => theme.colors[theme.mode].text};
    font-weight: 600;
    letter-spacing: -0.015em;
  }

  .embed {
    width: 100%;
    height: 600px;
    border: 1px solid ${({ theme }) => theme.colors[theme.mode].border};
    border-radius: 6px;
    background: ${({ theme }) => theme.colors[theme.mode].backgroundSecondary};
  }

  .viewer {
    border-radius: 6px;
    outline: none;

    &:focus-visible .frame {
      box-shadow: 0 0 0 2px ${({ theme }) => theme.colors[theme.mode].accent};
    }
  }

  .frame {
    aspect-ratio: 16 / 9;
    overflow: hidden;
    border-radius: 6px;
    border: 1px solid ${({ theme }) => theme.colors[theme.mode].border};
    background: #ffffff;

    img {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: contain;
    }
  }

  .controls {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-top: 12px;
    font-family: var(--font-sans);
    font-size: 0.82rem;
    color: ${({ theme }) => theme.colors[theme.mode].textSecondary};

    button {
      min-width: 40px;
      min-height: 34px;
      border-radius: 5px;
      border: 1px solid ${({ theme }) => theme.colors[theme.mode].border};
      background: ${({ theme }) => theme.colors[theme.mode].surface};
      color: ${({ theme }) => theme.colors[theme.mode].text};
      font-family: var(--font-sans);
      font-size: 0.95rem;
      cursor: pointer;

      &:disabled {
        opacity: 0.35;
        cursor: default;
      }

      &:not(:disabled):hover {
        border-color: ${({ theme }) => theme.colors[theme.mode].accent};
        color: ${({ theme }) => theme.colors[theme.mode].accent};
      }
    }

    .count {
      font-family: var(--font-mono);
      font-size: 0.78rem;
      font-variant-numeric: tabular-nums;
      min-width: 4.5em;
      text-align: center;
    }

    .pdf {
      margin-left: auto;
      font-weight: 500;
      color: ${({ theme }) => theme.colors[theme.mode].accent};
    }
  }

  .fallback {
    margin-top: 12px;
    font-family: var(--font-sans);
    font-size: var(--fz-sm);
    color: ${({ theme }) => theme.colors[theme.mode].textSecondary};

    a {
      color: ${({ theme }) => theme.colors[theme.mode].accent};
    }
  }

  @media (max-width: 768px) {
    margin: 28px 0;

    .embed {
      height: 400px;
    }
  }
`

const SLIDE_SIZES = "(max-width: 767px) calc(100vw - 74px), 780px"
const FIGURE_SIZES = "(max-width: 767px) calc(100vw - 98px), 740px"

const SlideViewer = ({ pages, title, pdfHref }) => {
  const [index, setIndex] = useState(0)
  const count = pages.length
  const go = step => setIndex(i => Math.min(count - 1, Math.max(0, i + step)))

  useEffect(() => {
    if (index + 1 < count) {
      const img = new Image()
      img.sizes = SLIDE_SIZES
      img.srcset = `${withPrefix(
        pages[index + 1].replace(/\.webp$/, "-600.webp")
      )} 600w, ${withPrefix(pages[index + 1])} 1200w`
    }
  }, [index, count, pages])

  const onKeyDown = e => {
    if (e.key === "ArrowRight") {
      e.preventDefault()
      go(1)
    } else if (e.key === "ArrowLeft") {
      e.preventDefault()
      go(-1)
    }
  }

  return (
    <div
      className="viewer"
      role="region"
      aria-roledescription="slide deck"
      aria-label={`Slides for ${title}`}
      tabIndex={0}
      onKeyDown={onKeyDown}
    >
      <div className="frame">
        <img
          src={withPrefix(pages[index])}
          srcSet={`${withPrefix(
            pages[index].replace(/\.webp$/, "-600.webp")
          )} 600w, ${withPrefix(pages[index])} 1200w`}
          sizes={SLIDE_SIZES}
          alt={`Slide ${index + 1} of ${count}`}
          width="1200"
          height="675"
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="controls">
        <button
          type="button"
          onClick={() => go(-1)}
          disabled={index === 0}
          aria-label="Previous slide"
        >
          ←
        </button>
        <span className="count" aria-live="polite">
          {index + 1} / {count}
        </span>
        <button
          type="button"
          onClick={() => go(1)}
          disabled={index === count - 1}
          aria-label="Next slide"
        >
          →
        </button>
        <a
          className="pdf"
          href={pdfHref}
          target="_blank"
          rel="noopener noreferrer"
        >
          PDF ↗
        </a>
      </div>
    </div>
  )
}

SlideViewer.propTypes = {
  pages: PropTypes.arrayOf(PropTypes.string).isRequired,
  title: PropTypes.string,
  pdfHref: PropTypes.string.isRequired,
}

const paperMeta = data => {
  const { frontmatter } = data.markdownRemark
  const { siteUrl } = data.site.siteMetadata
  const { authors, date, venue, abstract, arxiv, paperurl, pdf, slug, tldr } =
    frontmatter
  const pageSlug = (slug || "").split("/").filter(Boolean).pop()
  const ogImage = pageSlug ? `${siteUrl}/og/${pageSlug}.png` : null
  const tier = venueTier(venue)
  const summary = tldr || (abstract ? abstract.substring(0, 200) : null)

  const authorList = authors ? authors.split(",").map(a => a.trim()) : []
  const arxivId = arxiv ? arxiv.match(/(\d{4}\.\d{4,5})/)?.[1] : null

  const publicationDate = parsePubDate(date) || new Date(0)
  const citationDate = formatCitationDate(date)
  const displayDate = formatPubMonthYear(date)

  const isPublishedVenue = venue && tier !== "tier-pre"
  const paperUrlAbs =
    paperurl && paperurl.startsWith("/") ? `${siteUrl}${paperurl}` : paperurl
  const sitePdfPath =
    pdf ||
    (paperurl && paperurl.startsWith("/") && /\.pdf($|\?)/i.test(paperurl)
      ? paperurl
      : null)
  const localPdf = sitePdfPath ? `${siteUrl}${sitePdfPath}` : null
  const pdfUrl = localPdf
    ? localPdf
    : arxivId
    ? `https://arxiv.org/pdf/${arxivId}`
    : paperurl && /\.pdf($|\?)/i.test(paperurl)
    ? paperurl
    : null

  return {
    pageSlug,
    ogImage,
    tier,
    summary,
    authorList,
    arxivId,
    publicationDate,
    citationDate,
    displayDate,
    isPublishedVenue,
    paperUrlAbs,
    pdfUrl,
    sitePdfPath,
  }
}

const PublicationTemplate = ({ data, location }) => {
  const { frontmatter, html, fields } = data.markdownRemark
  const teaserInfo = (fields && fields.teaser) || {}
  const { siteUrl } = data.site.siteMetadata
  const slidePages = (fields && fields.slidePages) || []
  const allPubs = (data.allMarkdownRemark && data.allMarkdownRemark.nodes) || []
  const {
    title,
    authors,
    date,
    venue,
    abstract,
    bibtex,
    arxiv,
    googlescholar,
    semanticscholar,
    paperurl,
    code,
    slug,
    slides,
    tags,
    teaser,
    tldr,
  } = frontmatter

  const TAG_WEIGHTS = {
    safety: 4,
    security: 4,
    alignment: 4,
    "self-play": 3,
    "formal-methods": 3,
    "game-theory": 3,
    "program-synthesis": 3,
    "inference-time": 3,
    multimodal: 3,
    retrieval: 3,
    medical: 3,
    interpretability: 3,
    distillation: 3,
    pretraining: 3,
    survey: 3,
    agents: 2,
    rl: 2,
    "post-training": 2,
    robustness: 2,
    evaluation: 1,
    reasoning: 1,
  }
  const myTags = new Set(tags || [])
  const related = allPubs
    .map(n => n.frontmatter)
    .filter(f => f.slug && f.slug !== slug)
    .map(f => ({
      ...f,
      score: (f.tags || []).reduce(
        (sum, t) => sum + (myTags.has(t) ? TAG_WEIGHTS[t] || 2 : 0),
        0
      ),
    }))
    .filter(f => f.score >= 2)
    .sort(
      (a, b) =>
        b.score - a.score || String(b.date).localeCompare(String(a.date))
    )
    .slice(0, 4)

  const { tier, sitePdfPath, paperUrlAbs } = paperMeta(data)
  const venueDisplay = formatVenueDisplay(venue)
  const displayDateLabel = formatPubDateLabel(date, venue)
  const shareUrl = arxiv || paperUrlAbs || `${siteUrl}${slug}`

  const [bibCopied, setBibCopied] = useState(false)
  const [linkCopied, setLinkCopied] = useState(false)

  const copyBibtex = () => {
    if (!bibtex || typeof navigator === "undefined" || !navigator.clipboard) {
      return
    }
    navigator.clipboard
      .writeText(bibtex)
      .then(() => {
        setBibCopied(true)
        setTimeout(() => setBibCopied(false), 1600)
      })
      .catch(() => {})
  }

  const [shareOpen, setShareOpen] = useState(false)
  const shareRef = useRef(null)

  useOnClickOutside(shareRef, () => setShareOpen(false))
  useEffect(() => {
    const onKey = e => {
      if (e.key === "Escape") setShareOpen(false)
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [])

  const getSlidesEmbed = () => {
    if (!slides) return null
    const isAbsolute = /^https?:\/\//i.test(slides)
    const baseOrigin =
      typeof window !== "undefined" && window.location
        ? window.location.origin
        : siteUrl
    const slidesPath = isAbsolute ? slides : withPrefix(slides)
    const absoluteUrl = isAbsolute ? slides : `${baseOrigin}${slidesPath}`
    const lower = slides.toLowerCase()
    const isPdf = lower.endsWith(".pdf")
    const isPpt = [".ppt", ".pptx", ".pwpt"].some(ext => lower.endsWith(ext))

    if (isPdf && slidePages.length > 0) {
      return (
        <SlideViewer pages={slidePages} title={title} pdfHref={slidesPath} />
      )
    }

    if (isPdf) {
      return (
        <>
          <iframe
            className="embed"
            src={`${slidesPath}#view=FitH`}
            title={`Slides for ${title}`}
            loading="lazy"
          />
          <p className="fallback">
            <a href={slidesPath} target="_blank" rel="noopener noreferrer">
              Open the slides (PDF) in a new tab
            </a>
          </p>
        </>
      )
    }

    if (isPpt) {
      const officeSrc = `https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(
        absoluteUrl
      )}`
      return (
        <>
          <iframe title="Slides" className="embed" src={officeSrc} />
          <p className="fallback">
            Having trouble? <a href={slidesPath}>Download slides</a>
          </p>
        </>
      )
    }

    return (
      <p className="fallback">
        Slide preview unsupported. <a href={slidesPath}>Download file</a>
      </p>
    )
  }

  const renderAuthors = authorsStr => {
    if (!authorsStr) return null
    const names = authorsStr
      .split(",")
      .map(n => n.trim())
      .filter(Boolean)

    return names.map((name, idx) => {
      const key = canonicalKey(name)
      const url = collaboratorLinks[key]
      const isMe = /jacob\s+dineen/i.test(name)
      const content = isMe ? (
        <span className="me">{name}</span>
      ) : url ? (
        <a href={url} target="_blank" rel="noopener noreferrer">
          {name}
        </a>
      ) : (
        <span>{name}</span>
      )
      return (
        <span key={`${key}-${idx}`}>
          {content}
          {idx < names.length - 1 ? ", " : null}
        </span>
      )
    })
  }

  return (
    <Layout location={location}>
      <ReadingProgress />

      <StyledPublicationContainer>
        <span className="breadcrumb">
          <span className="arrow">&larr;</span>
          <Link to="/publications">All publications</Link>
        </span>

        <StyledPublicationHeader>
          <h1
            style={{
              viewTransitionName: slug
                ? `pub-title-${slug.replace(/\W+/g, "-")}`
                : undefined,
            }}
          >
            {title}
          </h1>
          {tldr && <p className="tldr">{tldr}</p>}
          <p className="authors">{renderAuthors(authors)}</p>
          {(venue || date) && (
            <div className="meta">
              {venueDisplay.label && (
                <span className={`venue ${tier}`}>{venueDisplay.label}</span>
              )}
              {venueDisplay.award && (
                <span className="award">· {venueDisplay.award}</span>
              )}
              {displayDateLabel && (
                <span className="date">{displayDateLabel}</span>
              )}
            </div>
          )}
        </StyledPublicationHeader>

        <StyledLinks>
          {arxiv && (
            <a
              href={arxiv}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`arXiv — ${title}`}
            >
              <Icon name="Arxiv" />
              arXiv
            </a>
          )}
          {arxiv && (
            <a
              href={arxiv.replace(
                /^https?:\/\/(www\.)?arxiv\.org\b/,
                "https://www.alphaxiv.org"
              )}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`alphaXiv — ${title}`}
            >
              <Icon name="Alphaxiv" />
              alphaXiv
            </a>
          )}
          {googlescholar && (
            <a
              href={googlescholar}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Google Scholar — ${title}`}
            >
              <Icon name="GScholar" />
              Google Scholar
            </a>
          )}
          {semanticscholar && (
            <a
              href={semanticscholar}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Semantic Scholar — ${title}`}
            >
              <Icon name="SemanticScholar" />
              Semantic Scholar
            </a>
          )}
          {sitePdfPath && (
            <a
              href={sitePdfPath}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`PDF — ${title}`}
            >
              <Icon name="External" />
              PDF
            </a>
          )}
          {paperurl &&
            paperurl !== sitePdfPath &&
            (!/arxiv\.org/.test(paperurl) || !arxiv) && (
              <a
                href={paperurl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${sitePdfPath ? "Publisher" : "PDF"} — ${title}`}
              >
                <Icon name="External" />
                {sitePdfPath ? "Publisher" : "PDF"}
              </a>
            )}
          {code && (
            <a
              href={code}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Code — ${title}`}
            >
              <Icon name="GitHub" />
              Code
            </a>
          )}
          {slides && (
            <a
              href={withPrefix(slides)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Slides — ${title}`}
            >
              <Icon name="Slides" />
              Slides
            </a>
          )}
          {slug && (
            <div className="share-wrapper" ref={shareRef}>
              <button
                type="button"
                className="share-btn"
                aria-haspopup="menu"
                aria-expanded={shareOpen}
                onClick={e => {
                  e.stopPropagation()
                  setShareOpen(prev => !prev)
                }}
              >
                <Icon name="Share" /> Share
              </button>
              <div
                className="share-menu"
                role="menu"
                style={{ display: shareOpen ? "grid" : "none" }}
              >
                <a
                  href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(
                    `${title}${venue ? " — " + venue : ""}`
                  )}&url=${encodeURIComponent(shareUrl)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  role="menuitem"
                >
                  <Icon name="Twitter" /> Share on X
                </a>
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
                    shareUrl
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  role="menuitem"
                >
                  <Icon name="Linkedin" /> Share on LinkedIn
                </a>
                <button
                  type="button"
                  onClick={() => {
                    if (
                      typeof navigator !== "undefined" &&
                      navigator.clipboard
                    ) {
                      navigator.clipboard
                        .writeText(shareUrl)
                        .then(() => {
                          setLinkCopied(true)
                          setTimeout(() => {
                            setLinkCopied(false)
                            setShareOpen(false)
                          }, 1100)
                        })
                        .catch(() => {})
                    }
                  }}
                  role="menuitem"
                  aria-label="Copy link"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                  </svg>
                  {linkCopied ? "Copied ✓" : "Copy link"}
                </button>
              </div>
            </div>
          )}
        </StyledLinks>

        {teaser && (
          <StyledFigure>
            <img
              src={withPrefix(teaser)}
              srcSet={
                teaserInfo.small
                  ? [
                      `${withPrefix(teaserInfo.small)} 560w`,
                      teaserInfo.medium &&
                        `${withPrefix(teaserInfo.medium)} 820w`,
                      `${withPrefix(teaser)} ${teaserInfo.width}w`,
                    ]
                      .filter(Boolean)
                      .join(", ")
                  : undefined
              }
              sizes={FIGURE_SIZES}
              width={teaserInfo.width}
              height={teaserInfo.height}
              alt={`Overview figure for ${title}`}
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
          </StyledFigure>
        )}

        {slides && (
          <StyledSlides>
            <h2>Slides</h2>
            {getSlidesEmbed()}
          </StyledSlides>
        )}

        {abstract && (
          <StyledAbstract>
            <h2>Abstract</h2>
            <p>{abstract}</p>
          </StyledAbstract>
        )}

        {html && <StyledBody dangerouslySetInnerHTML={{ __html: html }} />}

        {bibtex && (
          <StyledBibtex id="citation">
            <div className="citation-header">
              <h2>Citation</h2>
              <button
                type="button"
                className={bibCopied ? "copied" : undefined}
                onClick={copyBibtex}
                aria-live="polite"
              >
                {bibCopied ? "Copied ✓" : "Copy BibTeX"}
              </button>
            </div>
            <pre>
              <code>{bibtex}</code>
            </pre>
          </StyledBibtex>
        )}

        <StyledRelated aria-label="Related papers and navigation">
          {related.length > 0 && (
            <>
              <h2>Related papers</h2>
              <ul>
                {related.map(r => {
                  const rv = formatVenueDisplay(r.venue)
                  return (
                    <li key={r.slug}>
                      <Link to={r.slug}>{r.title}</Link>
                      {rv.label && (
                        <div className="related-meta">
                          <span className={`venue ${venueTier(r.venue)}`}>
                            {rv.label}
                          </span>
                          {rv.award && (
                            <span className="award">· {rv.award}</span>
                          )}
                        </div>
                      )}
                      {r.tldr && <p>{r.tldr}</p>}
                    </li>
                  )
                })}
              </ul>
            </>
          )}
          <p className="index-links">
            <Link to="/publications">All publications</Link>
            <Link to="/collaborators">Collaborators</Link>
          </p>
        </StyledRelated>
      </StyledPublicationContainer>
    </Layout>
  )
}

export default PublicationTemplate

export const Head = ({ data, location }) => {
  const { frontmatter } = data.markdownRemark
  const { siteUrl } = data.site.siteMetadata
  const {
    title,
    venue,
    abstract,
    arxiv,
    googlescholar,
    semanticscholar,
    paperurl,
    slug,
    tags,
  } = frontmatter
  const {
    ogImage,
    summary,
    authorList,
    arxivId,
    publicationDate,
    citationDate,
    isPublishedVenue,
    paperUrlAbs,
    pdfUrl,
  } = paperMeta(data)

  return (
    <Seo
      title={title}
      description={summary}
      image={ogImage}
      ogType="article"
      pathname={location.pathname}
    >
      {/* Google Scholar Meta Tags */}
      <meta name="citation_title" content={title} />
      {authorList.map((author, i) => (
        <meta key={i} name="citation_author" content={author} />
      ))}
      <meta name="citation_publication_date" content={citationDate} />
      {isPublishedVenue && (
        <meta name="citation_conference_title" content={venue} />
      )}
      {arxivId && <meta name="citation_arxiv_id" content={arxivId} />}
      {pdfUrl && <meta name="citation_pdf_url" content={pdfUrl} />}
      {slug && (
        <meta name="citation_abstract_html_url" content={`${siteUrl}${slug}`} />
      )}

      {/* Open Graph */}
      {ogImage && <meta property="og:image:width" content="1200" />}
      {ogImage && <meta property="og:image:height" content="630" />}
      {ogImage && <meta property="og:image:alt" content={title} />}
      <meta
        property="article:published_time"
        content={publicationDate.toISOString()}
      />
      {authorList.map((author, i) => (
        <meta
          key={`og-author-${i}`}
          property="article:author"
          content={author}
        />
      ))}
      {(tags || []).map((t, i) => (
        <meta key={`og-tag-${i}`} property="article:tag" content={t} />
      ))}

      {/* Schema.org Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ScholarlyArticle",
          headline: title,
          name: title,
          author: authorList.map(name => {
            const isMe = /jacob\s+dineen/i.test(name)
            const url = isMe
              ? `${siteUrl}/`
              : collaboratorLinks[canonicalKey(name)]
            return { "@type": "Person", name, ...(url && { url }) }
          }),
          ...(ogImage && { image: ogImage }),
          datePublished: publicationDate.toISOString(),
          inLanguage: "en",
          ...(venue && {
            publisher: { "@type": "Organization", name: venue },
          }),
          ...(abstract && { abstract }),
          ...(tags && tags.length > 0 && { keywords: tags }),
          url: `${siteUrl}${slug}`,
          mainEntityOfPage: `${siteUrl}${slug}`,
          ...((arxiv || semanticscholar || googlescholar || paperurl) && {
            sameAs: [arxiv, semanticscholar, googlescholar, paperUrlAbs].filter(
              Boolean
            ),
          }),
          ...(arxivId && {
            identifier: {
              "@type": "PropertyValue",
              propertyID: "arXiv",
              value: arxivId,
            },
          }),
        })}
      </script>
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Jacob Dineen",
              item: `${siteUrl}/`,
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Publications",
              item: `${siteUrl}/publications`,
            },
            {
              "@type": "ListItem",
              position: 3,
              name: title,
              item: `${siteUrl}${slug}`,
            },
          ],
        })}
      </script>
    </Seo>
  )
}

Head.propTypes = {
  data: PropTypes.object.isRequired,
  location: PropTypes.object.isRequired,
}

PublicationTemplate.propTypes = {
  data: PropTypes.object,
  location: PropTypes.object,
}

export const pageQuery = graphql`
  query ($path: String!) {
    site {
      siteMetadata {
        siteUrl
      }
    }
    allMarkdownRemark(
      filter: { fileAbsolutePath: { regex: "/content/publications/" } }
      sort: { frontmatter: { date: DESC } }
    ) {
      nodes {
        frontmatter {
          title
          slug
          date
          venue
          tags
          tldr
        }
      }
    }
    markdownRemark(frontmatter: { slug: { eq: $path } }) {
      html
      fields {
        slidePages
        teaser {
          width
          height
          small
          medium
        }
      }
      frontmatter {
        title
        slug
        authors
        date
        venue
        abstract
        bibtex
        arxiv
        googlescholar
        semanticscholar
        paperurl
        pdf
        code
        slides
        tags
        teaser
        tldr
      }
    }
  }
`
