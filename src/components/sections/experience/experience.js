import React, { useState, useEffect, useMemo, useRef } from "react"
import { useStaticQuery, graphql, withPrefix } from "gatsby"
import TransitionLink from "@utils/TransitionLink"
import styled from "styled-components"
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
import { formatPubDateLabel } from "@utils/formatDate"
import formatVenueDisplay from "@utils/formatVenue"
import venueTier from "@utils/venueTier"

const RESEARCH_THREADS = [
  {
    id: "post-training",
    label: "Post\u2011training & RL",
    tags: ["post-training", "rl"],
  },
  {
    id: "reasoning",
    label: "Reasoning",
    tags: ["reasoning"],
  },
  {
    id: "safety",
    label: "Alignment & safety",
    tags: ["alignment", "safety", "inference-time"],
  },
  {
    id: "evaluation",
    label: "Agents & evaluation",
    tags: ["agents", "evaluation"],
  },
]

const ContentTypeButtonsContainer = styled.div`
  display: flex;
  justify-content: flex-start;
  align-items: center;
  flex-wrap: wrap;
  gap: 24px;
  width: 100%;
  margin: 0 0 20px;
  border-bottom: 1px solid ${({ theme }) => theme.colors[theme.mode].border};

  @media (max-width: 480px) {
    gap: 18px;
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
  padding: 6px 0 11px;
  font-size: 0.96rem;
  font-family: var(--font-sans);
  font-weight: ${({ $isActive }) => ($isActive ? 600 : 500)};
  letter-spacing: -0.015em;
  transition: color 0.14s ease;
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
    transition: background-color 0.14s ease;
  }

  &:hover:not(:disabled) {
    color: ${({ theme }) => theme.colors[theme.mode].text};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors[theme.mode].accent};
    outline-offset: 4px;
    border-radius: 2px;
  }
`

const TopicFilterBar = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  width: 100%;
  margin: 0 0 20px;

  button {
    display: inline-flex;
    align-items: baseline;
    gap: 5px;
    padding: 4px 10px;
    border-radius: 6px;
    border: 1px solid transparent;
    background: transparent;
    color: ${({ theme }) => theme.colors[theme.mode].textSecondary};
    font-family: var(--font-sans);
    font-size: 0.8rem;
    font-weight: 500;
    line-height: 1.4;
    cursor: pointer;
    transition: color 0.14s ease, background-color 0.14s ease,
      border-color 0.14s ease;

    &:hover {
      color: ${({ theme }) => theme.colors[theme.mode].text};
      background: ${({ theme }) =>
        theme.colors[theme.mode].backgroundSecondary};
    }

    &.active {
      color: ${({ theme }) => theme.colors[theme.mode].accent};
      background: ${({ theme }) => theme.colors[theme.mode].accentSoft};
      border-color: ${({ theme }) => theme.colors[theme.mode].accentBorder};
    }

    &:focus-visible {
      outline: 2px solid ${({ theme }) => theme.colors[theme.mode].accent};
      outline-offset: 2px;
    }
  }

  .filter-count {
    font-size: 0.72rem;
    font-weight: 400;
    font-variant-numeric: tabular-nums;
    color: ${({ theme }) => theme.colors[theme.mode].textSecondary};
  }

  button.active .filter-count {
    color: ${({ theme }) => theme.colors[theme.mode].accent};
  }
`

const GroupLabel = styled.h2`
  scroll-margin-top: 84px;
  font-family: var(--font-sans);
  font-size: 0.82rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors[theme.mode].textMuted};
  margin: ${({ $spaced }) => ($spaced ? "22px 0 6px" : "0 0 6px")};
  letter-spacing: -0.005em;
`

const EmptyState = styled.div`
  padding: 24px 0;
  color: ${({ theme }) => theme.colors[theme.mode].textSecondary};
  font-size: 0.88rem;
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;

  button {
    background: transparent;
    border: 1px solid ${({ theme }) => theme.colors[theme.mode].border};
    border-radius: 6px;
    padding: 4px 10px;
    font-family: var(--font-sans);
    font-size: 0.8rem;
    font-weight: 500;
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
  margin-top: 14px;
  padding-top: 14px;
  border-top: 1px solid ${({ theme }) => theme.colors[theme.mode].borderSubtle};
`

const ShowAllButton = styled.button`
  background: none;
  border: none;
  color: ${({ theme }) => theme.colors[theme.mode].textSecondary};
  font-size: 0.84rem;
  font-weight: 500;
  font-family: var(--font-sans);
  cursor: pointer;
  padding: 2px 0;
  transition: color 0.14s ease;

  &:hover {
    color: ${({ theme }) => theme.colors[theme.mode].accent};
  }
`

const PubIndexLink = styled.div`
  font-size: 0.84rem;
  font-weight: 500;
  font-family: var(--font-sans);

  a {
    color: ${({ theme }) => theme.colors[theme.mode].accent};
    text-decoration: none;
    border-bottom: 1px solid transparent;
    padding-bottom: 1px;
    transition: color 0.14s ease, border-color 0.14s ease;

    &:hover {
      color: ${({ theme }) => theme.colors[theme.mode].accentHover};
      border-bottom-color: currentColor;
    }
  }
`

const PUB_LIMIT = 6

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
              paperurl
              code
              slides
              bibtex
              tags
              featured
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
  const [activeContentType, setActiveContentType] = useState("publications")
  const tabRefs = useRef({})
  const TABS = [
    { id: "publications", label: "Publications", hash: "" },
    { id: "jobs", label: "Experience", hash: "experience" },
    { id: "education", label: "Education", hash: "education" },
  ]

  const selectTab = (id, hash) => {
    setActiveContentType(id)
    if (
      typeof window !== "undefined" &&
      window.history &&
      window.history.replaceState
    ) {
      const next = hash ? `#${hash}` : window.location.pathname
      window.history.replaceState(null, "", next)
    }
  }

  const onTabKeyDown = (e, idx) => {
    let nextIdx = null
    if (e.key === "ArrowRight") nextIdx = (idx + 1) % TABS.length
    else if (e.key === "ArrowLeft")
      nextIdx = (idx - 1 + TABS.length) % TABS.length
    else if (e.key === "Home") nextIdx = 0
    else if (e.key === "End") nextIdx = TABS.length - 1
    if (nextIdx !== null) {
      e.preventDefault()
      const target = TABS[nextIdx]
      selectTab(target.id, target.hash)
      tabRefs.current[target.id]?.focus()
    }
  }

  useEffect(() => {
    if (typeof window === "undefined") return
    const HASH_TO_TAB = {
      publications: "publications",
      education: "education",
      experience: "jobs",
    }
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
  const [pubThread, setPubThread] = useState(null)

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

  const featuredPublications = useMemo(() => {
    return publicationsData
      .filter(({ node }) => typeof node.frontmatter.featured === "number")
      .sort((a, b) => a.node.frontmatter.featured - b.node.frontmatter.featured)
  }, [publicationsData])

  const otherPublications = useMemo(() => {
    return publicationsData.filter(
      ({ node }) => typeof node.frontmatter.featured !== "number"
    )
  }, [publicationsData])

  const filteredPublications = useMemo(() => {
    if (!pubThread) return publicationsData
    const thread = RESEARCH_THREADS.find(t => t.id === pubThread)
    if (!thread) return publicationsData
    return publicationsData.filter(({ node }) =>
      (node.frontmatter.tags || []).some(tag => thread.tags.includes(tag))
    )
  }, [publicationsData, pubThread])

  const threadCounts = useMemo(() => {
    const counts = {}
    RESEARCH_THREADS.forEach(t => {
      counts[t.id] = publicationsData.filter(({ node }) =>
        (node.frontmatter.tags || []).some(tag => t.tags.includes(tag))
      ).length
    })
    return counts
  }, [publicationsData])

  const visibleOtherPubs = showAllPubs
    ? otherPublications
    : otherPublications.slice(0, PUB_LIMIT)

  const hasMorePubs = !pubThread && otherPublications.length > PUB_LIMIT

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

  const renderPublicationRow = (node, key) => {
    const { frontmatter } = node
    const { venue, title, date, slug } = frontmatter
    const formatted = formatPubDateLabel(date, venue) || null
    const venueDisplay = formatVenueDisplay(venue)
    const isArxivPdf =
      frontmatter.paperurl && /arxiv\.org/.test(frontmatter.paperurl)

    return (
      <PublicationListItem key={key}>
        {slug ? (
          <span
            className="title"
            style={{
              viewTransitionName: `pub-title-${slug.replace(/\W+/g, "-")}`,
            }}
          >
            <TransitionLink to={slug}>{title || "N/A"}</TransitionLink>
          </span>
        ) : (
          <span className="title">{title || "N/A"}</span>
        )}
        {frontmatter.authors && (
          <span className="authors">{renderAuthors(frontmatter.authors)}</span>
        )}
        <div className="meta">
          {venueDisplay.label && (
            <span className={`venue ${venueTier(venue)}`}>
              {venueDisplay.label}
            </span>
          )}
          {venueDisplay.award && (
            <span className="award">· {venueDisplay.award}</span>
          )}
          {formatted && <span className="date">{formatted}</span>}
        </div>
        <div className="actions">
          {slug && (
            <TransitionLink
              to={slug}
              className="action-link"
              aria-label={`details — ${title}`}
            >
              <span>Details</span>
              <IconChevronRight />
            </TransitionLink>
          )}
          {frontmatter.arxiv && (
            <a
              href={frontmatter.arxiv}
              target="_blank"
              rel="noopener noreferrer"
              className="action-link"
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
              className="action-link"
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
              className="action-link"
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
              className="action-link"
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
              className="action-link"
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
              className={`action-link${copiedBib === key ? " copied" : ""}`}
              onClick={() => copyBibtex(key, frontmatter.bibtex)}
              title="Copy BibTeX"
              aria-label={`copy bibtex — ${title}`}
            >
              <span>{copiedBib === key ? "Copied ✓" : "BibTeX"}</span>
            </button>
          )}
        </div>
      </PublicationListItem>
    )
  }

  const activeEntries = activeContentType === "jobs" ? jobsData : educationData

  return (
    <StyledJobsSection id="experience" data-tab={activeContentType}>
      <StyledText>
        <ContentTypeButtonsContainer role="tablist" aria-label="Profile views">
          {TABS.map(({ id, label, hash }, idx) => (
            <ContentTypeButton
              key={id}
              ref={el => {
                tabRefs.current[id] = el
              }}
              id={`tab-${id}`}
              type="button"
              role="tab"
              aria-selected={activeContentType === id}
              aria-controls="tabpanel-experience"
              tabIndex={activeContentType === id ? 0 : -1}
              onClick={() => selectTab(id, hash)}
              onKeyDown={e => onTabKeyDown(e, idx)}
              $isActive={activeContentType === id}
            >
              {label}
            </ContentTypeButton>
          ))}
        </ContentTypeButtonsContainer>

        <div
          className="inner"
          role="tabpanel"
          id="tabpanel-experience"
          aria-labelledby={`tab-${activeContentType}`}
        >
          {activeContentType === "publications" ? (
            <>
              <TopicFilterBar role="group" aria-label="Filter by research area">
                <button
                  type="button"
                  className={pubThread === null ? "active" : ""}
                  aria-pressed={pubThread === null}
                  onClick={() => setPubThread(null)}
                >
                  <span>All</span>
                  <span className="filter-count">
                    {publicationsData.length}
                  </span>
                </button>
                {RESEARCH_THREADS.map(t => (
                  <button
                    key={t.id}
                    type="button"
                    className={pubThread === t.id ? "active" : ""}
                    aria-pressed={pubThread === t.id}
                    onClick={() =>
                      setPubThread(prev => (prev === t.id ? null : t.id))
                    }
                  >
                    <span>{t.label}</span>
                    <span className="filter-count">{threadCounts[t.id]}</span>
                  </button>
                ))}
              </TopicFilterBar>

              {pubThread ? (
                filteredPublications.length === 0 ? (
                  <EmptyState>
                    <span>No publications match this research area.</span>
                    <button type="button" onClick={() => setPubThread(null)}>
                      Show all
                    </button>
                  </EmptyState>
                ) : (
                  <StyledTabList>
                    {filteredPublications.map(({ node }, i) =>
                      renderPublicationRow(node, `filtered-${i}`)
                    )}
                  </StyledTabList>
                )
              ) : (
                <>
                  {featuredPublications.length > 0 && (
                    <>
                      <GroupLabel>Selected</GroupLabel>
                      <StyledTabList>
                        {featuredPublications.map(({ node }, i) =>
                          renderPublicationRow(node, `selected-${i}`)
                        )}
                      </StyledTabList>
                    </>
                  )}
                  <GroupLabel
                    id="all-publications"
                    $spaced={featuredPublications.length > 0}
                  >
                    {featuredPublications.length > 0
                      ? "More publications"
                      : "All publications"}
                  </GroupLabel>
                  <StyledTabList>
                    {visibleOtherPubs.map(({ node }, i) =>
                      renderPublicationRow(node, `pub-${i}`)
                    )}
                  </StyledTabList>
                </>
              )}

              <ListFooterRow>
                {hasMorePubs ? (
                  <ShowAllButton
                    type="button"
                    onClick={() => setShowAllPubs(prev => !prev)}
                  >
                    {showAllPubs
                      ? "Show fewer"
                      : `Show ${otherPublications.length - PUB_LIMIT} more ↓`}
                  </ShowAllButton>
                ) : (
                  <span />
                )}
                <PubIndexLink>
                  <TransitionLink to="/publications">
                    All {publicationsData.length} publications &rarr;
                  </TransitionLink>
                </PubIndexLink>
              </ListFooterRow>
            </>
          ) : (
            <StyledTabList>
              {activeEntries.map(({ node }, i) => {
                const { frontmatter } = node
                const { company, venue, title } = frontmatter

                const isJob = activeContentType === "jobs"
                const cardTitle = isJob ? title : frontmatter.degree
                const cardSubtitle = isJob ? company : venue
                const range = frontmatter.range
                  ? frontmatter.range.replace(/\s*-\s*/g, "\u2013")
                  : ""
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
        </div>
      </StyledText>
    </StyledJobsSection>
  )
}

export default Experience
