import React, { useState, useEffect, useRef, useMemo } from "react"
import { useStaticQuery, graphql, withPrefix } from "gatsby"
import TransitionLink from "@utils/TransitionLink"
import styled from "styled-components"
import { usePrefersReducedMotion } from "@hooks"
import EntryListItem from "./EntryListItem"
import StyledText from "./StyledText"
import StyledJobsSection from "./StyledJobsSection"
import StyledTabList from "./StyledTabList"
import PublicationListItem from "./PublicationListItem"
import {
  IconArxiv,
  IconAlphaxiv,
  IconGitHub,
  IconExternal,
  IconChevronRight,
  IconSlides,
} from "@components/icons"
import collaboratorLinks from "@utils/collaboratorLinks"
import { canonicalKey } from "@utils/normalizeAuthor"
import { getPubYear, formatPubMonthYear } from "@utils/formatDate"
import venueTier from "@utils/venueTier"

const thumbSizes = ({ width, height }) => {
  const aspect = width && height ? width / height : 16 / 9
  const phone = Math.round(Math.min(108 * aspect, 340))
  const wide = Math.round(Math.min(134 * aspect, 340))
  return `(max-width: 480px) ${phone}px, ${wide}px`
}

const RESEARCH_THREADS = [
  {
    id: "post-training",
    label: "Post\u2011training & RL",
    blurb: "Reward design, RL fine-tuning, and training-time interventions.",
    tags: ["post-training", "rl"],
  },
  {
    id: "reasoning",
    label: "Reasoning",
    blurb: "Eliciting and supervising multi-step reasoning in LLMs and VLMs.",
    tags: ["reasoning"],
  },
  {
    id: "safety",
    label: "Alignment & safety",
    blurb:
      "Constitutional alignment, covert agent behavior, inference-time control.",
    tags: ["alignment", "safety", "inference-time"],
  },
  {
    id: "evaluation",
    label: "Agents & evaluation",
    blurb: "Benchmarks and protocols for agents, forecasters, and judges.",
    tags: ["agents", "evaluation"],
  },
]

const abstractSnippet = text => {
  if (!text) return ""
  const clean = text.replace(/\s+/g, " ").trim()
  const sentences = clean.match(/[^.!?]+[.!?]+(\s|$)/g) || [clean]
  let out = sentences.slice(0, 2).join("").trim()
  if (out.length > 300) out = `${out.slice(0, 297).replace(/\s+\S*$/, "")}…`
  return out
}

const HeroBlock = styled.header`
  width: 100%;
  margin: 0 0 28px;
  padding-bottom: 0;

  .eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-family: var(--font-mono);
    font-size: 0.68rem;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: ${({ theme }) => theme.colors[theme.mode].textMuted};
    margin: 0 0 14px;

    &::before {
      content: "";
      display: inline-block;
      width: 16px;
      height: 1.5px;
      background: ${({ theme }) => theme.colors[theme.mode].accent};
    }
  }

  .hero-statement {
    font-family: var(--font-serif);
    font-size: clamp(1.65rem, 3vw, 2.25rem);
    font-weight: 500;
    line-height: 1.24;
    letter-spacing: -0.025em;
    color: ${({ theme }) => theme.colors[theme.mode].text};
    margin: 0 0 16px;
    max-width: 24ch;
    font-optical-sizing: auto;
    text-wrap: balance;

    em {
      font-style: italic;
      color: ${({ theme }) => theme.colors[theme.mode].accent};
      font-weight: 400;
    }
  }

  .hero-sub {
    font-family: var(--font-sans);
    font-size: 0.94rem;
    line-height: 1.65;
    color: ${({ theme }) => theme.colors[theme.mode].textSecondary};
    margin: 0;
    max-width: 60ch;

    a {
      color: ${({ theme }) => theme.colors[theme.mode].text};
      text-decoration: underline;
      text-decoration-color: ${({ theme }) =>
        theme.colors[theme.mode].accentBorder};
      text-decoration-thickness: 1px;
      text-underline-offset: 3px;

      &:hover {
        color: ${({ theme }) => theme.colors[theme.mode].accent};
        text-decoration-color: ${({ theme }) =>
          theme.colors[theme.mode].accent};
      }
    }
  }
`

const ResearchMap = styled.nav`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px 28px;
  width: 100%;
  margin: 0 0 40px;

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
    gap: 14px;
  }

  button {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 5px;
    text-align: left;
    padding: 12px 0 4px;
    border: none;
    border-top: 1px solid ${({ theme }) => theme.colors[theme.mode].border};
    background: transparent;
    color: inherit;
    cursor: pointer;
    position: relative;
    transition: border-color 0.16s ease;

    &::before {
      content: "";
      position: absolute;
      top: -1px;
      left: 0;
      width: 0;
      height: 2px;
      background: ${({ theme }) => theme.colors[theme.mode].accent};
      transition: width 0.22s cubic-bezier(0.22, 1, 0.36, 1);
    }

    &:hover::before,
    &.active::before {
      width: 100%;
    }

    &:focus-visible {
      outline: 2px solid ${({ theme }) => theme.colors[theme.mode].accent};
      outline-offset: 4px;
      border-radius: 2px;
    }
  }

  .thread-head {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    width: 100%;
    gap: 8px;
  }

  .thread-label {
    font-family: var(--font-serif);
    font-size: 1rem;
    font-weight: 500;
    letter-spacing: -0.012em;
    line-height: 1.25;
    color: ${({ theme }) => theme.colors[theme.mode].text};
  }

  button:hover .thread-label,
  button.active .thread-label {
    color: ${({ theme }) => theme.colors[theme.mode].accent};
  }

  .thread-count {
    display: inline-flex;
    align-items: center;
    gap: 3px;
    font-family: var(--font-mono);
    font-size: 0.66rem;
    letter-spacing: 0.02em;
    color: ${({ theme }) => theme.colors[theme.mode].textMuted};
    font-variant-numeric: tabular-nums;
    flex-shrink: 0;

    svg {
      width: 10px;
      height: 10px;
      transition: transform 0.15s ease;
    }
  }

  button:hover .thread-count svg {
    transform: translateX(2px);
  }

  button.active .thread-count {
    color: ${({ theme }) => theme.colors[theme.mode].accent};
  }

  .thread-blurb {
    font-size: 0.8rem;
    line-height: 1.5;
    color: ${({ theme }) => theme.colors[theme.mode].textSecondary};
  }
`

const ContentTypeButtonsContainer = styled.div`
  display: flex;
  justify-content: flex-start;
  align-items: center;
  flex-wrap: wrap;
  gap: 24px;
  width: 100%;
  margin: 0 0 32px;
  border-bottom: 1px solid ${({ theme }) => theme.colors[theme.mode].border};

  @media (max-width: 480px) {
    gap: 16px;
  }
`

const ContentTypeButton = styled.button`
  position: relative;
  background: transparent;
  color: ${({ $isActive, theme }) =>
    $isActive
      ? theme.colors[theme.mode].text
      : theme.colors[theme.mode].textMuted};
  border: none;
  border-radius: 0;
  padding: 8px 0 11px;
  font-size: 0.76rem;
  font-family: var(--font-mono);
  font-weight: ${({ $isActive }) => ($isActive ? 500 : 400)};
  letter-spacing: 0.08em;
  text-transform: uppercase;
  transition: color 0.15s ease;
  cursor: ${({ $isActive }) => ($isActive ? "default" : "pointer")};

  &::after {
    content: "";
    position: absolute;
    left: 0;
    right: 0;
    bottom: -1px;
    height: 2px;
    background: ${({ $isActive, theme }) =>
      $isActive ? theme.colors[theme.mode].accent : "transparent"};
    transition: background-color 0.15s ease;
  }

  &:hover:not(:disabled) {
    color: ${({ theme }) => theme.colors[theme.mode].text};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors[theme.mode].accent};
    outline-offset: 4px;
  }
`

const StyledFilters = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 110px 140px 120px;
  gap: 8px;
  margin: 0 0 22px;
  width: 100%;

  > * {
    min-width: 0;
    width: 100%;
    box-sizing: border-box;
  }

  @media (max-width: 1200px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));

    input[type="search"] {
      grid-column: 1 / -1;
    }
  }

  @media (max-width: 560px) {
    grid-template-columns: minmax(0, 1fr);
  }

  input[type="search"],
  select {
    background: ${({ theme }) => theme.colors[theme.mode].surface};
    color: ${({ theme }) => theme.colors[theme.mode].text};
    border: 1px solid ${({ theme }) => theme.colors[theme.mode].border};
    border-radius: 4px;
    padding: 8px 11px;
    font-size: 0.82rem;
    font-family: var(--font-sans);
    outline: none;
    transition: border-color 0.15s ease;

    &:focus {
      border-color: ${({ theme }) => theme.colors[theme.mode].accent};
    }

    &::placeholder {
      color: ${({ theme }) => theme.colors[theme.mode].textMuted};
    }
  }

  select {
    cursor: pointer;
  }
`

const StyledFeaturedSection = styled.section`
  margin: 0 0 44px;
  width: 100%;
  max-width: none;
`

const Subheading = styled.h2`
  scroll-margin-top: 90px;
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px;
  font-family: var(--font-serif);
  font-size: 1.3rem;
  font-weight: 500;
  letter-spacing: -0.02em;
  color: ${({ theme }) => theme.colors[theme.mode].text};
  margin: 0 0 18px;
  padding-bottom: 10px;
  border-bottom: 1px solid ${({ theme }) => theme.colors[theme.mode].border};
  width: 100%;

  .sub-meta {
    font-family: var(--font-mono);
    font-size: 0.68rem;
    font-weight: 400;
    letter-spacing: 0.04em;
    color: ${({ theme }) => theme.colors[theme.mode].textMuted};
  }
`

const FeaturedGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
  width: 100%;

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`

const ActiveFilterBar = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin: -10px 0 18px;

  button {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 3px 9px;
    border-radius: 3px;
    border: 1px solid ${({ theme }) => theme.colors[theme.mode].accentBorder};
    background: ${({ theme }) => theme.colors[theme.mode].accentSoft};
    color: ${({ theme }) => theme.colors[theme.mode].accent};
    font-family: var(--font-mono);
    font-size: 0.68rem;
    cursor: pointer;

    &:hover {
      border-color: ${({ theme }) => theme.colors[theme.mode].accent};
    }
  }
`

const EmptyState = styled.div`
  padding: 28px 0;
  color: ${({ theme }) => theme.colors[theme.mode].textSecondary};
  font-size: 0.88rem;
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;

  button {
    background: transparent;
    border: 1px solid ${({ theme }) => theme.colors[theme.mode].border};
    border-radius: 4px;
    padding: 4px 10px;
    font-family: var(--font-mono);
    font-size: 0.72rem;
    color: ${({ theme }) => theme.colors[theme.mode].accent};
    cursor: pointer;

    &:hover {
      border-color: ${({ theme }) => theme.colors[theme.mode].accent};
    }
  }
`

const ListFooterRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 16px;
  padding-top: 14px;
  border-top: 1px solid ${({ theme }) => theme.colors[theme.mode].borderSubtle};
`

const ShowAllButton = styled.button`
  background: none;
  border: none;
  color: ${({ theme }) => theme.colors[theme.mode].textSecondary};
  font-size: 0.76rem;
  font-family: var(--font-mono);
  cursor: pointer;
  padding: 4px 0;
  transition: color 0.15s ease;

  &:hover {
    color: ${({ theme }) => theme.colors[theme.mode].accent};
  }
`

const PubIndexLink = styled.div`
  font-size: 0.76rem;
  font-family: var(--font-mono);

  a {
    color: ${({ theme }) => theme.colors[theme.mode].accent};
    text-decoration: none;
    border-bottom: 1px solid transparent;
    padding-bottom: 1px;

    &:hover {
      color: ${({ theme }) => theme.colors[theme.mode].accentHover};
      border-bottom-color: currentColor;
    }
  }
`

const Experience = () => {
  const data = useStaticQuery(graphql`
    query {
      jobs: allMarkdownRemark(
        filter: { fileAbsolutePath: { regex: "/content/jobs/" } }
        sort: { frontmatter: { date: DESC } }
      ) {
        edges {
          node {
            frontmatter {
              title
              company
              range
              technologies {
                name
              }
            }
            html
          }
        }
      }
      publications: allMarkdownRemark(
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
              arxiv
              googlescholar
              semanticscholar
              paperurl
              code
              slides
              abstract
              bibtex
              tags
              teaser
              featured
              technologies {
                name
              }
            }
            html
            fields {
              teaser {
                width
                height
                tiny
                small
                medium
              }
            }
          }
        }
      }
      education: allMarkdownRemark(
        filter: { fileAbsolutePath: { regex: "/content/education/" } }
        sort: { frontmatter: { date: DESC } }
      ) {
        edges {
          node {
            frontmatter {
              venue
              degree
              gpa
              range
              technologies {
                name
              }
            }
            html
          }
        }
      }
    }
  `)

  const jobsData = data.jobs.edges
  const publicationsData = data.publications.edges
  const educationData = data.education.edges
  const prefersReducedMotion = usePrefersReducedMotion()
  const [activeContentType, setActiveContentType] = useState("publications")

  useEffect(() => {
    if (typeof window === "undefined") return
    const HASH_TO_TAB = { education: "education", experience: "jobs" }
    const applyHash = () => {
      const id = window.location.hash.replace("#", "")
      if (HASH_TO_TAB[id]) setActiveContentType(HASH_TO_TAB[id])
    }
    applyHash()
    const tabHandler = e => {
      if (e.detail) setActiveContentType(e.detail)
    }
    window.addEventListener("experience-tab", tabHandler)
    window.addEventListener("hashchange", applyHash)
    return () => {
      window.removeEventListener("experience-tab", tabHandler)
      window.removeEventListener("hashchange", applyHash)
    }
  }, [])

  const [showCourses, setShowCourses] = useState({})
  const [expandedCards, setExpandedCards] = useState({})
  const [showAllPubs, setShowAllPubs] = useState(false)
  const [copiedBib, setCopiedBib] = useState(null)

  const copyBibtex = (key, bib) => {
    if (typeof navigator === "undefined" || !navigator.clipboard) return
    navigator.clipboard
      .writeText(bib.trim())
      .then(() => {
        setCopiedBib(key)
        setTimeout(() => setCopiedBib(c => (c === key ? null : c)), 1600)
      })
      .catch(() => {})
  }

  const [pubQuery, setPubQuery] = useState("")
  const [pubYear, setPubYear] = useState("All")
  const [pubVenue, setPubVenue] = useState("All")
  const [pubTag, setPubTag] = useState("All")
  const [pubThread, setPubThread] = useState(null)
  const allPubsRef = useRef(null)

  const pubYears = useMemo(() => {
    const set = new Set()
    publicationsData.forEach(({ node }) => {
      const y = getPubYear(node.frontmatter.date)
      if (y) set.add(y)
    })
    return Array.from(set).sort((a, b) => b - a)
  }, [publicationsData])

  const pubVenues = useMemo(() => {
    const set = new Set()
    publicationsData.forEach(({ node }) => {
      const v = node.frontmatter.venue
      if (v) set.add(v)
    })
    return Array.from(set).sort()
  }, [publicationsData])

  const pubTags = useMemo(() => {
    const set = new Set()
    publicationsData.forEach(({ node }) => {
      const tags = node.frontmatter.tags || []
      tags.forEach(t => t && set.add(t))
    })
    return Array.from(set).sort()
  }, [publicationsData])

  const featuredPublications = useMemo(() => {
    return publicationsData
      .filter(({ node }) => typeof node.frontmatter.featured === "number")
      .sort((a, b) => a.node.frontmatter.featured - b.node.frontmatter.featured)
  }, [publicationsData])

  const featuredSlugs = useMemo(
    () =>
      new Set(
        featuredPublications
          .map(({ node }) => node.frontmatter.slug)
          .filter(Boolean)
      ),
    [featuredPublications]
  )

  const filteredPublications = useMemo(() => {
    const q = pubQuery.trim().toLowerCase()
    return publicationsData.filter(({ node }) => {
      const fm = node.frontmatter
      const y = getPubYear(fm.date)
      const matchesYear =
        pubYear === "All" || String(y || "") === String(pubYear)
      const matchesVenue = pubVenue === "All" || fm.venue === pubVenue
      const matchesTag = pubTag === "All" || (fm.tags || []).includes(pubTag)
      const hay = `${fm.title || ""} ${fm.authors || ""} ${fm.venue || ""} ${(
        fm.tags || []
      ).join(" ")}`.toLowerCase()
      const matchesQuery = q === "" || hay.includes(q)
      const thread = RESEARCH_THREADS.find(t => t.id === pubThread)
      const matchesThread =
        !thread || (fm.tags || []).some(t => thread.tags.includes(t))
      return (
        matchesYear &&
        matchesVenue &&
        matchesTag &&
        matchesQuery &&
        matchesThread
      )
    })
  }, [publicationsData, pubQuery, pubYear, pubVenue, pubTag, pubThread])

  const hasActiveFilter =
    pubQuery.trim() !== "" ||
    pubYear !== "All" ||
    pubVenue !== "All" ||
    pubTag !== "All" ||
    pubThread !== null

  const resetFilters = () => {
    setPubQuery("")
    setPubYear("All")
    setPubVenue("All")
    setPubTag("All")
    setPubThread(null)
  }

  const threadCounts = useMemo(() => {
    const counts = {}
    RESEARCH_THREADS.forEach(t => {
      counts[t.id] = publicationsData.filter(({ node }) =>
        (node.frontmatter.tags || []).some(tag => t.tags.includes(tag))
      ).length
    })
    return counts
  }, [publicationsData])

  const scrollToAllPubs = () => {
    if (!allPubsRef.current) return
    allPubsRef.current.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    })
  }

  const selectThread = id => {
    setActiveContentType("publications")
    setShowAllPubs(true)
    setPubThread(prev => (prev === id ? null : id))
    setTimeout(scrollToAllPubs, 50)
  }

  const activeData =
    activeContentType === "jobs"
      ? jobsData
      : activeContentType === "publications"
      ? publicationsData
      : educationData

  const PUB_LIMIT = 6
  const limitedPublications =
    !showAllPubs && !hasActiveFilter
      ? filteredPublications.slice(0, PUB_LIMIT)
      : filteredPublications

  const displayData =
    activeContentType === "publications" ? limitedPublications : activeData

  const hasMorePubs =
    !hasActiveFilter && filteredPublications.length > PUB_LIMIT

  const toggleCourses = i => {
    setShowCourses(prevState => ({
      ...prevState,
      [i]: !prevState[i],
    }))
  }

  const toggleCard = key => {
    setExpandedCards(prevState => ({
      ...prevState,
      [key]: !prevState[key],
    }))
  }

  const countBullets = html => {
    if (!html) return 0
    const matches = html.match(/<li[\s>]/g)
    return matches ? matches.length : 0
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

  const renderPublicationCard = (node, key, inFeaturedRow = false) => {
    const { frontmatter } = node
    const teaserInfo = (node.fields && node.fields.teaser) || {}
    const teaserSmall = teaserInfo.small ? withPrefix(teaserInfo.small) : null
    const { venue, title, date, slug } = frontmatter
    const formatted = formatPubMonthYear(date) || null
    const isArxivPdf =
      frontmatter.paperurl && /arxiv\.org/.test(frontmatter.paperurl)

    const isFeaturedInMainList =
      typeof frontmatter.featured === "number" && !inFeaturedRow

    // Keep view-transition-name strictly unique per page (avoid duplicate on featured + main list)
    const shouldAttachTransitionName =
      slug && (inFeaturedRow || !featuredSlugs.has(slug))

    return (
      <PublicationListItem
        key={key}
        $featuredAccent={isFeaturedInMainList}
        $featuredCard={inFeaturedRow}
      >
        {inFeaturedRow && frontmatter.teaser && (
          <TransitionLink
            to={slug || "/"}
            className="thumb"
            aria-label={`Read more about ${title}`}
            tabIndex={-1}
          >
            <img
              src={teaserSmall || withPrefix(frontmatter.teaser)}
              srcSet={
                teaserSmall
                  ? [
                      teaserInfo.tiny && `${withPrefix(teaserInfo.tiny)} 400w`,
                      `${teaserSmall} 560w`,
                      teaserInfo.medium &&
                        `${withPrefix(teaserInfo.medium)} 820w`,
                      `${withPrefix(frontmatter.teaser)} ${teaserInfo.width}w`,
                    ]
                      .filter(Boolean)
                      .join(", ")
                  : undefined
              }
              sizes={thumbSizes(teaserInfo)}
              width={teaserInfo.width}
              height={teaserInfo.height}
              alt={`Key figure from ${title}`}
              loading="lazy"
              decoding="async"
            />
          </TransitionLink>
        )}
        {slug ? (
          <span
            className="title"
            style={
              shouldAttachTransitionName
                ? {
                    viewTransitionName: `pub-title-${slug.replace(
                      /\W+/g,
                      "-"
                    )}`,
                  }
                : undefined
            }
          >
            <TransitionLink
              to={slug}
              style={{ textDecoration: "none", color: "inherit" }}
            >
              {title || "N/A"}
            </TransitionLink>
            {!inFeaturedRow && (frontmatter.teaser || frontmatter.abstract) && (
              <span className="preview" aria-hidden="true">
                {frontmatter.teaser && (
                  <img
                    src={teaserSmall || withPrefix(frontmatter.teaser)}
                    width={teaserInfo.width}
                    height={teaserInfo.height}
                    alt={`Key figure from ${title}`}
                    loading="lazy"
                    decoding="async"
                  />
                )}
                {frontmatter.abstract && (
                  <span className="preview-text">
                    {abstractSnippet(frontmatter.abstract)}
                  </span>
                )}
                <span className="preview-meta">
                  {[venue, formatted].filter(Boolean).join(" · ")}
                </span>
              </span>
            )}
          </span>
        ) : (
          <span className="title">{title || "N/A"}</span>
        )}
        {frontmatter.authors && (
          <span className="authors">{renderAuthors(frontmatter.authors)}</span>
        )}
        <div className="meta">
          {venue && <span className={`chip ${venueTier(venue)}`}>{venue}</span>}
          {formatted && <span className="date">{formatted}</span>}
        </div>
        <div className="actions">
          {frontmatter.arxiv && (
            <a
              href={frontmatter.arxiv}
              target="_blank"
              rel="noopener noreferrer"
              className="chip-link"
              title="arXiv"
              aria-label={`arxiv — ${title}`}
            >
              <IconArxiv />
              <span>arXiv</span>
            </a>
          )}
          {frontmatter.arxiv && (
            <a
              href={frontmatter.arxiv.replace(
                /^https?:\/\/(www\.)?arxiv\.org\b/,
                "https://www.alphaxiv.org"
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="chip-link"
              title="alphaXiv"
              aria-label={`alphaxiv — ${title}`}
            >
              <IconAlphaxiv />
              <span>alphaXiv</span>
            </a>
          )}
          {frontmatter.paperurl && (!isArxivPdf || !frontmatter.arxiv) && (
            <a
              href={frontmatter.paperurl}
              target="_blank"
              rel="noopener noreferrer"
              className="chip-link"
              title="PDF"
              aria-label={`pdf — ${title}`}
            >
              <IconExternal />
              <span>PDF</span>
            </a>
          )}
          {frontmatter.slides && (
            <a
              href={withPrefix(frontmatter.slides)}
              target="_blank"
              rel="noopener noreferrer"
              className="chip-link"
              title="Slides"
              aria-label={`slides — ${title}`}
            >
              <IconSlides />
              <span>Slides</span>
            </a>
          )}
          {frontmatter.code && (
            <a
              href={frontmatter.code}
              target="_blank"
              rel="noopener noreferrer"
              className="chip-link"
              title="Code"
              aria-label={`code — ${title}`}
            >
              <IconGitHub />
              <span>Code</span>
            </a>
          )}
          {frontmatter.bibtex && (
            <button
              type="button"
              className={`chip-link${copiedBib === key ? " copied" : ""}`}
              onClick={() => copyBibtex(key, frontmatter.bibtex)}
              title="Copy BibTeX"
              aria-label={`copy bibtex — ${title}`}
            >
              <span>{copiedBib === key ? "Copied ✓" : "BibTeX"}</span>
            </button>
          )}
          {slug && (
            <TransitionLink
              to={slug}
              className="chip-link"
              aria-label={`details — ${title}`}
            >
              <span>Details</span>
              <IconChevronRight />
            </TransitionLink>
          )}
        </div>
        {!inFeaturedRow && frontmatter.tags && frontmatter.tags.length > 0 && (
          <div className="tags">
            {frontmatter.tags.map(t => (
              <button
                key={t}
                type="button"
                className={`tag${pubTag === t ? " active" : ""}`}
                onClick={() => setPubTag(pubTag === t ? "All" : t)}
                aria-label={`Filter by tag ${t}`}
              >
                {t}
              </button>
            ))}
          </div>
        )}
      </PublicationListItem>
    )
  }

  return (
    <StyledJobsSection id="experience">
      <StyledText>
        <HeroBlock>
          <p className="eyebrow">Arizona State University · ARC Lab</p>
          <p className="hero-statement">
            Studying how frontier models <em>reason</em>, align, and improvise
            beyond their instructions.
          </p>
          <p className="hero-sub">
            CS PhD researcher at{" "}
            <a
              href="https://arc-asu.github.io/"
              target="_blank"
              rel="noopener noreferrer"
            >
              ASU&apos;s ARC Lab
            </a>{" "}
            (advised by{" "}
            <a
              href={collaboratorLinks["ben zhou"]}
              target="_blank"
              rel="noopener noreferrer"
            >
              Ben Zhou
            </a>
            ), working on LLM post-training, RL for reasoning, agentic control,
            and evaluation.
          </p>
        </HeroBlock>

        <ResearchMap aria-label="Research threads">
          {RESEARCH_THREADS.map(t => (
            <button
              key={t.id}
              type="button"
              className={pubThread === t.id ? "active" : ""}
              aria-pressed={pubThread === t.id}
              onClick={() => selectThread(t.id)}
            >
              <span className="thread-head">
                <span className="thread-label">{t.label}</span>
                <span className="thread-count">
                  {threadCounts[t.id]}
                  <IconChevronRight />
                </span>
              </span>
              <span className="thread-blurb">{t.blurb}</span>
            </button>
          ))}
        </ResearchMap>

        <ContentTypeButtonsContainer role="tablist" aria-label="Profile views">
          {[
            { id: "publications", label: "Publications", hash: "" },
            { id: "education", label: "Education", hash: "education" },
            { id: "jobs", label: "Experience", hash: "experience" },
          ].map(({ id, label, hash }) => (
            <ContentTypeButton
              key={id}
              type="button"
              role="tab"
              aria-selected={activeContentType === id}
              onClick={() => {
                setActiveContentType(id)
                if (
                  typeof window !== "undefined" &&
                  window.history &&
                  window.history.replaceState
                ) {
                  const next = hash ? `#${hash}` : window.location.pathname
                  window.history.replaceState(null, "", next)
                }
              }}
              disabled={activeContentType === id}
              $isActive={activeContentType === id}
            >
              {label}
            </ContentTypeButton>
          ))}
        </ContentTypeButtonsContainer>

        <div className="inner">
          {activeContentType === "publications" &&
            featuredPublications.length > 0 && (
              <StyledFeaturedSection>
                <Subheading>
                  <span>Selected work</span>
                  <span className="sub-meta">
                    {featuredPublications.length} highlighted
                  </span>
                </Subheading>
                <FeaturedGrid>
                  {featuredPublications.map(({ node }, i) =>
                    renderPublicationCard(node, `featured-${i}`, true)
                  )}
                </FeaturedGrid>
              </StyledFeaturedSection>
            )}

          {activeContentType === "publications" && (
            <>
              <Subheading id="all-publications" ref={allPubsRef}>
                <span>All publications</span>
                <span className="sub-meta">
                  {filteredPublications.length} of {publicationsData.length}{" "}
                  papers
                </span>
              </Subheading>

              <StyledFilters>
                <input
                  type="search"
                  placeholder="Filter by title, author, venue, or tag…"
                  value={pubQuery}
                  onChange={e => setPubQuery(e.target.value)}
                  aria-label="Search publications"
                />
                <select
                  value={pubYear}
                  onChange={e => setPubYear(e.target.value)}
                  aria-label="Filter by year"
                >
                  <option value="All">All years</option>
                  {pubYears.map(y => (
                    <option key={y} value={y}>
                      {y}
                    </option>
                  ))}
                </select>
                <select
                  value={pubVenue}
                  onChange={e => setPubVenue(e.target.value)}
                  aria-label="Filter by venue"
                >
                  <option value="All">All venues</option>
                  {pubVenues.map(v => (
                    <option key={v} value={v}>
                      {v}
                    </option>
                  ))}
                </select>
                {pubTags.length > 0 && (
                  <select
                    value={pubTag}
                    onChange={e => setPubTag(e.target.value)}
                    aria-label="Filter by tag"
                  >
                    <option value="All">All tags</option>
                    {pubTags.map(t => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                )}
              </StyledFilters>

              {hasActiveFilter && (
                <ActiveFilterBar>
                  {pubThread && (
                    <button type="button" onClick={() => setPubThread(null)}>
                      {RESEARCH_THREADS.find(t => t.id === pubThread).label} ✕
                    </button>
                  )}
                  {pubYear !== "All" && (
                    <button type="button" onClick={() => setPubYear("All")}>
                      {pubYear} ✕
                    </button>
                  )}
                  {pubVenue !== "All" && (
                    <button type="button" onClick={() => setPubVenue("All")}>
                      {pubVenue} ✕
                    </button>
                  )}
                  {pubTag !== "All" && (
                    <button type="button" onClick={() => setPubTag("All")}>
                      #{pubTag} ✕
                    </button>
                  )}
                </ActiveFilterBar>
              )}
            </>
          )}

          {activeContentType === "publications" && displayData.length === 0 ? (
            <EmptyState>
              <span>No publications match the current filters.</span>
              <button type="button" onClick={resetFilters}>
                Reset filters
              </button>
            </EmptyState>
          ) : (
            <StyledTabList>
              {displayData.map(({ node }, i) => {
                if (activeContentType === "publications") {
                  return renderPublicationCard(node, i)
                }
                const { frontmatter } = node
                const { company, venue, title } = frontmatter

                const isJob = activeContentType === "jobs"
                const cardTitle = isJob ? title : frontmatter.degree
                const cardSubtitle = isJob ? company : venue
                const range = frontmatter.range
                const gpa = frontmatter.gpa
                const technologies = frontmatter.technologies
                const html = node.html
                const cardKey = `${activeContentType}-${i}`
                const bulletCount = countBullets(html)
                const isCollapsible = bulletCount > 4
                const isExpanded = !!expandedCards[cardKey]

                return (
                  <EntryListItem key={i}>
                    <div className="entry-header">
                      <span className="title">{cardTitle || "N/A"}</span>
                      {(range || gpa) && (
                        <div className="meta">
                          {range && <span className="chip">{range}</span>}
                          {gpa && <span className="chip">GPA {gpa}</span>}
                        </div>
                      )}
                    </div>
                    {cardSubtitle && (
                      <span className="subtitle">{cardSubtitle}</span>
                    )}
                    {html && (
                      <div
                        className={`body${
                          isCollapsible && !isExpanded ? " collapsed" : ""
                        }`}
                        dangerouslySetInnerHTML={{ __html: html }}
                      />
                    )}
                    {isCollapsible && (
                      <button
                        type="button"
                        className={`card-toggle${
                          isExpanded ? " expanded" : ""
                        }`}
                        onClick={() => toggleCard(cardKey)}
                      >
                        <span>{isExpanded ? "Show less" : "Show more"}</span>
                        <IconChevronRight />
                      </button>
                    )}
                    {!isJob && technologies && technologies.length > 0 && (
                      <div className="coursework">
                        <button
                          type="button"
                          className={`coursework-toggle${
                            showCourses[i] ? " expanded" : ""
                          }`}
                          onClick={() => toggleCourses(i)}
                        >
                          <span>
                            {showCourses[i]
                              ? "Hide coursework"
                              : "Show coursework"}
                          </span>
                          <IconChevronRight />
                        </button>
                        {showCourses[i] && (
                          <p className="coursework-list">
                            {technologies.map(tech => tech.name).join(" · ")}
                          </p>
                        )}
                      </div>
                    )}
                  </EntryListItem>
                )
              })}
            </StyledTabList>
          )}

          {activeContentType === "publications" && (
            <ListFooterRow>
              {hasMorePubs ? (
                <ShowAllButton
                  type="button"
                  onClick={() => setShowAllPubs(!showAllPubs)}
                >
                  {showAllPubs
                    ? "Show fewer"
                    : `Show all ${filteredPublications.length} publications ↓`}
                </ShowAllButton>
              ) : (
                <span />
              )}
              <PubIndexLink>
                <TransitionLink to="/publications">
                  Full index with abstracts &rarr;
                </TransitionLink>
              </PubIndexLink>
            </ListFooterRow>
          )}
        </div>
      </StyledText>
    </StyledJobsSection>
  )
}

export default Experience
