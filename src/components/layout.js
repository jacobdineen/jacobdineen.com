import React, { useState, useEffect, useRef } from "react"
import { navigate, Link } from "gatsby"
import PropTypes from "prop-types"
import styled, { ThemeProvider } from "styled-components"
import { CommandPalette } from "@components"
import theme from "@styles/theme"
import GlobalStyle from "@styles/GlobalStyle"
import About from "@components/sections/about"
import { Analytics } from "@vercel/analytics/react"
import { SpeedInsights } from "@vercel/speed-insights/react"

const sections = [
  "publications",
  "education",
  "experience",
  "collaborators",
  "news",
  "cv",
  "contact",
]

const sectionGroups = [
  ["publications", "education", "experience"],
  ["collaborators"],
  ["news", "cv", "contact"],
]

const STANDALONE_PAGES = {
  publications: "/publications",
  collaborators: "/collaborators",
}

const EXPERIENCE_TABS = {
  education: { scrollTo: "experience", tab: "education" },
  experience: { scrollTo: "experience", tab: "jobs" },
}

const isDetailPage = pathname => {
  if (!pathname) return false
  return /^\/publications\/[^/]+/.test(pathname)
}

const StyledMinimalHeader = styled.header`
  display: none;

  @media (max-width: 767px) {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 12px 16px;
    background: ${({ theme }) => theme.colors[theme.mode].backgroundSecondary};
    border-bottom: 1px solid ${({ theme }) => theme.colors[theme.mode].border};
    position: sticky;
    top: 0;
    z-index: 100;
  }

  .back-link {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    min-height: 32px;
    color: ${({ theme }) => theme.colors[theme.mode].accent};
    font-size: 0.88rem;
    font-weight: 500;
    text-decoration: none;
    font-family: var(--font-sans);

    &:hover {
      color: ${({ theme }) => theme.colors[theme.mode].accentHover};
    }

    &:after {
      display: none;
    }
  }

  .header-right {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .site-name {
    font-size: 1.05rem;
    font-weight: 500;
    color: ${({ theme }) => theme.colors[theme.mode].text};
    font-family: var(--font-serif);
    letter-spacing: -0.015em;
    font-optical-sizing: auto;
  }
`

const MobileThemeButton = styled.button`
  display: none;

  @media (max-width: 767px) {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 4px 9px;
    border-radius: 4px;
    border: 1px solid ${({ theme }) => theme.colors[theme.mode].border};
    background: transparent;
    color: ${({ theme }) => theme.colors[theme.mode].textSecondary};
    font-family: var(--font-mono);
    font-size: 0.64rem;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    cursor: pointer;
    flex-shrink: 0;
    transition: color 0.15s ease, border-color 0.15s ease;

    &:hover {
      color: ${({ theme }) => theme.colors[theme.mode].text};
      border-color: ${({ theme }) => theme.colors[theme.mode].borderStrong};
    }
  }
`

const StyledSkipLink = styled.a`
  position: absolute;
  top: -40px;
  left: 6px;
  z-index: 999999;
  color: #faf8f4;
  background: ${({ theme }) => theme.colors[theme.mode].accent};
  padding: 8px 16px;
  text-decoration: none;
  border-radius: 4px;
  font-weight: 500;
  font-size: 0.88rem;
  font-family: var(--font-sans);
  transition: top 0.2s ease;

  &:focus {
    top: 6px;
    outline: 2px solid ${({ theme }) => theme.colors[theme.mode].accent};
    outline-offset: 2px;
  }
`

const StyledContainer = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  position: relative;

  /* Mobile: normal document flow. Avoid overflow-x:hidden — it breaks sticky. */
  @media (max-width: 767px) {
    overflow: visible;
  }

  /* Desktop: fixed sidebar layout */
  @media (min-width: 768px) {
    flex-direction: row;
    height: 100vh;
    overflow: hidden;
  }
`

const StyledSidebar = styled.aside`
  width: 100%;
  padding: 12px 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  background: ${({ theme }) =>
    theme.mode === "light"
      ? "rgba(242, 239, 232, 0.94)"
      : "rgba(26, 24, 22, 0.94)"};
  backdrop-filter: saturate(160%) blur(12px);
  -webkit-backdrop-filter: saturate(160%) blur(12px);
  border-bottom: 1px solid ${({ theme }) => theme.colors[theme.mode].border};
  z-index: 50;
  flex-shrink: 0;
  transition: background-color 0.18s ease, border-color 0.18s ease;

  @media (max-width: 767px) {
    position: sticky;
    top: 0;
    padding: 10px 14px 8px;
  }

  ${({ $hideOnMobile }) =>
    $hideOnMobile &&
    `
    @media (max-width: 767px) {
      display: none;
    }
  `}

  @media (min-width: 768px) {
    width: 280px;
    height: 100vh;
    position: fixed;
    padding: 36px 24px;
    justify-content: center;
    overflow-y: auto;
    -webkit-overflow-scrolling: touch;
    background: ${({ theme }) => theme.colors[theme.mode].backgroundSecondary};
    backdrop-filter: none;
    -webkit-backdrop-filter: none;
    border-bottom: none;
    border-right: 1px solid ${({ theme }) => theme.colors[theme.mode].border};
  }

  @media (min-width: 1080px) {
    width: 310px;
    padding: 44px 32px;
  }

  @media (min-width: 768px) and (max-height: 780px) {
    justify-content: flex-start;
  }

  .mobile-top-row {
    width: 100%;
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 10px;

    @media (min-width: 768px) {
      display: block;
    }
  }

  nav {
    width: 100%;
    margin: 24px 0 20px;

    ul {
      list-style: none;
      padding: 0;
      margin: 0 auto;
      display: flex;
      flex-direction: column;
      align-items: stretch;
      width: 100%;
      gap: 0;
      max-width: 196px;

      li {
        width: 100%;
        text-align: left;
      }
    }

    @media (max-width: 767px) {
      margin: 8px 0 0;
      padding-top: 6px;
      border-top: 1px solid
        ${({ theme }) => theme.colors[theme.mode].borderSubtle};

      ul {
        flex-direction: row;
        flex-wrap: wrap;
        justify-content: center;
        max-width: none;
        gap: 2px;
        overflow-x: auto;
        overflow-y: hidden;
        -webkit-overflow-scrolling: touch;
        scrollbar-width: none;
        -ms-overflow-style: none;
        padding: 0 2px;

        &::-webkit-scrollbar {
          display: none;
        }

        li {
          width: auto;
          flex-shrink: 0;
        }
      }
    }
  }
`

const StyledMainContent = styled.main`
  width: 100%;
  padding: 28px 18px 40px;
  display: flex;
  flex-direction: column;
  z-index: 10;
  background: ${({ theme }) => theme.colors[theme.mode].background};
  color: ${({ theme }) => theme.colors[theme.mode].text};
  flex: 1;
  position: relative;
  transition: background-color 0.18s ease, color 0.18s ease;

  @media (max-width: 767px) {
    overflow: visible;
    min-height: auto;
  }

  @media (min-width: 768px) {
    margin-left: 280px;
    width: calc(100% - 280px);
    padding: 52px 44px 64px;
    height: 100vh;
    overflow-y: auto;
    overflow-x: hidden;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: thin;
  }

  @media (min-width: 1080px) {
    margin-left: 310px;
    width: calc(100% - 310px);
    padding: 64px 68px 80px;
  }
`

const SidebarSearchButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  width: 100%;
  max-width: 196px;
  padding: 6px 10px;
  margin-top: 8px;
  border-radius: 4px;
  border: 1px solid ${({ theme }) => theme.colors[theme.mode].border};
  background: ${({ theme }) => theme.colors[theme.mode].background};
  color: ${({ theme }) => theme.colors[theme.mode].textMuted};
  font-family: var(--font-mono);
  font-size: 0.68rem;
  cursor: pointer;
  transition: color 0.15s ease, border-color 0.15s ease;

  &:hover {
    color: ${({ theme }) => theme.colors[theme.mode].accent};
    border-color: ${({ theme }) => theme.colors[theme.mode].accent};
  }

  .keys {
    display: inline-flex;
    gap: 2px;
  }

  kbd {
    font-family: var(--font-mono);
    font-size: 0.62rem;
    padding: 0 4px;
    border-radius: 3px;
    border: 1px solid ${({ theme }) => theme.colors[theme.mode].border};
    color: inherit;
  }

  @media (max-width: 767px) {
    display: none;
  }
`

const ToggleWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  margin-top: 20px;
  padding-top: 16px;
  border-top: 1px solid ${({ theme }) => theme.colors[theme.mode].borderSubtle};
  width: 100%;
  max-width: 196px;
  flex-shrink: 0;

  @media (max-width: 767px) {
    display: none;
  }

  .theme-label {
    font-size: 0.68rem;
    font-weight: 400;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    font-family: var(--font-mono);
    color: ${({ theme }) => theme.colors[theme.mode].textMuted};
    min-width: 38px;
    text-align: right;
  }
`

const ToggleLabel = styled.label`
  position: relative;
  display: inline-block;
  width: 44px;
  height: 24px;
  cursor: pointer;
`

const ToggleInput = styled.input`
  opacity: 0;
  width: 0;
  height: 0;

  &:checked + span {
    background: ${({ theme }) => theme.colors[theme.mode].accent};
  }

  &:checked + span:before {
    transform: translateX(20px);
  }

  &:focus-visible + span {
    box-shadow: 0 0 0 3px ${({ theme }) => theme.colors[theme.mode].accentSoft};
  }
`

const Slider = styled.span`
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: ${({ theme }) => theme.colors[theme.mode].border};
  transition: background-color 0.2s ease;
  border-radius: 24px;

  &:before {
    position: absolute;
    content: "";
    height: 18px;
    width: 18px;
    left: 3px;
    bottom: 3px;
    background: #faf8f4;
    transition: transform 0.2s ease;
    border-radius: 50%;
    box-shadow: 0 1px 2px rgba(26, 25, 23, 0.22);
  }
`

const BackToTopButton = styled.button`
  position: fixed;
  bottom: calc(16px + env(safe-area-inset-bottom, 0px));
  right: 16px;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors[theme.mode].text};
  color: ${({ theme }) => theme.colors[theme.mode].background};
  border: 1px solid ${({ theme }) => theme.colors[theme.mode].border};
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  box-shadow: 0 4px 14px rgba(20, 19, 17, 0.18);
  transition: opacity 0.2s ease, transform 0.2s ease;
  z-index: 100;
  opacity: ${({ $visible }) => ($visible ? 1 : 0)};
  transform: ${({ $visible }) => ($visible ? "scale(1)" : "scale(0.85)")};
  pointer-events: ${({ $visible }) => ($visible ? "auto" : "none")};

  @media (min-width: 768px) {
    display: none;
  }

  &:hover {
    background: ${({ theme }) => theme.colors[theme.mode].accent};
    color: #faf8f4;
  }
`

const StyledTabButton = styled.button`
  position: relative;
  display: inline-flex;
  align-items: baseline;
  font-family: var(--font-mono);
  font-size: 0.7rem;
  font-weight: ${({ $isActive }) => ($isActive ? 500 : 400)};
  letter-spacing: 0.15em;
  text-transform: uppercase;
  border: none;
  background: transparent;
  padding: 7px 0 7px 22px;
  cursor: pointer;
  outline: none;
  white-space: nowrap;
  transition: color 0.16s ease, letter-spacing 0.2s ease;
  width: 100%;

  color: ${({ $isActive, theme }) =>
    $isActive
      ? theme.colors[theme.mode].text
      : theme.colors[theme.mode].textSecondary};

  &::before {
    content: "";
    position: absolute;
    left: 0;
    top: 50%;
    transform: translateY(-50%);
    width: ${({ $isActive }) => ($isActive ? "14px" : "6px")};
    height: ${({ $isActive }) => ($isActive ? "1.5px" : "1px")};
    background: ${({ $isActive, theme }) =>
      $isActive
        ? theme.colors[theme.mode].accent
        : theme.colors[theme.mode].borderStrong};
    transition: width 0.22s cubic-bezier(0.22, 1, 0.36, 1),
      background-color 0.16s ease;
  }

  &:hover {
    color: ${({ theme }) => theme.colors[theme.mode].text};
    letter-spacing: 0.17em;
  }

  &:hover::before {
    width: 14px;
    background: ${({ theme }) => theme.colors[theme.mode].accent};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors[theme.mode].accent};
    outline-offset: 3px;
    border-radius: 2px;
  }

  @media (max-width: 767px) {
    font-size: 0.62rem;
    letter-spacing: 0.12em;
    padding: 5px 9px;
    justify-content: center;
    width: auto;
    color: ${({ $isActive, theme }) =>
      $isActive
        ? theme.colors[theme.mode].accent
        : theme.colors[theme.mode].textSecondary};

    &::before {
      display: none;
    }

    &:hover {
      letter-spacing: 0.12em;
    }
  }
`

const StyledGroupGap = styled.li`
  list-style: none;
  width: 100%;
  height: 14px;
  pointer-events: none;

  @media (max-width: 767px) {
    width: 10px;
    height: 1px;
    flex-shrink: 0;
  }
`

const ToggleSwitch = ({ label, onChange, initialChecked }) => {
  const [checked, setChecked] = useState(initialChecked)

  useEffect(() => {
    setChecked(initialChecked)
  }, [initialChecked])

  const handleChange = () => {
    const newValue = !checked
    setChecked(newValue)
    if (onChange) {
      onChange(newValue)
    }
  }

  return (
    <ToggleWrapper>
      <span className="theme-label">{label}</span>
      <ToggleLabel>
        <ToggleInput
          type="checkbox"
          checked={checked}
          onChange={handleChange}
          aria-label={`Switch to ${checked ? "light" : "dark"} theme`}
        />
        <Slider />
      </ToggleLabel>
    </ToggleWrapper>
  )
}

ToggleSwitch.propTypes = {
  label: PropTypes.string.isRequired,
  onChange: PropTypes.func,
  initialChecked: PropTypes.bool,
}

ToggleSwitch.defaultProps = {
  initialChecked: false,
}

const scrollToSection = element => {
  const mainContent = document.getElementById("content")
  if (window.innerWidth >= 768 && mainContent) {
    mainContent.scrollTo({
      top: element.offsetTop - mainContent.offsetTop - 20,
      behavior: "smooth",
    })
    return
  }
  const bar = document.querySelector("aside")
  const barHeight =
    bar && getComputedStyle(bar).position === "sticky"
      ? bar.getBoundingClientRect().height
      : 0
  window.scrollTo({
    top: element.getBoundingClientRect().top + window.scrollY - barHeight - 12,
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

  useEffect(() => {
    if (hasHydrated) return
    hasHydrated = true
    const saved = readSavedTheme()
    if (saved !== "light") setThemeMode(saved)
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

  // Update active section based on scroll position
  useEffect(() => {
    const handleScroll = () => {
      const sectionElements = sections
        .map(section => ({
          id: section,
          element: document.getElementById(section),
        }))
        .filter(item => item.element)

      if (sectionElements.length === 0) return
      if (isScrollingRef.current) return

      const mainContent = document.getElementById("content")
      const isDesktop = window.innerWidth >= 768
      const scrollTop =
        isDesktop && mainContent ? mainContent.scrollTop : window.scrollY
      const scrollPosition = scrollTop + window.innerHeight / 3

      for (const { id, element } of sectionElements) {
        const { offsetTop, offsetHeight } = element
        if (
          scrollPosition >= offsetTop &&
          scrollPosition < offsetTop + offsetHeight
        ) {
          setActiveSection(prev => {
            const alias = EXPERIENCE_TABS[prev]
            if (alias && alias.scrollTo === id) return prev
            return id
          })
          return
        }
      }
    }

    const mainContent = document.getElementById("content")
    window.addEventListener("scroll", handleScroll, { passive: true })
    if (mainContent) {
      mainContent.addEventListener("scroll", handleScroll, { passive: true })
    }

    return () => {
      window.removeEventListener("scroll", handleScroll)
      if (mainContent) {
        mainContent.removeEventListener("scroll", handleScroll)
      }
    }
  }, [])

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
      if (themeMode === "dark") {
        document.body.classList.add("dark-mode")
        document.body.classList.remove("light-mode")
      } else {
        document.body.classList.add("light-mode")
        document.body.classList.remove("dark-mode")
      }
    }
  }, [themeMode])

  // Highlight standalone-page tab on its route
  useEffect(() => {
    if (!location) return
    if (location.pathname.startsWith("/publications")) {
      setActiveSection("publications")
    } else if (location.pathname.startsWith("/collaborators")) {
      setActiveSection("collaborators")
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
  }, [location])

  const jumpToHomeSection = section => {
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
  }

  // Allow CommandPalette to trigger smooth in-page jumps without a hard reload
  useEffect(() => {
    const onJump = e => {
      if (e.detail) jumpToHomeSection(e.detail)
    }
    window.addEventListener("site-jump-section", onJump)
    return () => window.removeEventListener("site-jump-section", onJump)
  })

  const handleSectionClick = (e, section) => {
    e.preventDefault()
    if (STANDALONE_PAGES[section]) {
      navigate(STANDALONE_PAGES[section])
    } else {
      jumpToHomeSection(section)
    }
  }

  const toggleTheme = checked => {
    setThemeMode(checked ? "dark" : "light")
  }

  return (
    <ThemeProvider theme={{ ...theme, mode: themeMode }}>
      <GlobalStyle />
      <StyledSkipLink href="#content">Skip to main content</StyledSkipLink>
      <Analytics />
      <SpeedInsights />
      <StyledContainer>
        {isDetailPage(location?.pathname) && (
          <StyledMinimalHeader>
            <Link to="/publications" className="back-link">
              ← Publications
            </Link>
            <div className="header-right">
              <span className="site-name">Jacob Dineen</span>
              <MobileThemeButton
                type="button"
                onClick={() => toggleTheme(themeMode !== "dark")}
                aria-label={`Switch to ${
                  themeMode === "dark" ? "light" : "dark"
                } theme`}
              >
                {themeMode === "dark" ? "Light" : "Dark"}
              </MobileThemeButton>
            </div>
          </StyledMinimalHeader>
        )}

        <StyledSidebar $hideOnMobile={isDetailPage(location?.pathname)}>
          <div className="mobile-top-row">
            <About isHome={location?.pathname === "/"} />
            <MobileThemeButton
              type="button"
              onClick={() => toggleTheme(themeMode !== "dark")}
              aria-label={`Switch to ${
                themeMode === "dark" ? "light" : "dark"
              } theme`}
            >
              {themeMode === "dark" ? "Light" : "Dark"}
            </MobileThemeButton>
          </div>
          <nav aria-label="Main navigation">
            <ul>
              {sectionGroups.map((group, gi) => (
                <React.Fragment key={gi}>
                  {gi > 0 && (
                    <StyledGroupGap aria-hidden="true" role="presentation" />
                  )}
                  {group.map(section => (
                    <li key={section}>
                      <StyledTabButton
                        type="button"
                        $isActive={activeSection === section}
                        onClick={e => handleSectionClick(e, section)}
                        aria-current={
                          activeSection === section ? "page" : undefined
                        }
                      >
                        {section.charAt(0).toUpperCase() + section.slice(1)}
                      </StyledTabButton>
                    </li>
                  ))}
                </React.Fragment>
              ))}
            </ul>
          </nav>
          <SidebarSearchButton
            type="button"
            onClick={() =>
              window.dispatchEvent(new CustomEvent("open-command-palette"))
            }
            aria-label="Search site"
          >
            <span>Search</span>
            <span className="keys">
              <kbd>{modKey}</kbd>
              <kbd>K</kbd>
            </span>
          </SidebarSearchButton>
          <ToggleSwitch
            label={themeMode === "dark" ? "Dark" : "Light"}
            onChange={toggleTheme}
            initialChecked={themeMode === "dark"}
          />
        </StyledSidebar>
        <StyledMainContent id="content">{children}</StyledMainContent>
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
