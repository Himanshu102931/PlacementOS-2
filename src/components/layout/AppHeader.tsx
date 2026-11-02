import { useState, useEffect, useRef } from 'react'
import { BrandLogo } from '../brand/BrandLogo'
import { AppearancePicker } from '../theme/AppearancePicker'
import { type RouteId, PRIMARY_NAV_ITEMS, SECONDARY_NAV_ITEMS } from '../../types/navigation'

interface AppHeaderProps {
  currentRoute: RouteId
}

export function AppHeader({ currentRoute }: AppHeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const drawerRef = useRef<HTMLDivElement>(null)
  const scrollYRef = useRef(0)

  const closeMobileMenu = (restoreScroll = false) => {
    setIsMobileMenuOpen(false)
    if (restoreScroll && typeof window !== 'undefined') {
      window.scrollTo(0, scrollYRef.current)
      menuButtonRef.current?.focus()
    }
  }

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen((prev) => {
      const next = !prev
      if (!next && typeof window !== 'undefined') {
        window.scrollTo(0, scrollYRef.current)
        menuButtonRef.current?.focus()
      }
      return next
    })
  }

  // Manage background scroll lock and scroll position preservation
  useEffect(() => {
    if (typeof document === 'undefined') return

    if (isMobileMenuOpen) {
      scrollYRef.current = window.scrollY
      document.body.classList.add('mobile-menu-open')
    } else {
      document.body.classList.remove('mobile-menu-open')
    }

    return () => {
      document.body.classList.remove('mobile-menu-open')
    }
  }, [isMobileMenuOpen])

  // Move initial focus into drawer and manage modal focus trap & Escape handling
  useEffect(() => {
    if (!isMobileMenuOpen) return

    // Move initial focus to the first navigation link inside the drawer
    if (drawerRef.current) {
      const firstLink = drawerRef.current.querySelector<HTMLElement>('a[href]')
      firstLink?.focus()
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault()
        closeMobileMenu(true) // restore scroll and focus on manual dismiss
        return
      }

      if (event.key === 'Tab') {
        const drawer = drawerRef.current
        const menuBtn = menuButtonRef.current
        if (!drawer || !menuBtn) return

        const focusableElements = [
          menuBtn,
          ...Array.from(
            drawer.querySelectorAll<HTMLElement>(
              'a[href], button:not([disabled]):not([tabindex="-1"]), input:not([disabled]):not([tabindex="-1"]), [tabindex="0"]'
            )
          ),
        ]

        if (focusableElements.length === 0) return

        const firstElement = focusableElements[0]
        const lastElement = focusableElements[focusableElements.length - 1]

        if (event.shiftKey) {
          if (document.activeElement === firstElement) {
            event.preventDefault()
            lastElement.focus()
          }
        } else {
          if (document.activeElement === lastElement) {
            event.preventDefault()
            firstElement.focus()
          }
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown, true)
    return () => {
      window.removeEventListener('keydown', handleKeyDown, true)
    }
  }, [isMobileMenuOpen])

  // Close drawer on window resize above mobile breakpoint (768px)
  useEffect(() => {
    function handleResize() {
      if (window.innerWidth > 768 && isMobileMenuOpen) {
        setIsMobileMenuOpen(false)
      }
    }
    window.addEventListener('resize', handleResize)
    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, [isMobileMenuOpen])

  // Close menu during render if route changed externally (e.g., browser back/forward)
  const [prevRoute, setPrevRoute] = useState(currentRoute)
  if (prevRoute !== currentRoute) {
    setPrevRoute(currentRoute)
    if (isMobileMenuOpen) {
      setIsMobileMenuOpen(false)
    }
  }

  return (
    <header className="app-header" role="banner">
      <div className="header-inner">
        {/* Brand Identity */}
        <a
          href="#/"
          className="brand-link"
          aria-label="PlacementOS 2.0 home"
          aria-current={currentRoute === 'welcome' ? 'page' : undefined}
          onClick={() => closeMobileMenu(false)}
        >
          <BrandLogo size={32} showText />
        </a>

        {/* Desktop Primary Navigation */}
        <nav className="desktop-nav" aria-label="Primary navigation">
          <ul className="nav-list">
            {PRIMARY_NAV_ITEMS.map((item) => {
              const isActive = currentRoute === item.id
              return (
                <li key={item.id} className="nav-item">
                  <a
                    href={item.path}
                    className={`nav-link ${isActive ? 'active' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        {/* Desktop Utility / Secondary Links */}
        <div className="header-utilities">
          <AppearancePicker idPrefix="header-appearance" />

          <nav aria-label="Secondary navigation" className="secondary-nav">
            <ul className="nav-list">
              {SECONDARY_NAV_ITEMS.map((item) => {
                const isActive = currentRoute === item.id
                return (
                  <li key={item.id} className="nav-item">
                    <a
                      href={item.path}
                      className={`nav-link-secondary ${isActive ? 'active' : ''}`}
                      aria-current={isActive ? 'page' : undefined}
                    >
                      {item.label}
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>

          {/* Mobile Menu Toggle Button */}
          <button
            ref={menuButtonRef}
            type="button"
            className="mobile-menu-toggle"
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={toggleMobileMenu}
          >
            <span className="menu-icon" aria-hidden="true">
              {isMobileMenuOpen ? '✕' : '☰'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Backdrop */}
      {isMobileMenuOpen && (
        <div
          className="mobile-nav-backdrop"
          onClick={() => closeMobileMenu(true)}
          aria-hidden="true"
        />
      )}

      {/* Mobile Navigation Drawer */}
      {isMobileMenuOpen && (
        <div
          ref={drawerRef}
          id="mobile-nav-drawer"
          className="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <nav role="region" aria-label="Mobile navigation">
            <p className="mobile-section-heading">Primary Pathways</p>
            <ul className="mobile-nav-list">
              {PRIMARY_NAV_ITEMS.map((item) => {
                const isActive = currentRoute === item.id
                return (
                  <li key={item.id} className="mobile-nav-item">
                    <a
                      href={item.path}
                      className={`mobile-nav-link ${isActive ? 'active' : ''}`}
                      aria-current={isActive ? 'page' : undefined}
                      onClick={() => closeMobileMenu(false)}
                    >
                      <span className="mobile-nav-title">{item.label}</span>
                      <span className="mobile-nav-desc">{item.description}</span>
                    </a>
                  </li>
                )
              })}
            </ul>

            <div className="mobile-divider" />

            <p className="mobile-section-heading">Preferences & Evidence</p>
            <ul className="mobile-nav-list">
              {SECONDARY_NAV_ITEMS.map((item) => {
                const isActive = currentRoute === item.id
                return (
                  <li key={item.id} className="mobile-nav-item">
                    <a
                      href={item.path}
                      className={`mobile-nav-link ${isActive ? 'active' : ''}`}
                      aria-current={isActive ? 'page' : undefined}
                      onClick={() => closeMobileMenu(false)}
                    >
                      <span className="mobile-nav-title">{item.label}</span>
                      <span className="mobile-nav-desc">{item.description}</span>
                    </a>
                  </li>
                )
              })}
            </ul>

            <div className="mobile-divider" />

            <p className="mobile-section-heading">Visual Appearance</p>
            <div style={{ padding: '0.25rem 0' }}>
              <AppearancePicker inline idPrefix="mobile-appearance" />
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
