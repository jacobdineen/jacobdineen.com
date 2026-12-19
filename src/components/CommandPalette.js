import React, { useState, useEffect, useMemo, useRef, useCallback } from "react"
import { useStaticQuery, graphql, navigate } from "gatsby"
import styled from "styled-components"
import { getPubYear } from "@utils/formatDate"

const SECTION_ITEMS = [
  {
    id: "section-publications",
    type: "section",
    title: "Publications",
    path: "/publications",
  },
  {
    id: "section-collaborators",
    type: "section",
    title: "Collaborators",
    path: "/collaborators",
  },
  {
    id: "section-education",
    type: "section",
    title: "Education",
    path: "/#education",
  },
  {
    id: "section-experience",
    type: "section",
    title: "Experience",
    path: "/#experience",
  },
  { id: "section-news", type: "section", title: "News", path: "/#news" },
  {
    id: "section-service",
    type: "section",
    title: "Service",
    path: "/#service",
  },
  { id: "section-cv", type: "section", title: "CV", path: "/#cv" },
]

const Backdrop = styled.div`
  position: fixed;
  inset: 0;
  background: ${({ theme }) =>
    theme.mode === "light" ? "rgba(17, 24, 39, 0.35)" : "rgba(0, 0, 0, 0.65)"};
  backdrop-filter: blur(2px);
  z-index: 1000;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding-top: 12vh;

  @media (max-width: 768px) {
    padding-top: 6vh;
  }
`

const Panel = styled.div`
  width: min(640px, calc(100vw - 32px));
  max-height: 70vh;
  background: ${({ theme }) => theme.colors[theme.mode].surface};
  border: 1px solid ${({ theme }) => theme.colors[theme.mode].border};
  border-radius: 8px;
  box-shadow: ${({ theme }) =>
    theme.mode === "light"
      ? "0 20px 50px rgba(17, 24, 39, 0.16)"
      : "0 20px 50px rgba(0, 0, 0, 0.5)"};
  display: flex;
  flex-direction: column;
  overflow: hidden;
`

const Input = styled.input`
  border: none;
  outline: none;
  background: transparent;
  color: ${({ theme }) => theme.colors[theme.mode].text};
  font-size: 0.98rem;
  font-family: var(--font-sans);
  padding: 16px 20px;
  border-bottom: 1px solid ${({ theme }) => theme.colors[theme.mode].border};
  border-radius: 0;

  &::placeholder {
    color: ${({ theme }) => theme.colors[theme.mode].textMuted};
  }
`

const ResultList = styled.ul`
  list-style: none;
  margin: 0;
  padding: 6px 0;
  overflow-y: auto;
  flex: 1;
`

const ResultItem = styled.li`
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 10px 20px;
  cursor: pointer;
  border-left: 2px solid
    ${({ $active, theme }) =>
      $active ? theme.colors[theme.mode].accent : "transparent"};
  background: ${({ $active, theme }) =>
    $active ? theme.colors[theme.mode].backgroundSecondary : "transparent"};

  .row {
    display: flex;
    align-items: baseline;
    gap: 10px;
    justify-content: space-between;
  }

  .title {
    font-family: var(--font-sans);
    font-size: 0.92rem;
    font-weight: 500;
    color: ${({ theme }) => theme.colors[theme.mode].text};
    line-height: 1.35;
    overflow: hidden;
    text-overflow: ellipsis;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
  }

  .type {
    font-family: var(--font-mono);
    font-size: 0.62rem;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: ${({ theme }) => theme.colors[theme.mode].textMuted};
    flex-shrink: 0;
  }

  .meta {
    font-size: 0.74rem;
    color: ${({ theme }) => theme.colors[theme.mode].textSecondary};
    line-height: 1.4;
  }
`

const Empty = styled.div`
  padding: 28px 20px;
  text-align: center;
  font-size: 0.85rem;
  color: ${({ theme }) => theme.colors[theme.mode].textMuted};
`

const Footer = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 12px;
  padding: 8px 16px;
  border-top: 1px solid ${({ theme }) => theme.colors[theme.mode].borderSubtle};
  font-family: var(--font-mono);
  font-size: 0.65rem;
  color: ${({ theme }) => theme.colors[theme.mode].textMuted};

  kbd {
    font-family: var(--font-mono);
    font-size: 0.65rem;
    padding: 1px 5px;
    border-radius: 3px;
    border: 1px solid ${({ theme }) => theme.colors[theme.mode].border};
    margin: 0 2px;
    color: inherit;
  }
`

const score = (haystack, needle) => {
  if (!needle) return 0
  const h = haystack.toLowerCase()
  const n = needle.toLowerCase()
  if (h === n) return 1000
  if (h.startsWith(n)) return 500
  const idx = h.indexOf(n)
  if (idx === -1) return -1
  return 200 - idx - h.length / 100
}

const CommandPalette = () => {
  const data = useStaticQuery(graphql`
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
              authors
              venue
              date
              tags
            }
          }
        }
      }
    }
  `)

  const items = useMemo(() => {
    const pubs = data.publications.edges
      .filter(({ node }) => node.frontmatter.slug)
      .map(({ node }, i) => {
        const fm = node.frontmatter
        const year = getPubYear(fm.date) || ""
        return {
          id: `pub-${i}`,
          type: "paper",
          title: fm.title,
          path: fm.slug,
          meta: [fm.venue, year].filter(Boolean).join(" · "),
          searchText: `${fm.title || ""} ${fm.authors || ""} ${
            fm.venue || ""
          } ${(fm.tags || []).join(" ")}`,
        }
      })
    const sections = SECTION_ITEMS.map(s => ({
      ...s,
      meta: "",
      searchText: s.title,
    }))
    return [...sections, ...pubs]
  }, [data])

  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState("")
  const [activeIndex, setActiveIndex] = useState(0)

  const inputRef = useRef(null)
  const listRef = useRef(null)
  const prevFocusRef = useRef(null)

  const filtered = useMemo(() => {
    const q = query.trim()
    if (!q) return items.slice(0, 30)
    return items
      .map(item => ({ item, s: score(item.searchText, q) }))
      .filter(({ s }) => s > -1)
      .sort((a, b) => b.s - a.s)
      .slice(0, 30)
      .map(({ item }) => item)
  }, [items, query])

  useEffect(() => {
    setActiveIndex(0)
  }, [query, open])

  const close = useCallback(() => {
    setOpen(false)
    setQuery("")
    const prev = prevFocusRef.current
    prevFocusRef.current = null
    if (prev && typeof prev.focus === "function") {
      requestAnimationFrame(() => prev.focus())
    }
  }, [])

  const select = useCallback(
    item => {
      if (!item) return
      close()
      if (item.path.startsWith("/#")) {
        const section = item.path.slice(2)
        if (typeof window !== "undefined") {
          window.dispatchEvent(
            new CustomEvent("site-jump-section", { detail: section })
          )
        }
      } else {
        navigate(item.path)
      }
    },
    [close]
  )

  useEffect(() => {
    const onKey = e => {
      const isMac = /Mac/.test(navigator.platform)
      const mod = isMac ? e.metaKey : e.ctrlKey
      if (mod && e.key.toLowerCase() === "k") {
        e.preventDefault()
        setOpen(o => !o)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  useEffect(() => {
    if (open) {
      if (typeof document !== "undefined") {
        prevFocusRef.current = document.activeElement
      }
      requestAnimationFrame(() => inputRef.current?.focus())
    }
  }, [open])

  useEffect(() => {
    if (!open || !listRef.current) return
    const el = listRef.current.children[activeIndex]
    if (el && el.scrollIntoView) {
      el.scrollIntoView({ block: "nearest" })
    }
  }, [activeIndex, open])

  const onInputKey = e => {
    if (e.key === "ArrowDown") {
      e.preventDefault()
      setActiveIndex(i => Math.min(i + 1, Math.max(0, filtered.length - 1)))
    } else if (e.key === "ArrowUp") {
      e.preventDefault()
      setActiveIndex(i => Math.max(i - 1, 0))
    } else if (e.key === "Enter") {
      e.preventDefault()
      select(filtered[activeIndex])
    } else if (e.key === "Escape") {
      e.preventDefault()
      close()
    } else if (e.key === "Tab") {
      e.preventDefault()
    }
  }

  useEffect(() => {
    const onOpen = () => setOpen(true)
    window.addEventListener("open-command-palette", onOpen)
    return () => window.removeEventListener("open-command-palette", onOpen)
  }, [])

  return (
    <>
      {open && (
        <Backdrop onMouseDown={close}>
          <Panel
            role="dialog"
            aria-modal="true"
            aria-label="Search site"
            onMouseDown={e => e.stopPropagation()}
          >
            <Input
              ref={inputRef}
              type="text"
              role="combobox"
              aria-expanded={filtered.length > 0}
              aria-controls="cmdk-list"
              aria-autocomplete="list"
              aria-activedescendant={
                filtered[activeIndex] ? `cmdk-${activeIndex}` : undefined
              }
              value={query}
              onChange={e => setQuery(e.target.value)}
              onKeyDown={onInputKey}
              placeholder="Search publications and sections…"
              aria-label="Search publications and sections"
            />
            {filtered.length === 0 ? (
              <Empty>No matches</Empty>
            ) : (
              <ResultList
                ref={listRef}
                id="cmdk-list"
                role="listbox"
                aria-label="Search results"
              >
                {filtered.map((item, i) => (
                  <ResultItem
                    key={item.id}
                    id={`cmdk-${i}`}
                    role="option"
                    aria-selected={i === activeIndex}
                    $active={i === activeIndex}
                    onMouseEnter={() => setActiveIndex(i)}
                    onMouseDown={e => {
                      e.preventDefault()
                      select(item)
                    }}
                  >
                    <div className="row">
                      <span className="title">{item.title}</span>
                      <span className="type">{item.type}</span>
                    </div>
                    {item.meta && <span className="meta">{item.meta}</span>}
                  </ResultItem>
                ))}
              </ResultList>
            )}
            <Footer>
              <span>
                <kbd>↑</kbd>
                <kbd>↓</kbd> navigate <kbd>Enter</kbd> select
              </span>
              <span>
                <kbd>Esc</kbd> close
              </span>
            </Footer>
          </Panel>
        </Backdrop>
      )}
    </>
  )
}

export default CommandPalette
