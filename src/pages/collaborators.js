import React, { useMemo, useState } from "react"
import { graphql } from "gatsby"
import PropTypes from "prop-types"
import styled from "styled-components"
import { Layout, Seo } from "@components"
import collaboratorLinks from "@utils/collaboratorLinks"
import { canonicalKey, canonicalDisplay } from "@utils/normalizeAuthor"
import { getPubYear } from "@utils/formatDate"
import TransitionLink from "@utils/TransitionLink"

const ME_KEY = "jacob dineen"

const StyledPageContainer = styled.div`
  width: 100%;
  max-width: 820px;
  margin: 0 auto;
  padding: 0 0 48px;

  section {
    margin: 0;
    padding: 0;
    max-width: none;
  }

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
      max-width: 64ch;
      line-height: 1.55;
      margin: 0;
    }
  }
`

const TierLabel = styled.h2`
  font-family: var(--font-sans);
  font-size: 1rem;
  font-weight: 600;
  letter-spacing: -0.015em;
  color: ${({ theme }) => theme.colors[theme.mode].text};
  margin: 32px 0 14px;

  &:first-of-type {
    margin-top: 0;
  }

  .count {
    font-family: var(--font-mono);
    font-size: 0.78rem;
    font-weight: 400;
    font-variant-numeric: tabular-nums;
    color: ${({ theme }) => theme.colors[theme.mode].textMuted};
    margin-left: 6px;
  }
`

const Grid = styled.ul`
  list-style: none;
  margin: 0 0 8px;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(248px, 1fr));
  gap: 12px;
`

const Card = styled.li`
  padding: 15px 16px;
  border-radius: 6px;
  border: 1px solid ${({ theme }) => theme.colors[theme.mode].border};
  background: ${({ theme }) => theme.colors[theme.mode].card};
  transition: border-color 0.14s ease;
  display: flex;
  flex-direction: column;

  &:hover {
    border-color: ${({ theme }) => theme.colors[theme.mode].borderStrong};
  }

  .name-row {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 8px;
    margin-bottom: 6px;
  }

  .name {
    font-family: var(--font-sans);
    font-size: 0.96rem;
    font-weight: 600;
    letter-spacing: -0.01em;
    line-height: 1.3;
    color: ${({ theme }) => theme.colors[theme.mode].text};

    a {
      color: inherit;
      text-decoration: none;

      &:hover {
        color: ${({ theme }) => theme.colors[theme.mode].accent};
      }

      &:after {
        display: none;
      }
    }
  }

  .count {
    font-family: var(--font-mono);
    font-size: 0.74rem;
    font-variant-numeric: tabular-nums;
    color: ${({ theme }) => theme.colors[theme.mode].textMuted};
    flex-shrink: 0;
  }

  .papers {
    display: flex;
    flex-direction: column;
    gap: 6px;
    margin-top: 6px;
  }

  .paper {
    display: grid;
    grid-template-columns: 38px 1fr;
    gap: 6px;
    align-items: baseline;
    font-size: 0.82rem;
    line-height: 1.45;
    color: ${({ theme }) => theme.colors[theme.mode].textSecondary};

    a {
      display: inline;
      color: inherit;
      text-decoration: none;

      &:hover {
        color: ${({ theme }) => theme.colors[theme.mode].accent};
      }

      &:after {
        display: none;
      }
    }

    .year {
      font-family: var(--font-mono);
      font-size: 0.72rem;
      color: ${({ theme }) => theme.colors[theme.mode].textMuted};
      font-variant-numeric: tabular-nums;
    }
  }

  .more-toggle {
    margin-top: 6px;
    align-self: flex-start;
    background: transparent;
    border: none;
    padding: 2px 0;
    min-height: 26px;
    font-family: var(--font-sans);
    font-size: 0.8rem;
    font-weight: 500;
    color: ${({ theme }) => theme.colors[theme.mode].accent};
    cursor: pointer;
    transition: color 0.12s ease;

    &:hover {
      color: ${({ theme }) => theme.colors[theme.mode].accentHover};
    }
  }
`

const FilterBar = styled.div`
  display: inline-flex;
  flex-wrap: wrap;
  gap: 20px;
  margin: 0 0 26px;
  border-bottom: 1px solid ${({ theme }) => theme.colors[theme.mode].border};
`

const FilterButton = styled.button`
  background: transparent;
  border: none;
  padding: 6px 0 9px;
  font-family: var(--font-sans);
  font-size: 0.85rem;
  font-weight: ${({ $active }) => ($active ? 600 : 500)};
  color: ${({ $active, theme }) =>
    $active
      ? theme.colors[theme.mode].accent
      : theme.colors[theme.mode].textSecondary};
  cursor: pointer;
  border-bottom: 2px solid
    ${({ $active, theme }) =>
      $active ? theme.colors[theme.mode].accent : "transparent"};
  margin-bottom: -1px;
  transition: color 0.15s ease, border-color 0.15s ease;

  &:hover {
    color: ${({ $active, theme }) =>
      $active
        ? theme.colors[theme.mode].accent
        : theme.colors[theme.mode].text};
  }
`

const tierFor = count => {
  if (count >= 4) return "frequent"
  if (count >= 2) return "recurring"
  return "single"
}

const TIER_ORDER = ["frequent", "recurring", "single"]
const TIER_LABEL = {
  frequent: "Frequent (4+ papers)",
  recurring: "Recurring (2–3 papers)",
  single: "Single paper",
}

const PAPER_PREVIEW_LIMIT = 4

const buildCollaborators = publications => {
  const map = new Map()
  let myPaperCount = 0
  for (const { node } of publications) {
    const fm = node.frontmatter
    const authorList = (fm.authors || "")
      .split(",")
      .map(s => s.trim())
      .filter(Boolean)
    if (!authorList.some(n => canonicalKey(n) === ME_KEY)) continue
    myPaperCount += 1
    const paper = {
      slug: fm.slug,
      title: fm.title,
      year: getPubYear(fm.date),
    }
    for (const name of authorList) {
      const key = canonicalKey(name)
      if (key === ME_KEY) continue
      if (!map.has(key)) {
        map.set(key, {
          id: key,
          name: canonicalDisplay(name, name),
          papers: [],
        })
      }
      map.get(key).papers.push(paper)
    }
  }
  const collaborators = Array.from(map.values())
    .map(c => ({
      ...c,
      url: collaboratorLinks[c.id] || null,
    }))
    .sort((a, b) => {
      if (b.papers.length !== a.papers.length) {
        return b.papers.length - a.papers.length
      }
      return a.name.localeCompare(b.name)
    })
  return { collaborators, myPaperCount }
}

const CollaboratorsPage = ({ location, data }) => {
  const publications = data.allMarkdownRemark.edges
  const [filter, setFilter] = useState("all")
  const [expanded, setExpanded] = useState({})

  const toggleExpanded = id =>
    setExpanded(prev => ({ ...prev, [id]: !prev[id] }))

  const { collaborators, myPaperCount } = useMemo(
    () => buildCollaborators(publications),
    [publications]
  )

  const tiers = useMemo(() => {
    const groups = { frequent: [], recurring: [], single: [] }
    for (const c of collaborators) {
      groups[tierFor(c.papers.length)].push(c)
    }
    return groups
  }, [collaborators])

  const visibleTiers = useMemo(() => {
    if (filter === "all") return TIER_ORDER
    return [filter]
  }, [filter])

  const totals = {
    all: collaborators.length,
    frequent: tiers.frequent.length,
    recurring: tiers.recurring.length,
    single: tiers.single.length,
  }

  return (
    <Layout location={location}>
      <StyledPageContainer>
        <header>
          <h1>Collaborators</h1>
          <p className="subtitle">
            {collaborators.length} co-authors across {myPaperCount} papers,
            sorted by shared publications. Names link to personal pages where
            available.
          </p>
        </header>

        <FilterBar>
          {[
            { id: "all", label: `All (${totals.all})` },
            { id: "frequent", label: `Frequent (${totals.frequent})` },
            { id: "recurring", label: `Recurring (${totals.recurring})` },
            { id: "single", label: `Single (${totals.single})` },
          ].map(({ id, label }) => (
            <FilterButton
              key={id}
              type="button"
              $active={filter === id}
              onClick={() => setFilter(id)}
            >
              {label}
            </FilterButton>
          ))}
        </FilterBar>

        {visibleTiers.map(tier => {
          const list = tiers[tier]
          if (!list || list.length === 0) return null
          return (
            <section key={tier}>
              <TierLabel>
                {TIER_LABEL[tier]}{" "}
                <span className="count">· {list.length}</span>
              </TierLabel>
              <Grid>
                {list.map(c => {
                  const sorted = c.papers
                    .slice()
                    .sort((a, b) => (b.year || 0) - (a.year || 0))
                  const isExpanded = !!expanded[c.id]
                  const visible =
                    isExpanded || sorted.length <= PAPER_PREVIEW_LIMIT
                      ? sorted
                      : sorted.slice(0, PAPER_PREVIEW_LIMIT)
                  const hiddenCount = sorted.length - visible.length
                  return (
                    <Card key={c.id}>
                      <div className="name-row">
                        <span className="name">
                          {c.url ? (
                            <a
                              href={c.url}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              {c.name}
                            </a>
                          ) : (
                            c.name
                          )}
                        </span>
                        <span className="count">
                          {c.papers.length} paper
                          {c.papers.length > 1 ? "s" : ""}
                        </span>
                      </div>
                      <div className="papers">
                        {visible.map((p, i) => (
                          <span key={i} className="paper">
                            <span className="year">{p.year || "—"}</span>
                            {p.slug ? (
                              <TransitionLink to={p.slug}>
                                {p.title}
                              </TransitionLink>
                            ) : (
                              p.title
                            )}
                          </span>
                        ))}
                      </div>
                      {sorted.length > PAPER_PREVIEW_LIMIT && (
                        <button
                          type="button"
                          className="more-toggle"
                          onClick={() => toggleExpanded(c.id)}
                          aria-expanded={isExpanded}
                        >
                          {isExpanded
                            ? "Show fewer"
                            : `Show ${hiddenCount} more`}
                        </button>
                      )}
                    </Card>
                  )
                })}
              </Grid>
            </section>
          )
        })}
      </StyledPageContainer>
    </Layout>
  )
}

CollaboratorsPage.propTypes = {
  location: PropTypes.object.isRequired,
  data: PropTypes.object.isRequired,
}

export default CollaboratorsPage

export const pageQuery = graphql`
  query {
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
          }
        }
      }
    }
  }
`

export const Head = ({ location, data }) => {
  const { collaborators } = buildCollaborators(data.allMarkdownRemark.edges)
  return (
    <Seo
      title="Collaborators"
      description={`${collaborators.length} co-authors across Jacob Dineen's publications, with shared paper counts and links to their pages.`}
      pathname={location.pathname}
    />
  )
}

Head.propTypes = {
  location: PropTypes.object.isRequired,
  data: PropTypes.object.isRequired,
}
