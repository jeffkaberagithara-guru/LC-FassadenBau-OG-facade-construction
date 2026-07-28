import { useState, useEffect, useCallback } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Phone, Mail } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { useScrollPosition } from '@/hooks'

const navLinks = [
  { to: '/leistungen', label: 'Leistungen' },
  { to: '/projekte', label: 'Projekte' },
  { to: '/ueber-uns', label: 'Über uns' },
  { to: '/kontakt', label: 'Kontakt' },
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const scrollY = useScrollPosition()
  const location = useLocation()
  const isScrolled = scrollY > 50
  const isHome = location.pathname === '/'

  useEffect(() => {
    setMobileOpen(false)
  }, [location])

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  const getNavBg = useCallback(() => {
    if (mobileOpen) return 'bg-white/95 backdrop-glass shadow-lg'
    if (isScrolled || !isHome) return 'bg-white/80 backdrop-glass border-b border-slate-200/60 shadow-sm'
    return 'bg-transparent'
  }, [isScrolled, isHome, mobileOpen])

  const getTextColor = useCallback(() => {
    if (isScrolled || !isHome || mobileOpen) return 'text-ink'
    return 'text-white'
  }, [isScrolled, isHome, mobileOpen])

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
          getNavBg()
        )}
      >
        <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between lg:h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="relative flex items-center justify-center w-10 h-10 lg:w-12 lg:h-12">
                <svg viewBox="0 0 48 48" className="w-full h-full" fill="none">
                  <rect x="4" y="16" width="16" height="28" rx="1" fill="#8B1A2E" opacity="0.9"/>
                  <rect x="12" y="8" width="16" height="36" rx="1" fill="#6E1424" opacity="0.95"/>
                  <rect x="20" y="12" width="16" height="32" rx="1" fill="#8B1A2E"/>
                  <rect x="16" y="4" width="8" height="8" rx="1" fill="#A83050" opacity="0.7"/>
                  <rect x="8" y="20" width="4" height="4" rx="0.5" fill="white" opacity="0.6"/>
                  <rect x="8" y="28" width="4" height="4" rx="0.5" fill="white" opacity="0.6"/>
                  <rect x="16" y="12" width="4" height="4" rx="0.5" fill="white" opacity="0.5"/>
                  <rect x="16" y="20" width="4" height="4" rx="0.5" fill="white" opacity="0.5"/>
                  <rect x="16" y="28" width="4" height="4" rx="0.5" fill="white" opacity="0.5"/>
                  <rect x="24" y="16" width="4" height="4" rx="0.5" fill="white" opacity="0.4"/>
                  <rect x="24" y="24" width="4" height="4" rx="0.5" fill="white" opacity="0.4"/>
                </svg>
              </div>
              <div className={cn('flex flex-col leading-tight transition-colors duration-300', getTextColor())}>
                <span className="text-sm font-bold tracking-tight lg:text-base">LC FassadenBau</span>
                <span className="text-[10px] font-medium tracking-widest uppercase opacity-70 lg:text-xs">OG</span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex lg:items-center lg:gap-1">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    cn(
                      'relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300',
                      getTextColor(),
                      isActive && 'text-accent',
                      'hover:bg-white/10'
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      {link.label}
                      {isActive && (
                        <motion.div
                          layoutId="navIndicator"
                          className="absolute bottom-0 left-2 right-2 h-0.5 bg-accent rounded-full"
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        />
                      )}
                    </>
                  )}
                </NavLink>
              ))}
              <div className={cn('ml-4', isScrolled || !isHome ? '' : 'opacity-90')}>
                <Button asChild variant={isScrolled || !isHome ? 'default' : 'white'} size="sm" className="shadow-md">
                  <Link to="/kontakt">Angebot anfordern</Link>
                </Button>
              </div>
            </div>

            {/* Mobile Toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={cn(
                'lg:hidden p-2 rounded-lg transition-colors',
                getTextColor(),
                'hover:bg-white/10'
              )}
              aria-label={mobileOpen ? 'Menü schließen' : 'Menü öffnen'}
            >
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-white/95 backdrop-glass lg:hidden"
          >
            <div className="flex flex-col items-center justify-center h-full gap-2 pt-20">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.08, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                  <NavLink
                    to={link.to}
                    className={({ isActive }) =>
                      cn(
                        'block px-8 py-3 text-2xl font-semibold rounded-lg transition-colors',
                        isActive ? 'text-accent' : 'text-ink hover:text-accent'
                      )
                    }
                  >
                    {link.label}
                  </NavLink>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="mt-6"
              >
                <Button asChild size="lg" className="text-lg px-10">
                  <Link to="/kontakt">Angebot anfordern</Link>
                </Button>
              </motion.div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.65 }}
                className="mt-8 flex flex-col items-center gap-3 text-sm text-ink-light"
              >
                <a href="tel:+4369911138387" className="flex items-center gap-2 hover:text-accent transition-colors">
                  <Phone className="h-4 w-4" /> 0699 111 383 87
                </a>
                <a href="mailto:lcfassadenbauog@gmail.com" className="flex items-center gap-2 hover:text-accent transition-colors">
                  <Mail className="h-4 w-4" /> lcfassadenbauog@gmail.com
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
