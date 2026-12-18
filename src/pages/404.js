import React, { useEffect, useMemo, useState } from "react"
import { Link, graphql } from "gatsby"
import PropTypes from "prop-types"
import styled from "styled-components"
import { Layout, Seo } from "@components"
import { getPubYear } from "@utils/formatDate"
import TransitionLink from "@utils/TransitionLink"

const StyledPageContainer = styled.div`
  width: 100%;
  max-width: 720px;
  margin: 0 auto;
  padding: 24px 0 60px;
`

const Header = styled.header`
  margin-bottom: 28px;

  .code {
    font-family: var(--font-mono);
    font-size: 0.82rem;
    font-weight: 500;
    color: ${({ theme }) => theme.colors[theme.mode].accent};
    margin-bottom: 8px;
  }

  h1 {
    font-family: var(--font-sans);
    font-size: clamp(1.75rem, 4vw, 2.25rem);
    font-weight: 600;
    letter-spacing: -0.02em;
    color: ${({ theme }) => theme.colors[theme.mode].text};
    margin: 0 0 12px;
    line-height: 1.2;
  }

  .attempted {
    color: ${({ theme }) => theme.colors[theme.mode].textSecondary};
    font-size: 0.94rem;
    line-height: 1.55;

    code {
      font-family: var(--font-mono);
      font-size: 0.82rem;
      padding: 2px 6px;
      border-radius: 4px;
      border: 1px solid ${({ theme }) => theme.colors[theme.mode].borderSubtle};
      background: ${({ theme }) =>
        theme.colors[theme.mode].backgroundSecondary};
      color: ${({ theme }) => theme.colors[theme.mode].text};
    }
  }
`

const Search = styled.input`
  width: 100%;
  background: ${({ theme }) => theme.colors[theme.mode].surface};
  color: ${({ theme }) => theme.colors[theme.mode].text};
  border: 1px solid ${({ theme }) => theme.colors[theme.mode].border};
  border-radius: 5px;
  padding: 10px 14px;
  font-size: 0.92rem;
  font-family: var(--font-sans);
  outline: none;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
  margin-bottom: 24px;

  &:focus {
    border-color: ${({ theme }) => theme.colors[theme.mode].accent};
    box-shadow: 0 0 0 2px ${({ theme }) => theme.colors[theme.mode].accentSoft};
  }

  &::placeholder {
    color: ${({ theme }) => theme.colors[theme.mode].textMuted};
  }
`

const SectionLabel = styled.h2`
  font-family: var(--font-sans);
  font-size: 0.92rem;
  font-weight: 600;
  letter-spacing: -0.01em;
  color: ${({ theme }) => theme.colors[theme.mode].text};
  margin: 24px 0 10px;
`

const ResultList = styled.ul`
  list-style: none;
  margin: 0 0 8px;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0;

  li {
    border-bottom: 1px solid
      ${({ theme }) => theme.colors[theme.mode].borderSubtle};

    &:last-child {
      border-bottom: none;
    }

    a {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 12px;
      padding: 10px 0;
      color: ${({ theme }) => theme.colors[theme.mode].text};
      text-decoration: none;
      font-family: var(--font-sans);
      font-size: 0.94rem;
      font-weight: 500;
      line-height: 1.45;

      &:hover {
        color: ${({ theme }) => theme.colors[theme.mode].accent};
      }

      &:after {
        display: none;
      }
    }

    .meta {
      font-family: var(--font-sans);
      font-size: 0.8rem;
      font-variant-numeric: tabular-nums;
      color: ${({ theme }) => theme.colors[theme.mode].textMuted};
      flex-shrink: 0;
    }

    @media (max-width: 768px) {
      a {
        flex-direction: column;
        align-items: flex-start;
        gap: 2px;
      }

      .meta {
        flex-shrink: 1;
      }
    }
  }
`

const QuickLinks = styled.nav`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 24px;

  a {
    display: inline-flex;
    align-items: center;
    padding: 7px 14px;
    border-radius: 5px;
    border: 1px solid ${({ theme }) => theme.colors[theme.mode].border};
    background: ${({ theme }) => theme.colors[theme.mode].surface};
    color: ${({ theme }) => theme.colors[theme.mode].textSecondary};
    font-family: var(--font-sans);
    font-size: 0.82rem;
    font-weight: 500;
    text-decoration: none;
    transition: color 0.15s ease, border-color 0.15s ease,
      background-color 0.15s ease;

    &:hover {
      color: ${({ theme }) => theme.colors[theme.mode].accent};
      border-color: ${({ theme }) => theme.colors[theme.mode].accent};
      background: ${({ theme }) => theme.colors[theme.mode].accentSoft};
    }

    &:after {
      display: none;
    }
  }
`

const score = (haystack, needle) => {
  if (!needle) return 0
  const h = haystack.toLowerCase()
  const n = needle.toLowerCase()
  if (h.includes(n)) return 100 - h.indexOf(n)
  return -1
}

const NotFoundPage = ({ location, data }) => {
  const attempted =
    location && location.pathname && location.pathname !== "/404.html"
      ? location.pathname
      : null
  const initialQuery = useMemo(() => {
    if (!attempted) return ""
    return attempted.replace(/[/_-]+/g, " ").trim()
  }, [attempted])
  const [query, setQuery] = useState(initialQuery)

  useEffect(() => {
    setQuery(initialQuery)
  }, [initialQuery])

  const items = useMemo(() => {
    return data.publications.edges
      .filter(({ node }) => node.frontmatter.slug)
      .map(({ node }) => {
        const fm = node.frontmatter
        const year = getPubYear(fm.date) || ""
        return {
          type: "publication",
          title: fm.title,
          path: fm.slug,
          meta: [fm.venue, year].filter(Boolean).join(" · "),
          searchText: `${fm.title || ""} ${(fm.tags || []).join(" ")}`,
        }
      })
  }, [data])

  const matches = useMemo(() => {
    const q = query.trim()
    if (!q) return []
    return items
      .map(it => ({ it, s: score(it.searchText, q) }))
      .filter(({ s }) => s > -1)
      .sort((a, b) => b.s - a.s)
      .slice(0, 6)
      .map(({ it }) => it)
  }, [items, query])

  const recent = useMemo(() => items.slice(0, 4), [items])

  return (
    <Layout location={location}>
      <StyledPageContainer>
        <Header>
          <div className="code">404</div>
          <h1>Couldn&apos;t find that page.</h1>
          {attempted && (
            <p className="attempted">
              You tried <code>{attempted}</code>. Search below or pick something
              from the suggestions.
            </p>
          )}
        </Header>

        <Search
          type="search"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Search publications…"
          aria-label="Search publications"
        />

        {matches.length > 0 ? (
          <>
            <SectionLabel>Did you mean</SectionLabel>
            <ResultList>
              {matches.map((it, i) => (
                <li key={i}>
                  <TransitionLink to={it.path}>
                    <span>{it.title}</span>
                    <span className="meta">{it.meta}</span>
                  </TransitionLink>
                </li>
              ))}
            </ResultList>
          </>
        ) : (
          <>
            <SectionLabel>Recent publications</SectionLabel>
            <ResultList>
              {recent.map((it, i) => (
                <li key={i}>
                  <TransitionLink to={it.path}>
                    <span>{it.title}</span>
                    <span className="meta">{it.meta}</span>
                  </TransitionLink>
                </li>
              ))}
            </ResultList>
          </>
        )}

        <QuickLinks aria-label="Site sections">
          <Link to="/">Home</Link>
          <Link to="/publications">All publications</Link>
          <Link to="/collaborators">Collaborators</Link>
        </QuickLinks>
      </StyledPageContainer>
    </Layout>
  )
}

NotFoundPage.propTypes = {
  location: PropTypes.object.isRequired,
  data: PropTypes.object.isRequired,
}

export default NotFoundPage

export const pageQuery = graphql`
  query {
    publications: allMarkdownRemark(
      filter: { fileAbsolutePath: { regex: "/content/publications/" } }
      sort: { frontmatter: { date: DESC } }
    ) {
      edges {
        node {
          frontmatter {
            title
            slug
            venue
            date
            tags
          }
        }
      }
    }
  }
`

export const Head = ({ location }) => (
  <Seo title="Page Not Found" pathname={location.pathname} noindex />
)

Head.propTypes = {
  location: PropTypes.object.isRequired,
}
