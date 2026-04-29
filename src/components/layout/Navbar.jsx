import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useSelector, useDispatch } from 'react-redux';
import { toggleTheme, openMenu, closeMenu } from '../../features/ui/uiSlice';
import { useScrollPosition } from '../../hooks/useScrollPosition';
import { NAV_LINKS } from '../../constants/navigation';
import { cn } from '../../utils/cn';

export default function Navbar() {
  const { isScrolled } = useScrollPosition();
  const dispatch = useDispatch();
  const { theme, mobileMenuOpen } = useSelector((s) => s.ui);
  const location = useLocation();
  const isHome = location.pathname === '/';
  const [hoveredLink, setHoveredLink] = useState(null);

  const navBg = isScrolled || !isHome
    ? 'bg-white/95 dark:bg-gray-950/95 backdrop-blur-lg shadow-lg shadow-black/5'
    : 'bg-transparent';

  const textColor = isScrolled || !isHome
    ? 'text-primary dark:text-white'
    : 'text-white';

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className={cn('fixed top-0 left-0 right-0 z-50 transition-all duration-500', navBg)}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className={cn('w-10 h-10 rounded-lg bg-gradient-to-br from-secondary to-secondary-dark flex items-center justify-center text-white font-serif font-bold text-xl shadow-lg')}>
                P
              </div>
              <div className={cn('hidden sm:block', textColor)}>
                <div className="font-serif font-bold text-lg leading-tight">Pride College</div>
                <div className="text-[10px] tracking-[0.2em] uppercase opacity-70">Excellence in Education</div>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-1">
              {NAV_LINKS.map((link) => (
                <div
                  key={link.path}
                  className="relative"
                  onMouseEnter={() => setHoveredLink(link.label)}
                  onMouseLeave={() => setHoveredLink(null)}
                >
                  <Link
                    to={link.path}
                    className={cn(
                      'px-4 py-2 text-sm font-medium rounded-lg transition-colors relative',
                      textColor,
                      location.pathname === link.path && 'text-secondary'
                    )}
                  >
                    {link.label}
                    {location.pathname === link.path && (
                      <motion.div
                        layoutId="nav-active"
                        className="absolute -bottom-1 left-2 right-2 h-0.5 bg-secondary rounded-full"
                      />
                    )}
                  </Link>

                  {/* Dropdown */}
                  <AnimatePresence>
                    {link.children && hoveredLink === link.label && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.15 }}
                        className="absolute top-full left-0 mt-2 bg-white dark:bg-gray-900 rounded-xl shadow-xl border border-gray-100 dark:border-gray-800 py-2 min-w-[180px]"
                      >
                        {link.children.map((child) => (
                          <Link
                            key={child.path}
                            to={child.path}
                            className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-primary/5 dark:hover:bg-white/5 hover:text-primary dark:hover:text-white transition-colors"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>

            {/* Right actions */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => dispatch(toggleTheme())}
                className={cn('w-10 h-10 rounded-full flex items-center justify-center transition-colors', textColor, 'hover:bg-white/10')}
                aria-label="Toggle dark mode"
              >
                {theme === 'light' ? (
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>
                ) : (
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
                )}
              </button>

              <Link to="/admissions" className="hidden md:inline-flex btn-primary text-sm px-6 py-2.5">
                Apply Now
              </Link>

              {/* Mobile menu button */}
              <button
                onClick={() => dispatch(mobileMenuOpen ? closeMenu() : openMenu())}
                className={cn('lg:hidden w-10 h-10 rounded-full flex items-center justify-center', textColor)}
                aria-label="Toggle menu"
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  {mobileMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-40 lg:hidden"
              onClick={() => dispatch(closeMenu())}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="fixed top-0 right-0 bottom-0 w-80 bg-white dark:bg-gray-950 z-50 lg:hidden shadow-2xl"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-8">
                  <span className="font-serif font-bold text-xl text-primary dark:text-white">Menu</span>
                  <button
                    onClick={() => dispatch(closeMenu())}
                    className="w-10 h-10 rounded-full flex items-center justify-center bg-gray-100 dark:bg-gray-800"
                    aria-label="Close menu"
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                  </button>
                </div>
                <div className="space-y-1">
                  {NAV_LINKS.map((link, i) => (
                    <motion.div
                      key={link.path}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                    >
                      <Link
                        to={link.path}
                        onClick={() => dispatch(closeMenu())}
                        className={cn(
                          'block px-4 py-3 rounded-xl text-base font-medium transition-colors',
                          location.pathname === link.path
                            ? 'bg-primary/10 text-primary dark:text-white'
                            : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-900'
                        )}
                      >
                        {link.label}
                      </Link>
                    </motion.div>
                  ))}
                </div>
                <div className="mt-8">
                  <Link to="/admissions" onClick={() => dispatch(closeMenu())} className="btn-primary w-full text-center block">
                    Apply Now
                  </Link>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
