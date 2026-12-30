import { useEffect, useRef, useState } from 'react'
import {
  ArrowUpRight,
  FileText,
  FolderKanban,
  GitBranch,
  GitPullRequest,
  Mail,
  Menu,
  Search,
  UserRound,
  X,
} from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'

import ThemeToggle from '../shared/ThemeToggle'

const navLinks = [
  { label: 'Projects', sectionId: 'projects' },
  { label: 'Open Source', sectionId: 'opensource' },
  { label: 'About', sectionId: 'about' },
]

const searchItems = [
  { label: 'Projects', detail: 'Featured work and experiments', icon: FolderKanban, action: 'section', value: 'projects' },
  { label: 'Open Source', detail: 'Merged contributions and pull requests', icon: GitPullRequest, action: 'section', value: 'opensource' },
  { label: 'About', detail: 'Background, interests, and skills', icon: UserRound, action: 'section', value: 'about' },
  { label: 'All Projects', detail: 'Browse the complete project list', icon: GitBranch, action: 'route', value: '/projects' },
  { label: 'Contact', detail: 'Start a conversation', icon: Mail, action: 'route', value: '/contact' },
  { label: 'Resume PDF', detail: 'Open the latest resume', icon: FileText, action: 'external', value: 'https://adarshpatil.runs-on.dev/assets/resume-CMbiZQyw.pdf' },
] as const

function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const searchInputRef = useRef<HTMLInputElement>(null)
  const location = useLocation()
  const navigate = useNavigate()

  const closeMenus = () => {
    setMobileOpen(false)
    setSearchOpen(false)
  }

  const navigateToSection = (sectionId: string) => {
    closeMenus()

    if (location.pathname !== '/') {
      navigate({ pathname: '/', hash: `#${sectionId}` })
      return
    }

    if (location.hash !== `#${sectionId}`) {
      navigate({ pathname: '/', hash: `#${sectionId}` }, { replace: true })
    }

    window.requestAnimationFrame(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }

  const handleSearchAction = (action: (typeof searchItems)[number]) => {
    if (action.action === 'section') {
      navigateToSection(action.value)
      return
    }

    closeMenus()

    if (action.action === 'external') {
      window.open(action.value, '_blank', 'noopener,noreferrer')
      return
    }

    navigate(action.value)
  }

  useEffect(() => {
    const handleKeyboardShortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setSearchOpen(true)
      }

      if (event.key === 'Escape') {
        setSearchOpen(false)
        setMobileOpen(false)
      }
    }

    document.addEventListener('keydown', handleKeyboardShortcut)
    return () => document.removeEventListener('keydown', handleKeyboardShortcut)
  }, [])

  useEffect(() => {
    if (!searchOpen) return

    searchInputRef.current?.focus()
  }, [searchOpen])

  useEffect(() => {
    if (location.pathname !== '/' || !location.hash) return

    window.requestAnimationFrame(() => {
      document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }, [location.hash, location.pathname])

  const filteredSearchItems = searchItems.filter((item) => {
    const query = searchQuery.trim().toLowerCase()
    return !query || `${item.label} ${item.detail}`.toLowerCase().includes(query)
  })

  return (
    <header className="nav-shell sticky top-0 z-40 w-full">
      <nav className="page-container flex h-14 items-center justify-between gap-4" aria-label="Primary navigation">
        <Link to="/" className="group flex shrink-0 items-center gap-2.5 rounded-md pr-1 focus-ring" onClick={closeMenus} aria-label="Adarsh Patil home">
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[var(--ink)] font-display text-sm font-bold text-[var(--bg)] transition-opacity group-hover:opacity-90">
            AP
          </span>
          <span className="hidden font-display text-base font-semibold tracking-tight text-[var(--ink)] sm:inline">Adarsh Patil</span>
        </Link>

        <div className="hidden items-center gap-6 text-[15px] font-medium md:flex">
          {navLinks.map((link) => (
            <button
              key={link.sectionId}
              type="button"
              onClick={() => navigateToSection(link.sectionId)}
              className="focus-ring rounded text-[var(--ink)] opacity-75 transition-opacity hover:opacity-100"
            >
              {link.label}
            </button>
          ))}
          <Link to="/contact" className="focus-ring rounded text-[var(--ink)] opacity-75 transition-opacity hover:opacity-100" onClick={closeMenus}>
            Contact
          </Link>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Search and navigate site"
            aria-haspopup="dialog"
            title="Search and navigate site (Ctrl+K)"
            className="focus-ring flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--bg-elevated)] text-sm font-medium text-[var(--ink-secondary)] transition-colors hover:bg-[var(--bg-muted)] sm:w-auto sm:gap-2 sm:px-3"
          >
            <Search size={16} className="text-[var(--ink-muted)]" aria-hidden="true" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="font-mono-meta hidden rounded border border-[var(--border)] bg-[var(--bg-muted)] px-1.5 py-0.5 text-[11px] text-[var(--ink-muted)] sm:inline">⌘K</kbd>
          </button>

          <ThemeToggle />

          <button
            type="button"
            onClick={() => setMobileOpen((previous) => !previous)}
            className="focus-ring flex h-9 w-9 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--ink)] transition-colors hover:bg-[var(--bg-muted)] md:hidden"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
          >
            {mobileOpen ? <X size={16} aria-hidden="true" /> : <Menu size={16} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div id="mobile-navigation" className="hairline-t bg-[var(--bg-elevated)] px-[var(--page-gutter)] py-3 md:hidden">
          <div className="page-container flex flex-col gap-1.5 text-base font-medium">
            {navLinks.map((link) => (
              <button
                key={link.sectionId}
                type="button"
                onClick={() => navigateToSection(link.sectionId)}
                className="focus-ring rounded-md px-2 py-1.5 text-left text-[var(--ink-secondary)] transition-colors hover:bg-[var(--bg-muted)] hover:text-[var(--ink)]"
              >
                {link.label}
              </button>
            ))}
            <Link to="/contact" onClick={closeMenus} className="focus-ring rounded-md px-2 py-1.5 text-[var(--ink-secondary)] transition-colors hover:bg-[var(--bg-muted)] hover:text-[var(--ink)]">
              Contact
            </Link>
          </div>
        </div>
      )}

      {searchOpen && (
        <div className="modal-backdrop fixed inset-0 z-[60] flex items-start justify-center px-5 pt-[15vh]" role="presentation" onMouseDown={() => setSearchOpen(false)}>
          <div className="surface w-full max-w-lg rounded-xl p-2 shadow-[var(--shadow-md)]" role="dialog" aria-modal="true" aria-labelledby="search-dialog-title" onMouseDown={(event) => event.stopPropagation()}>
            <div className="flex items-center gap-2 border-b border-[var(--border)] px-3 py-2">
              <Search size={16} className="shrink-0 text-[var(--ink-muted)]" aria-hidden="true" />
              <label htmlFor="site-search" id="search-dialog-title" className="sr-only">Search and navigate site</label>
              <input
                ref={searchInputRef}
                id="site-search"
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search pages, projects, or commands"
                className="min-w-0 flex-1 bg-transparent py-2 text-sm text-[var(--ink)] outline-none placeholder:text-[var(--ink-muted)]"
              />
              <button type="button" onClick={() => setSearchOpen(false)} className="focus-ring rounded p-1 text-[var(--ink-muted)] transition-colors hover:bg-[var(--bg-muted)] hover:text-[var(--ink)]" aria-label="Close search">
                <X size={16} aria-hidden="true" />
              </button>
            </div>

            <div className="max-h-[min(24rem,50vh)] overflow-y-auto p-1" role="listbox" aria-label="Search results">
              {filteredSearchItems.length > 0 ? filteredSearchItems.map((item) => {
                const Icon = item.icon
                return (
                  <button key={item.label} type="button" onClick={() => handleSearchAction(item)} className="search-row focus-ring flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors" role="option">
                    <Icon size={16} className="shrink-0 text-[var(--ink-muted)]" aria-hidden="true" />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium text-[var(--ink)]">{item.label}</span>
                      <span className="block truncate text-xs text-[var(--ink-muted)]">{item.detail}</span>
                    </span>
                    <ArrowUpRight size={14} className="shrink-0 text-[var(--ink-muted)]" aria-hidden="true" />
                  </button>
                )
              }) : <p className="px-3 py-5 text-center text-sm text-[var(--ink-muted)]">No matching pages, projects, or commands.</p>}
            </div>
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar
