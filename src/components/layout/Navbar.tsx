import { Download, Menu, Moon, Sun, X } from 'lucide-react'
import { motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { resume } from '../../data/profile'
import { useTheme } from '../../hooks/useTheme'
import Container from '../ui/Container'

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/projects', label: 'Projects' },
  { to: '/experience', label: 'Experience' },
  { to: '/skills', label: 'Skills' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { theme, toggle } = useTheme()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const themeButton = (
    <button
      type="button"
      onClick={toggle}
      aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
      title={theme === 'dark' ? 'Light theme' : 'Dark theme'}
      className="inline-flex size-10 items-center justify-center rounded-md border border-line text-ink-muted transition-colors hover:border-accent hover:text-accent"
    >
      <motion.span
        key={theme}
        initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
        animate={{ rotate: 0, opacity: 1, scale: 1 }}
        transition={{ duration: 0.35 }}
        className="inline-flex"
      >
        {theme === 'dark' ? <Sun className="size-4.5" aria-hidden="true" /> : <Moon className="size-4.5" aria-hidden="true" />}
      </motion.span>
    </button>
  )

  function closeMenu() {
    setIsOpen(false)
  }

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <header
      className={`sticky top-0 z-40 border-b backdrop-blur-md transition-[background-color,border-color,box-shadow] duration-300 ${
        scrolled
          ? 'border-line bg-canvas/80 shadow-[0_8px_30px_-14px_rgba(60,10,10,0.35)]'
          : 'border-transparent bg-canvas/40'
      }`}
    >
      <Container>
        <div className="flex h-16 items-center justify-between gap-6">
          <Link
            to="/"
            className="flex items-center gap-2.5 text-sm font-semibold tracking-tight"
            onClick={closeMenu}
          >
            <span
              aria-hidden="true"
              className="grid size-8 place-items-center rounded-md bg-gradient-to-br from-accent-deep to-[#8a0a1f] font-mono text-xs font-semibold text-white ring-1 ring-accent-3/70 shadow-[0_4px_16px_-6px_var(--color-accent-deep)]"
            >
              DC
            </span>
            <span className="hidden sm:inline">Debadri Chatterjee</span>
            <span className="sm:hidden">Portfolio</span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative rounded-md px-3 py-2 text-sm transition-colors ${
                    isActive ? 'text-ink' : 'text-ink-muted hover:text-ink'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive ? (
                      <motion.span
                        layoutId="nav-active"
                        aria-hidden="true"
                        className="absolute inset-0 -z-10 rounded-md border border-accent-3/50 bg-accent/10"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    ) : null}
                    {item.label}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
          {themeButton}
          {resume.available ? (
            <a
              href={resume.href}
              download
              className="hidden items-center gap-1.5 rounded-md border border-line-strong px-3 py-2 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent lg:inline-flex"
            >
              Resume
              <Download className="size-3.5" aria-hidden="true" />
            </a>
          ) : null}

          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-md border border-line text-ink-muted transition-colors hover:text-ink lg:hidden"
            aria-expanded={isOpen}
            aria-controls="primary-navigation"
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setIsOpen((open) => !open)}
          >
            {isOpen ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
          </div>
        </div>

        <nav
          id="primary-navigation"
          aria-label="Primary mobile"
          hidden={!isOpen}
          className="border-t border-line py-3 lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `block rounded-md px-3 py-2 text-sm transition-colors ${
                      isActive ? 'bg-surface text-ink' : 'text-ink-muted hover:text-ink'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
            {resume.available ? (
              <li>
                <a
                  href={resume.href}
                  download
                  onClick={closeMenu}
                  className="flex items-center gap-2 rounded-md border border-line-strong px-3 py-2 text-sm font-medium text-ink transition-colors hover:bg-surface"
                >
                  Resume
                  <Download className="size-3.5" aria-hidden="true" />
                </a>
              </li>
            ) : null}
          </ul>
        </nav>
      </Container>
    </header>
  )
}
