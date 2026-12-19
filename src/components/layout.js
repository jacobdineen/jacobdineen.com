import React, {
  useState,
  useEffect,
  useLayoutEffect,
  useRef,
  useCallback,
} from "react"
import { navigate, Link } from "gatsby"
import PropTypes from "prop-types"
import styled, { ThemeProvider } from "styled-components"
import { CommandPalette, Footer } from "@components"
import theme from "@styles/theme"
import GlobalStyle from "@styles/GlobalStyle"
import { Analytics } from "@vercel/analytics/react"
import { SpeedInsights } from "@vercel/speed-insights/react"

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect

const HOME_SECTIONS = ["experience", "news", "service", "cv"]

const EXPERIENCE_TABS = {
  publications: { scrollTo: "experience", tab: "publications" },
  education: { scrollTo: "experience", tab: "education" },
  experience: { scrollTo: "experience", tab: "jobs" },
}

const StyledSkipLink = styled.a`
  position: absolute;
  top: -48px;
  left: 8px;
  z-index: 999999;
  color: #ffffff;
  background: ${({ theme }) => theme.colors[theme.mode].accent};
  padding: 8px 16px;
  text-decoration: none;
  border-radius: 4px;
  font-weight: 500;
  font-size: 0.88rem;
  font-family: var(--font-sans);
  transition: top 0.16s ease;

  &:focus {
    top: 8px;
    outline: 2px solid ${({ theme }) => theme.colors[theme.mode].accent};
    outline-offset: 2px;
  }
`

const StyledContainer = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  width: 100%;
  background: ${({ theme }) => theme.colors[theme.mode].background};
  color: ${({ theme }) => theme.colors[theme.mode].text};
  transition: background-color 0.18s ease, color 0.18s ease;
`

const StyledHeader = styled.header`
  position: sticky;
  top: 0;
  z-index: 100;
  width: 100%;
  background: ${({ theme }) =>
    theme.mode === "light"
      ? "rgba(255, 255, 255, 0.92)"
      : "rgba(15, 17, 21, 0.92)"};
  backdrop-filter: saturate(180%) blur(10px);
  -webkit-backdrop-filter: saturate(180%) blur(10px);
  border-bottom: 1px solid ${({ theme }) => theme.colors[theme.mode].border};
  transition: background-color 0.18s ease, border-color 0.18s ease;

  .nav-inner {
    max-width: 820px;
    margin: 0 auto;
    padding: 0 24px;
    min-height: 56px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;

    @media (max-width: 860px) and (min-width: 768px) {
      gap: 12px;
    }

    @media (max-width: 767px) {
      padding: 0 16px;
      min-height: auto;
      flex-wrap: wrap;
      gap: 0;
    }
  }

  .brand {
    font-family: var(--font-sans);
    font-size: 0.95rem;
    font-weight: 600;
    letter-spacing: -0.015em;
    color: ${({ theme }) => theme.colors[theme.mode].text};
    text-decoration: none;
    white-space: nowrap;
    flex-shrink: 0;
    margin-right: auto;
    transition: color 0.15s ease;

    &:hover {
      color: ${({ theme }) => theme.colors[theme.mode].accent};
    }

    &:after {
      display: none;
    }

    @media (max-width: 767px) {
      order: 1;
      padding: 12px 0;
    }
  }

  nav {
    display: flex;
    align-items: center;

    @media (max-width: 767px) {
      order: 3;
      width: 100%;
      border-top: 1px solid
        ${({ theme }) => theme.colors[theme.mode].borderSubtle};
      padding: 7px 0 9px;
      overflow-x: auto;
      overflow-y: hidden;
      -webkit-overflow-scrolling: touch;
      scrollbar-width: none;
      -ms-overflow-style: none;

      &::-webkit-scrollbar {
        display: none;
      }
    }

    ul {
      list-style: none;
      margin: 0;
      padding: 0;
      display: flex;
      align-items: center;
      gap: 16px;

      @media (max-width: 860px) and (min-width: 768px) {
        gap: 12px;
      }

      @media (max-width: 767px) {
        gap: 16px;
      }

      li {
        flex-shrink: 0;
      }
    }

    a {
      display: inline-block;
      font-family: var(--font-sans);
      font-size: 0.84rem;
      font-weight: 400;
      color: ${({ theme }) => theme.colors[theme.mode].textSecondary};
      text-decoration: none;
      white-space: nowrap;
      line-height: 1.4;
      transition: color 0.15s ease;

      &:hover {
        color: ${({ theme }) => theme.colors[theme.mode].text};
      }

      &.active {
        color: ${({ theme }) => theme.colors[theme.mode].accent};
        font-weight: 500;
      }

      &:after {
        display: none;
      }
    }
  }

  .nav-actions {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-shrink: 0;
    padding-left: 12px;
    border-left: 1px solid ${({ theme }) => theme.colors[theme.mode].border};

    @media (max-width: 767px) {
      order: 2;
      padding-left: 0;
      border-left: none;
    }
  }
`

const SearchButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 30px;
  padding: 0 9px;
  border-radius: 5px;
  border: 1px solid ${({ theme }) => theme.colors[theme.mode].border};
  background: ${({ theme }) => theme.colors[theme.mode].backgroundSecondary};
  color: ${({ theme }) => theme.colors[theme.mode].textSecondary};
  font-family: var(--font-sans);
  font-size: 0.78rem;
  font-weight: 400;
  cursor: pointer;
  white-space: nowrap;
  transition: color 0.15s ease, border-color 0.15s ease,
    background-color 0.15s ease;

  &:hover {
    color: ${({ theme }) => theme.colors[theme.mode].text};
    border-color: ${({ theme }) => theme.colors[theme.mode].borderStrong};
  }

  svg {
    width: 13px;
    height: 13px;
    flex-shrink: 0;
    fill: none;
  }

  .keys {
    display: inline-flex;
    align-items: center;
    gap: 2px;
    margin-left: 2px;

    @media (max-width: 767px) {
      display: none;
    }
  }

  kbd {
    font-family: var(--font-mono);
    font-size: 0.65rem;
    line-height: 1.2;
    padding: 1px 4px;
    border-radius: 3px;
    border: 1px solid ${({ theme }) => theme.colors[theme.mode].border};
    background: ${({ theme }) => theme.colors[theme.mode].background};
    color: ${({ theme }) => theme.colors[theme.mode].textMuted};
  }

  .search-label {
    @media (max-width: 380px) {
      position: absolute;
      width: 1px;
      height: 1px;
      padding: 0;
      margin: -1px;
      overflow: hidden;
      clip: rect(0, 0, 0, 0);
      white-space: nowrap;
      border: 0;
    }
  }
`

const ThemeToggleButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  padding: 0;
  border-radius: 5px;
  border: 1px solid ${({ theme }) => theme.colors[theme.mode].border};
  background: transparent;
  color: ${({ theme }) => theme.colors[theme.mode].textSecondary};
  cursor: pointer;
  flex-shrink: 0;
  transition: color 0.15s ease, border-color 0.15s ease,
    background-color 0.15s ease;

  &:hover {
    color: ${({ theme }) => theme.colors[theme.mode].text};
    border-color: ${({ theme }) => theme.colors[theme.mode].borderStrong};
    background: ${({ theme }) => theme.colors[theme.mode].backgroundSecondary};
  }

  svg {
    width: 15px;
    height: 15px;
    fill: none;
  }
`

const StyledMainContent = styled.main`
  width: 100%;
  max-width: 820px;
  margin: 0 auto;
  padding: 36px 24px 64px;
  flex: 1;
  display: flex;
  flex-direction: column;
  position: relative;

  @media (max-width: 767px) {
    padding: 24px 16px 48px;
  }
`

const BackToTopButton = styled.button`
  position: fixed;
  bottom: calc(16px + env(safe-area-inset-bottom, 0px));
  right: 16px;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors[theme.mode].surface};
  color: ${({ theme }) => theme.colors[theme.mode].text};
  border: 1px solid ${({ theme }) => theme.colors[theme.mode].border};
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  box-shadow: 0 2px 10px rgba(17, 24, 39, 0.12);
  transition: opacity 0.2s ease, transform 0.2s ease, border-color 0.15s ease,
    color 0.15s ease;
  z-index: 90;
  opacity: ${({ $visible }) => ($visible ? 1 : 0)};
  transform: ${({ $visible }) => ($visible ? "scale(1)" : "scale(0.88)")};
  pointer-events: ${({ $visible }) => ($visible ? "auto" : "none")};

  @media (min-width: 768px) {
    display: none;
  }

  &:hover {
    border-color: ${({ theme }) => theme.colors[theme.mode].accent};
    color: ${({ theme }) => theme.colors[theme.mode].accent};
  }
`

const scrollToSection = element => {
  const header = document.querySelector("header")
  const headerHeight = header ? header.getBoundingClientRect().height : 56
  window.scrollTo({
    top:
      element.getBoundingClientRect().top + window.scrollY - headerHeight - 16,
    behavior: "smooth",
  })
}

let hasHydrated = false

const readSavedTheme = () => {
  try {
    return localStorage.getItem("theme") === "dark" ? "dark" : "light"
  } catch (e) {
    return "light"
  }
}

const Layout = ({ children, location }) => {
  const [activeSection, setActiveSection] = useState("")
  const [showBackToTop, setShowBackToTop] = useState(false)
  const [modKey, setModKey] = useState("Ctrl")
  const isScrollingRef = useRef(false)

  useEffect(() => {
    if (typeof navigator !== "undefined" && /Mac/.test(navigator.platform)) {
      setModKey("⌘")
    }
  }, [])

  const [themeMode, setThemeMode] = useState(() =>
    hasHydrated ? readSavedTheme() : "light"
  )
  const skipThemeSave = useRef(!hasHydrated)

  useIsomorphicLayoutEffect(() => {
    if (hasHydrated) return
    hasHydrated = true
    const saved = readSavedTheme()
    if (saved !== "light") setThemeMode(saved)
  }, [])

  // Temporarily force light theme while printing
  const printRestoreRef = useRef(null)
  useEffect(() => {
    const onBeforePrint = () => {
      setThemeMode(curr => {
        if (curr === "dark") {
          printRestoreRef.current = "dark"
          skipThemeSave.current = true
          return "light"
        }
        return curr
      })
    }
    const onAfterPrint = () => {
      if (printRestoreRef.current === "dark") {
        printRestoreRef.current = null
        skipThemeSave.current = true
        setThemeMode("dark")
      }
    }
    window.addEventListener("beforeprint", onBeforePrint)
    window.addEventListener("afterprint", onAfterPrint)
    return () => {
      window.removeEventListener("beforeprint", onBeforePrint)
      window.removeEventListener("afterprint", onAfterPrint)
    }
  }, [])

  // Back to Top (mobile only)
  useEffect(() => {
    let lastY = window.scrollY
    const handleScroll = () => {
      const y = window.scrollY
      if (window.innerWidth < 768) {
        if (y <= 400) setShowBackToTop(false)
        else if (y < lastY - 4) setShowBackToTop(true)
        else if (y > lastY + 4) setShowBackToTop(false)
      }
      lastY = y
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  // Update active section based on scroll position on the home page
  useEffect(() => {
    if (!location || location.pathname !== "/") return undefined

    const handleScroll = () => {
      if (isScrollingRef.current) return

      if (window.scrollY < 80) {
        setActiveSection("")
        return
      }

      const sectionElements = HOME_SECTIONS.map(section => ({
        id: section,
        element: document.getElementById(section),
      })).filter(item => item.element)

      if (sectionElements.length === 0) return

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24
      ) {
        setActiveSection("cv")
        return
      }

      const scrollPosition = window.scrollY + window.innerHeight / 3

      for (const { id, element } of sectionElements) {
        const rect = element.getBoundingClientRect()
        const top = rect.top + window.scrollY
        const bottom = top + rect.height
        if (scrollPosition >= top && scrollPosition < bottom) {
          if (id === "experience") {
            const tab = element.getAttribute("data-tab")
            setActiveSection(
              tab === "publications" ? "publications" : "experience"
            )
            return
          }
          if (id === "service") {
            setActiveSection("")
            return
          }
          setActiveSection(id)
          return
        }
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [location])

  // Keep mobile browser bar color synced with active theme
  useEffect(() => {
    const color =
      themeMode === "dark"
        ? theme.colors.dark.background
        : theme.colors.light.background
    const apply = () => {
      const bar = document.querySelector('meta[name="theme-color"]')
      if (bar && bar.getAttribute("content") !== color) {
        bar.setAttribute("content", color)
      }
    }
    apply()
    const observer = new MutationObserver(apply)
    observer.observe(document.head, { childList: true })
    return () => observer.disconnect()
  }, [themeMode])

  // Persist theme preference & body class
  useEffect(() => {
    if (typeof window !== "undefined") {
      if (skipThemeSave.current) {
        skipThemeSave.current = false
      } else {
        try {
          localStorage.setItem("theme", themeMode)
        } catch (e) {
          // Storage unavailable in private browsing
        }
      }
      const root = document.documentElement
      if (themeMode === "dark") {
        root.style.colorScheme = "dark"
        root.style.backgroundColor = theme.colors.dark.background
        document.body.classList.add("dark-mode")
        document.body.classList.remove("light-mode")
      } else {
        root.style.colorScheme = "light"
        root.style.backgroundColor = theme.colors.light.background
        document.body.classList.add("light-mode")
        document.body.classList.remove("dark-mode")
      }
    }
  }, [themeMode])

  // Highlight standalone-page link on its route
  useEffect(() => {
    if (!location) return
    if (location.pathname.startsWith("/publications")) {
      setActiveSection("publications")
    } else if (location.pathname.startsWith("/collaborators")) {
      setActiveSection("collaborators")
    } else if (location.pathname === "/" && !location.hash) {
      setActiveSection("")
    }
  }, [location])

  // Handle hash-based navigation on home page (including from CommandPalette)
  useEffect(() => {
    if (location && location.pathname === "/" && location.hash) {
      const sectionId = location.hash.replace("#", "")
      const tabConfig = EXPERIENCE_TABS[sectionId]
      const targetId = tabConfig ? tabConfig.scrollTo : sectionId
      const timeoutId = setTimeout(() => {
        const element = document.getElementById(targetId)
        if (element) {
          scrollToSection(element)
          setActiveSection(sectionId)
          if (tabConfig) {
            window.dispatchEvent(
              new CustomEvent("experience-tab", { detail: tabConfig.tab })
            )
          }
        }
      }, 100)

      return () => clearTimeout(timeoutId)
    }
    return undefined
  }, [location])

  const jumpToHomeSection = useCallback(
    section => {
      const tabConfig = EXPERIENCE_TABS[section]
      const targetSection = tabConfig ? tabConfig.scrollTo : section
      const isHomePage = location && location.pathname === "/"
      if (!isHomePage) {
        navigate(`/#${section}`)
        return
      }

      setActiveSection(section)
      isScrollingRef.current = true

      if (tabConfig) {
        window.dispatchEvent(
          new CustomEvent("experience-tab", { detail: tabConfig.tab })
        )
      }
      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, "", `#${section}`)
      }

      const element = document.getElementById(targetSection)
      if (element) scrollToSection(element)

      setTimeout(() => {
        isScrollingRef.current = false
      }, 600)
    },
    [location]
  )

  // Allow CommandPalette to trigger smooth in-page jumps without a hard reload
  useEffect(() => {
    const onJump = e => {
      if (e.detail) jumpToHomeSection(e.detail)
    }
    window.addEventListener("site-jump-section", onJump)
    return () => window.removeEventListener("site-jump-section", onJump)
  }, [jumpToHomeSection])

  const handleSectionClick = (e, section) => {
    e.preventDefault()
    jumpToHomeSection(section)
  }

  const toggleTheme = () => {
    setThemeMode(prev => (prev === "dark" ? "light" : "dark"))
  }

  return (
    <ThemeProvider theme={{ ...theme, mode: themeMode }}>
      <GlobalStyle />
      <StyledSkipLink href="#content">Skip to main content</StyledSkipLink>
      <Analytics />
      <SpeedInsights />
      <StyledContainer>
        <StyledHeader>
          <div className="nav-inner">
            <Link to="/" className="brand">
              Jacob Dineen
            </Link>
            <nav aria-label="Main navigation">
              <ul>
                <li>
                  <Link
                    to="/publications"
                    className={
                      activeSection === "publications" ? "active" : undefined
                    }
                    aria-current={
                      location && location.pathname.startsWith("/publications")
                        ? "page"
                        : undefined
                    }
                    onClick={e => {
                      if (
                        location &&
                        location.pathname === "/" &&
                        !e.metaKey &&
                        !e.ctrlKey &&
                        !e.shiftKey &&
                        !e.altKey &&
                        e.button === 0
                      ) {
                        handleSectionClick(e, "publications")
                      }
                    }}
                  >
                    Publications
                  </Link>
                </li>
                <li>
                  <a
                    href="/#experience"
                    className={
                      activeSection === "experience" ||
                      activeSection === "education"
                        ? "active"
                        : undefined
                    }
                    onClick={e => handleSectionClick(e, "experience")}
                  >
                    Experience
                  </a>
                </li>
                <li>
                  <a
                    href="/#news"
                    className={activeSection === "news" ? "active" : undefined}
                    onClick={e => handleSectionClick(e, "news")}
                  >
                    News
                  </a>
                </li>
                <li>
                  <a
                    href="/#cv"
                    className={activeSection === "cv" ? "active" : undefined}
                    onClick={e => handleSectionClick(e, "cv")}
                  >
                    CV
                  </a>
                </li>
                <li>
                  <Link
                    to="/collaborators"
                    className={
                      activeSection === "collaborators" ? "active" : undefined
                    }
                    aria-current={
                      activeSection === "collaborators" ? "page" : undefined
                    }
                  >
                    Collaborators
                  </Link>
                </li>
              </ul>
            </nav>
            <div className="nav-actions">
              <SearchButton
                type="button"
                onClick={() =>
                  window.dispatchEvent(new CustomEvent("open-command-palette"))
                }
                title={`Search (${modKey}+K)`}
              >
                <svg
                  className="feather"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
                <span className="search-label">Search</span>
                <span className="keys" aria-hidden="true">
                  <kbd>{modKey}</kbd>
                  <kbd>K</kbd>
                </span>
              </SearchButton>
              <ThemeToggleButton
                type="button"
                onClick={toggleTheme}
                aria-label={`Switch to ${
                  themeMode === "dark" ? "light" : "dark"
                } theme`}
                title={`Switch to ${
                  themeMode === "dark" ? "light" : "dark"
                } mode`}
              >
                {themeMode === "dark" ? (
                  <svg
                    className="feather"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="5" />
                    <line x1="12" y1="1" x2="12" y2="3" />
                    <line x1="12" y1="21" x2="12" y2="23" />
                    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                    <line x1="1" y1="12" x2="3" y2="12" />
                    <line x1="21" y1="12" x2="23" y2="12" />
                    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                  </svg>
                ) : (
                  <svg
                    className="feather"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                  </svg>
                )}
              </ThemeToggleButton>
            </div>
          </div>
        </StyledHeader>
        <StyledMainContent id="content">{children}</StyledMainContent>
        <Footer />
        <BackToTopButton
          type="button"
          $visible={showBackToTop}
          onClick={scrollToTop}
          aria-label="Back to top"
        >
          ↑
        </BackToTopButton>
        <CommandPalette />
      </StyledContainer>
    </ThemeProvider>
  )
}

Layout.propTypes = {
  children: PropTypes.node.isRequired,
  location: PropTypes.object.isRequired,
}

export default Layout
