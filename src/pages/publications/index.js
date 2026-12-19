import React, { useMemo, useState, useEffect } from "react"
import { graphql, Link, withPrefix } from "gatsby"
import TransitionLink from "@utils/TransitionLink"
import collaboratorLinks from "@utils/collaboratorLinks"
import { canonicalKey } from "@utils/normalizeAuthor"
import { getPubYear, formatPubMonthYear } from "@utils/formatDate"
import PropTypes from "prop-types"
import styled from "styled-components"
import { Layout, Seo } from "@components"
import { Icon } from "@components/icons"
import venueTier from "@utils/venueTier"
import venueTierStyles from "@styles/venueTierStyles"

const StyledPageContainer = styled.div`
  width: 100%;
  max-width: 820px;
  margin: 0 auto;
  padding: 0 0 48px;

  header {
    margin-bottom: 24px;
    padding-bottom: 18px;
    border-bottom: 1px solid ${({ theme }) => theme.colors[theme.mode].border};

    h1 {
      font-family: var(--font-sans);
      font-size: clamp(1.75rem, 3.5vw, 2.15rem);
      font-weight: 600;
      letter-spacing: -0.02em;
      line-height: 1.2;
      color: ${({ theme }) => theme.colors[theme.mode].text};
      margin: 0 0 8px;
    }

    .subtitle {
      color: ${({ theme }) => theme.colors[theme.mode].textSecondary};
      font-size: 0.94rem;
      font-weight: 400;
      line-height: 1.55;
      margin: 0;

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
  }
`

const StyledFilters = styled.div`
  display: grid;
  grid-template-columns: 1fr 128px 168px;
  gap: 8px;
  margin: 0 0 24px 0;

  @media (max-width: 680px) {
    grid-template-columns: minmax(0, 1fr);
  }

  input[type="search"],
  select {
    width: 100%;
    min-width: 0;
    background: ${({ theme }) => theme.colors[theme.mode].surface};
    color: ${({ theme }) => theme.colors[theme.mode].text};
    border: 1px solid ${({ theme }) => theme.colors[theme.mode].border};
    border-radius: 5px;
    padding: 8px 11px;
    font-size: 0.85rem;
    font-family: var(--font-sans);
    outline: none;
    transition: border-color 0.15s ease, box-shadow 0.15s ease;

    &:focus {
      border-color: ${({ theme }) => theme.colors[theme.mode].accent};
      box-shadow: 0 0 0 2px
        ${({ theme }) => theme.colors[theme.mode].accentSoft};
    }

    &::placeholder {
      color: ${({ theme }) => theme.colors[theme.mode].textMuted};
    }
  }

  select {
    cursor: pointer;
  }
`

const StyledPublicationsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0;
`

const EmptyState = styled.div`
  padding: 32px 0;
  color: ${({ theme }) => theme.colors[theme.mode].textSecondary};
  font-size: 0.92rem;
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;

  button {
    background: ${({ theme }) => theme.colors[theme.mode].surface};
    border: 1px solid ${({ theme }) => theme.colors[theme.mode].border};
    border-radius: 5px;
    padding: 6px 12px;
    font-family: var(--font-sans);
    font-size: 0.82rem;
    font-weight: 500;
    color: ${({ theme }) => theme.colors[theme.mode].accent};
    cursor: pointer;
    transition: border-color 0.15s ease, background-color 0.15s ease;

    &:hover {
      border-color: ${({ theme }) => theme.colors[theme.mode].accent};
      background: ${({ theme }) => theme.colors[theme.mode].accentSoft};
    }
  }
`

const StyledPublication = styled.article`
  padding: 20px 0;
  border-bottom: 1px solid
    ${({ theme }) => theme.colors[theme.mode].borderSubtle};

  &:first-child {
    padding-top: 4px;
  }

  &:last-child {
    border-bottom: none;
  }

  h2 {
    font-family: var(--font-sans);
    font-size: 1.06rem;
    font-weight: 600;
    margin: 0 0 6px;
    letter-spacing: -0.015em;
    line-height: 1.38;

    a {
      color: ${({ theme }) => theme.colors[theme.mode].text};
      text-decoration: none;

      &:hover {
        color: ${({ theme }) => theme.colors[theme.mode].accent};
      }

      &:after {
        display: none;
      }
    }
  }

  .authors {
    color: ${({ theme }) => theme.colors[theme.mode].textSecondary};
    font-size: 0.86rem;
    margin: 0 0 8px;
    line-height: 1.55;

    .me {
      color: ${({ theme }) => theme.colors[theme.mode].text};
      font-weight: 600;
    }

    a {
      display: inline;
      color: inherit;
      text-decoration: none;
      border-bottom: 1px dotted transparent;

      &:after {
        display: none;
      }

      &:hover {
        color: ${({ theme }) => theme.colors[theme.mode].accent};
        border-bottom-color: ${({ theme }) =>
          theme.colors[theme.mode].accentBorder};
      }
    }
  }

  .meta {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 8px;
    flex-wrap: wrap;

    .venue {
      font-family: var(--font-sans);
      font-size: 0.76rem;
      font-weight: 500;
      color: ${({ theme }) => theme.colors[theme.mode].textSecondary};
      border: 1px solid ${({ theme }) => theme.colors[theme.mode].border};
      padding: 2px 8px;
      border-radius: 4px;

      ${venueTierStyles}
    }

    .date {
      font-family: var(--font-mono);
      font-size: 0.76rem;
      font-variant-numeric: tabular-nums;
      color: ${({ theme }) => theme.colors[theme.mode].textMuted};
    }
  }

  .abstract {
    color: ${({ theme }) => theme.colors[theme.mode].textSecondary};
    font-size: 0.88rem;
    line-height: 1.6;
    margin: 0 0 10px;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .links {
    display: flex;
    align-items: center;
    gap: 6px 14px;
    flex-wrap: wrap;

    .share-wrapper {
      position: relative;
      display: inline-block;
    }

    .share-menu {
      position: absolute;
      top: calc(100% + 4px);
      right: 0;
      background: ${({ theme }) => theme.colors[theme.mode].surface};
      border: 1px solid ${({ theme }) => theme.colors[theme.mode].border};
      border-radius: 6px;
      padding: 6px;
      display: grid;
      gap: 2px;
      min-width: 172px;
      z-index: 10;
      box-shadow: ${({ theme }) =>
        theme.mode === "light"
          ? "0 8px 24px rgba(15, 23, 42, 0.1)"
          : "0 10px 28px rgba(0, 0, 0, 0.45)"};

      a,
      button.share-btn {
        padding: 6px 10px;
        border-radius: 4px;
        justify-content: flex-start;
        color: ${({ theme }) => theme.colors[theme.mode].text};

        &:hover {
          background: ${({ theme }) =>
            theme.colors[theme.mode].backgroundSecondary};
          color: ${({ theme }) => theme.colors[theme.mode].accent};
          border-bottom-color: transparent;
        }
      }
    }

    a {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      min-height: 26px;
      color: ${({ theme }) => theme.colors[theme.mode].textSecondary};
      font-family: var(--font-sans);
      font-size: 0.8125rem;
      font-weight: 500;
      text-decoration: none;
      border-bottom: 1px solid transparent;
      transition: color 0.14s ease, border-color 0.14s ease;

      &:hover {
        color: ${({ theme }) => theme.colors[theme.mode].accent};
        border-bottom-color: ${({ theme }) => theme.colors[theme.mode].accent};
      }

      &:after {
        display: none;
      }

      svg {
        width: 13px;
        height: 13px;
        opacity: 0.78;
      }

      svg.icon-arxiv {
        width: 24px;
        height: 11px;
      }
    }

    button.share-btn {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      min-height: 26px;
      color: ${({ theme }) => theme.colors[theme.mode].textSecondary};
      background: transparent;
      border: none;
      border-bottom: 1px solid transparent;
      padding: 0;
      font-family: var(--font-sans);
      font-size: 0.8125rem;
      font-weight: 500;
      cursor: pointer;
      transition: color 0.14s ease, border-color 0.14s ease;

      &:hover {
        color: ${({ theme }) => theme.colors[theme.mode].accent};
        border-bottom-color: ${({ theme }) => theme.colors[theme.mode].accent};
      }

      svg {
        width: 13px;
        height: 13px;
        opacity: 0.78;
      }

      svg.icon-arxiv {
        width: 24px;
        height: 11px;
      }
    }
  }
`

const PublicationsPage = ({ location, data }) => {
  const publications = data.allMarkdownRemark.edges
  const siteUrl = data.site.siteMetadata.siteUrl

  const [query, setQuery] = useState("")
  const [year, setYear] = useState("All")
  const [venueFilter, setVenueFilter] = useState("All")
  const [openShare, setOpenShare] = useState(null)
  const [copiedSlug, setCopiedSlug] = useState(null)

  useEffect(() => {
    const onClick = e => {
      if (!openShare) return
      const wrapper = e.target.closest?.(".share-wrapper")
      if (!wrapper || wrapper.getAttribute("data-share") !== openShare) {
        setOpenShare(null)
      }
    }
    const onKey = e => {
      if (e.key === "Escape") setOpenShare(null)
    }
    document.addEventListener("click", onClick)
    document.addEventListener("keydown", onKey)
    return () => {
      document.removeEventListener("click", onClick)
      document.removeEventListener("keydown", onKey)
    }
  }, [openShare])

  const years = useMemo(() => {
    const set = new Set()
    publications.forEach(({ node }) => {
      const y = getPubYear(node.frontmatter.date)
      if (y) set.add(y)
    })
    return Array.from(set).sort((a, b) => b - a)
  }, [publications])

  const venues = useMemo(() => {
    const set = new Set()
    publications.forEach(({ node }) => {
      const v = node.frontmatter.venue
      if (v) set.add(v)
    })
    return Array.from(set).sort()
  }, [publications])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return publications.filter(({ node }) => {
      const fm = node.frontmatter
      const y = getPubYear(fm.date)
      const matchesYear = year === "All" || String(y || "") === String(year)
      const matchesVenue = venueFilter === "All" || fm.venue === venueFilter
      const hay = `${fm.title || ""} ${fm.authors || ""} ${
        fm.venue || ""
      }`.toLowerCase()
      const matchesQuery = q === "" || hay.includes(q)
      return matchesYear && matchesVenue && matchesQuery
    })
  }, [publications, query, year, venueFilter])

  const resetFilters = () => {
    setQuery("")
    setYear("All")
    setVenueFilter("All")
  }

  return (
    <Layout location={location}>
      <StyledPageContainer>
        <header>
          <h1>Publications</h1>
          <p className="subtitle">
            {publications.length} research papers and preprints.{" "}
            <Link to="/collaborators">See co-authors</Link>
          </p>
        </header>

        <StyledFilters>
          <input
            type="search"
            placeholder="Search title, authors, venue…"
            value={query}
            onChange={e => setQuery(e.target.value)}
            aria-label="Search publications"
          />
          <select
            value={year}
            onChange={e => setYear(e.target.value)}
            aria-label="Filter by year"
          >
            <option value="All">All years</option>
            {years.map(y => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
          <select
            value={venueFilter}
            onChange={e => setVenueFilter(e.target.value)}
            aria-label="Filter by venue"
          >
            <option value="All">All venues</option>
            {venues.map(v => (
              <option key={v} value={v}>
                {v}
              </option>
            ))}
          </select>
        </StyledFilters>

        {filtered.length === 0 ? (
          <EmptyState>
            <span>No publications match your search.</span>
            <button type="button" onClick={resetFilters}>
              Reset filters
            </button>
          </EmptyState>
        ) : (
          <StyledPublicationsList>
            {filtered.map(({ node }, i) => {
              const { frontmatter } = node
              const {
                title,
                slug,
                authors,
                date,
                venue,
                abstract,
                arxiv,
                googlescholar,
                semanticscholar,
                paperurl,
                code,
                slides,
              } = frontmatter

              const formattedDate = formatPubMonthYear(date)
              const isArxivPdf = paperurl && /arxiv\.org/.test(paperurl)
              const paperUrlAbs =
                paperurl && paperurl.startsWith("/")
                  ? `${siteUrl}${paperurl}`
                  : paperurl
              const shareUrl = arxiv || paperUrlAbs || `${siteUrl}${slug}`
              const shareText = `${title}${venue ? " — " + venue : ""}`
              const xHref = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
                shareText
              )}&url=${encodeURIComponent(shareUrl)}`
              const liHref = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
                shareUrl
              )}`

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
                <StyledPublication key={slug || i}>
                  <h2
                    style={{
                      viewTransitionName: slug
                        ? `pub-title-${slug.replace(/\W+/g, "-")}`
                        : undefined,
                    }}
                  >
                    <TransitionLink to={slug}>{title}</TransitionLink>
                  </h2>
                  <p className="authors">{renderAuthors(authors)}</p>
                  <div className="meta">
                    {venue && (
                      <span className={`venue ${venueTier(venue)}`}>
                        {venue}
                      </span>
                    )}
                    {formattedDate && (
                      <span className="date">{formattedDate}</span>
                    )}
                  </div>
                  {abstract && <p className="abstract">{abstract}</p>}
                  <div className="links">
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
                    {paperurl && (!isArxivPdf || !arxiv) && (
                      <a
                        href={paperurl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`PDF — ${title}`}
                      >
                        <Icon name="External" />
                        PDF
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
                    {googlescholar && (
                      <a
                        href={googlescholar}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Google Scholar — ${title}`}
                      >
                        <Icon name="GScholar" />
                        Scholar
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
                        Semantic
                      </a>
                    )}
                    <div className="share-wrapper" data-share={slug}>
                      <button
                        type="button"
                        className="share-btn"
                        aria-haspopup="menu"
                        aria-expanded={openShare === slug}
                        onClick={e => {
                          e.stopPropagation()
                          setOpenShare(openShare === slug ? null : slug)
                        }}
                      >
                        <Icon name="Share" /> Share
                      </button>
                      {openShare === slug && (
                        <div
                          className="share-menu"
                          role="menu"
                          aria-label={`Share ${title}`}
                        >
                          <a
                            href={xHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            role="menuitem"
                          >
                            <Icon name="Twitter" /> Share on X
                          </a>
                          <a
                            href={liHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            role="menuitem"
                          >
                            <Icon name="Linkedin" /> Share on LinkedIn
                          </a>
                          <button
                            type="button"
                            className="share-btn"
                            onClick={() => {
                              if (
                                typeof navigator !== "undefined" &&
                                navigator.clipboard
                              ) {
                                navigator.clipboard
                                  .writeText(shareUrl)
                                  .then(() => {
                                    setCopiedSlug(slug)
                                    setTimeout(() => {
                                      setCopiedSlug(null)
                                      setOpenShare(null)
                                    }, 1100)
                                  })
                                  .catch(() => {})
                              }
                            }}
                            role="menuitem"
                            aria-label="Copy link"
                          >
                            {copiedSlug === slug ? "Copied ✓" : "Copy link"}
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </StyledPublication>
              )
            })}
          </StyledPublicationsList>
        )}
      </StyledPageContainer>
    </Layout>
  )
}

PublicationsPage.propTypes = {
  location: PropTypes.object.isRequired,
  data: PropTypes.object.isRequired,
}

export default PublicationsPage

export const pageQuery = graphql`
  {
    site {
      siteMetadata {
        siteUrl
      }
    }
    allMarkdownRemark(
      filter: { fileAbsolutePath: { regex: "/content/publications/" } }
      sort: { frontmatter: { date: DESC } }
    ) {
      edges {
        node {
          frontmatter {
            title
            slug
            authors
            date
            venue
            abstract
            arxiv
            googlescholar
            semanticscholar
            paperurl
            code
            slides
          }
        }
      }
    }
  }
`

export const Head = ({ location, data }) => (
  <Seo
    title="Publications"
    description={`All ${data.allMarkdownRemark.edges.length} papers by Jacob Dineen on LLM post-training, reinforcement learning for reasoning, evaluation and AI safety, with abstracts, PDFs and BibTeX.`}
    pathname={location.pathname}
  />
)

Head.propTypes = {
  location: PropTypes.object.isRequired,
  data: PropTypes.object.isRequired,
}
