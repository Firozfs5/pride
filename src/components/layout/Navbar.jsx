import { useState, useCallback } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useSelector, useDispatch } from 'react-redux';
import { toggleTheme, openMenu, closeMenu } from '../../features/ui/uiSlice';
import { useScrollPosition } from '../../hooks/useScrollPosition';
import { NAV_LINKS } from '../../constants/navigation';
import { cn } from '../../utils/cn';

// Split links: primary (shown directly) and secondary (under "More" dropdown)
const PRIMARY_LINKS = NAV_LINKS.slice(0, 6);  // Home, About, Academics, Admissions, Campus Life, News
const MORE_LINKS = NAV_LINKS.slice(6);         // Blog, Alumni, Contact

export default function Navbar() {
  const { isScrolled } = useScrollPosition();
  const dispatch = useDispatch();
  const { theme, mobileMenuOpen } = useSelector((s) => s.ui);
  const location = useLocation();
  const isHome = location.pathname === '/';
  const [hoveredLink, setHoveredLink] = useState(null);

  const handleCloseMenu = useCallback(() => dispatch(closeMenu()), [dispatch]);

  const isTransparent = isHome && !isScrolled;

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
          isTransparent
            ? 'bg-transparent'
            : 'bg-gray-950/90 backdrop-blur-xl border-b border-white/[0.06] shadow-[0_4px_30px_rgba(0,0,0,0.3)]'
        )}
        role="navigation"
        aria-label="Main navigation"
      >
        {/* Subtle gradient accent line at top */}
        <div className={cn(
          'absolute top-0 left-0 right-0 h-px transition-opacity duration-500',
          isTransparent ? 'opacity-0' : 'opacity-100'
        )}>
          <div className="h-full bg-gradient-to-r from-transparent via-secondary/50 to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-[72px]">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2.5 sm:gap-3 group flex-shrink-0" aria-label="Pride College — Home">
              <motion.div
                whileHover={{ rotate: [0, -5, 5, 0] }}
                transition={{ duration: 0.5 }}
                className="relative"
              >
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-secondary via-secondary to-amber-400 flex items-center justify-center text-primary-dark font-serif font-bold text-lg sm:text-xl shadow-lg shadow-secondary/20 group-hover:shadow-secondary/40 transition-shadow duration-300">
                  P
                </div>
                <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-secondary to-amber-400 blur-lg opacity-0 group-hover:opacity-30 transition-opacity duration-300" />
              </motion.div>
              <div className="hidden xs:block">
                <div className="font-serif font-bold text-[15px] sm:text-lg leading-tight text-white group-hover:text-secondary transition-colors duration-300">
                  Pride College
                </div>
                <div className="text-[9px] sm:text-[10px] tracking-[0.25em] uppercase text-white/40 group-hover:text-white/60 transition-colors duration-300">
                  Excellence in Education
                </div>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-2">
              {PRIMARY_LINKS.map((link) => (
                <NavItem key={link.path} link={link} location={location} hoveredLink={hoveredLink} setHoveredLink={setHoveredLink} />
              ))}

              {/* "More" dropdown for remaining links */}
              <div
                className="relative"
                onMouseEnter={() => setHoveredLink('__more__')}
                onMouseLeave={() => setHoveredLink(null)}
              >
                <button
                  className={cn(
                    'px-4 xl:px-5 py-2 text-[13px] font-medium rounded-xl transition-all duration-200 flex items-center gap-1',
                    MORE_LINKS.some(l => location.pathname === l.path)
                      ? 'text-secondary'
                      : 'text-white/50 hover:text-white'
                  )}
                >
                  {MORE_LINKS.some(l => location.pathname === l.path) && (
                    <motion.div
                      layoutId="nav-pill"
                      className="absolute inset-0 bg-white/[0.06] rounded-xl"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1">
                    More
                    <svg className="w-3 h-3 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                    </svg>
                  </span>
                </button>

                <AnimatePresence>
                  {hoveredLink === '__more__' && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute top-full right-0 mt-3 bg-gray-900/95 backdrop-blur-xl rounded-2xl shadow-2xl shadow-black/40 border border-white/[0.08] py-2 min-w-[180px] overflow-hidden"
                    >
                      <div className="absolute -top-1.5 right-6 w-3 h-3 rotate-45 bg-gray-900/95 border-l border-t border-white/[0.08]" />
                      {MORE_LINKS.map((link) => (
                        <Link
                          key={link.path}
                          to={link.path}
                          className={cn(
                            'block px-5 py-2.5 text-sm transition-all duration-150 relative',
                            location.pathname === link.path
                              ? 'text-secondary bg-secondary/5'
                              : 'text-white/60 hover:text-white hover:bg-white/[0.04]'
                          )}
                        >
                          {location.pathname === link.path && (
                            <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-4 bg-secondary rounded-r-full" />
                          )}
                          {link.label}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Right actions */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              {/* Theme toggle */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => dispatch(toggleTheme())}
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center text-white/50 hover:text-white hover:bg-white/[0.06] transition-all duration-200"
                aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
              >
                <AnimatePresence mode="wait" initial={false}>
                  {theme === 'dark' ? (
                    <motion.svg key="sun" initial={{ rotate: -90, opacity: 0, scale: 0.5 }} animate={{ rotate: 0, opacity: 1, scale: 1 }} exit={{ rotate: 90, opacity: 0, scale: 0.5 }} transition={{ duration: 0.2 }} className="w-[18px] h-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                    </motion.svg>
                  ) : (
                    <motion.svg key="moon" initial={{ rotate: 90, opacity: 0, scale: 0.5 }} animate={{ rotate: 0, opacity: 1, scale: 1 }} exit={{ rotate: -90, opacity: 0, scale: 0.5 }} transition={{ duration: 0.2 }} className="w-[18px] h-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                    </motion.svg>
                  )}
                </AnimatePresence>
              </motion.button>

              {/* Apply CTA */}
              <Link to="/admissions" className="hidden md:inline-flex">
                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="relative group">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-secondary to-amber-400 rounded-xl blur-sm opacity-50 group-hover:opacity-80 transition-opacity duration-300" />
                  <div className="relative bg-gradient-to-r from-secondary to-amber-500 text-primary-dark text-sm font-semibold px-5 py-2.5 rounded-xl shadow-lg shadow-secondary/20">
                    Apply Now
                  </div>
                </motion.div>
              </Link>

              {/* Mobile hamburger */}
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => dispatch(mobileMenuOpen ? closeMenu() : openMenu())}
                className="lg:hidden w-10 h-10 rounded-xl flex items-center justify-center text-white/70 hover:text-white hover:bg-white/[0.06] transition-all duration-200"
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileMenuOpen}
              >
                <div className="w-5 h-4 relative flex flex-col justify-between">
                  <motion.span animate={mobileMenuOpen ? { rotate: 45, y: 7.5 } : { rotate: 0, y: 0 }} className="block h-[2px] w-full bg-current rounded-full origin-center" />
                  <motion.span animate={mobileMenuOpen ? { opacity: 0, x: 10 } : { opacity: 1, x: 0 }} className="block h-[2px] w-3/4 bg-current rounded-full" />
                  <motion.span animate={mobileMenuOpen ? { rotate: -45, y: -7.5 } : { rotate: 0, y: 0 }} className="block h-[2px] w-full bg-current rounded-full origin-center" />
                </div>
              </motion.button>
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
              className="fixed inset-0 bg-black/60 backdrop-blur-md z-40 lg:hidden"
              onClick={handleCloseMenu}
              aria-hidden="true"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="fixed top-0 right-0 bottom-0 w-[min(85vw,340px)] bg-gray-950 z-50 lg:hidden shadow-2xl shadow-black/50 overflow-y-auto border-l border-white/[0.06]"
              role="dialog"
              aria-modal="true"
              aria-label="Navigation menu"
            >
              <div className="p-5 sm:p-6">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-secondary to-amber-400 flex items-center justify-center text-primary-dark font-serif font-bold text-sm">
                      P
                    </div>
                    <span className="font-serif font-bold text-lg text-white">Menu</span>
                  </div>
                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={handleCloseMenu}
                    className="w-9 h-9 rounded-xl flex items-center justify-center bg-white/[0.06] hover:bg-white/[0.1] text-white/50 hover:text-white transition-all"
                    aria-label="Close menu"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" /></svg>
                  </motion.button>
                </div>

                <nav className="space-y-0.5" aria-label="Mobile navigation">
                  {NAV_LINKS.map((link, i) => {
                    const isActive = location.pathname === link.path;
                    return (
                      <motion.div
                        key={link.path}
                        initial={{ opacity: 0, x: 24 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.05 + i * 0.03, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <Link
                          to={link.path}
                          onClick={handleCloseMenu}
                          className={cn(
                            'flex items-center gap-3 px-4 py-3 rounded-xl text-[15px] font-medium transition-all duration-200 min-h-[48px]',
                            isActive
                              ? 'bg-white/[0.06] text-secondary'
                              : 'text-white/50 hover:text-white hover:bg-white/[0.04]'
                          )}
                        >
                          {isActive && (
                            <motion.div layoutId="mobile-active" className="w-1 h-5 bg-secondary rounded-full flex-shrink-0" />
                          )}
                          {link.label}
                        </Link>
                        {link.children && (
                          <div className="ml-5 pl-4 border-l border-white/[0.06] space-y-0.5 mt-0.5">
                            {link.children.map((child) => (
                              <Link
                                key={child.path}
                                to={child.path}
                                onClick={handleCloseMenu}
                                className={cn(
                                  'block px-4 py-2.5 rounded-lg text-sm transition-all duration-200 min-h-[40px] flex items-center',
                                  location.pathname === child.path ? 'text-secondary/90' : 'text-white/30 hover:text-white/60'
                                )}
                              >
                                {child.label}
                              </Link>
                            ))}
                          </div>
                        )}
                      </motion.div>
                    );
                  })}
                </nav>

                <div className="mt-8 pt-6 border-t border-white/[0.06]">
                  <button
                    onClick={() => dispatch(toggleTheme())}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-white/40 hover:text-white/60 hover:bg-white/[0.04] transition-all duration-200 mb-3"
                  >
                    {theme === 'dark' ? (
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
                    ) : (
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>
                    )}
                    {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
                  </button>

                  <Link to="/admissions" onClick={handleCloseMenu}>
                    <motion.div whileTap={{ scale: 0.97 }} className="relative group">
                      <div className="absolute -inset-0.5 bg-gradient-to-r from-secondary to-amber-400 rounded-xl blur-sm opacity-40 group-hover:opacity-60 transition-opacity" />
                      <div className="relative bg-gradient-to-r from-secondary to-amber-500 text-primary-dark text-sm font-bold px-6 py-3.5 rounded-xl text-center shadow-lg">
                        Apply Now
                      </div>
                    </motion.div>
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

/* Extracted NavItem for clean rendering */
function NavItem({ link, location, hoveredLink, setHoveredLink }) {
  const isActive = location.pathname === link.path ||
    (link.children && link.children.some(c => location.pathname === c.path));

  return (
    <div
      className="relative"
      onMouseEnter={() => setHoveredLink(link.label)}
      onMouseLeave={() => setHoveredLink(null)}
    >
      <Link
        to={link.path}
        className={cn(
          'relative px-4 xl:px-5 py-2 text-[13px] font-medium rounded-xl transition-all duration-200',
          isActive ? 'text-secondary' : 'text-white/50 hover:text-white'
        )}
      >
        {isActive && (
          <motion.div
            layoutId="nav-pill"
            className="absolute inset-0 bg-white/[0.06] rounded-xl"
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
          />
        )}
        <span className="relative z-10 flex items-center gap-1">
          {link.label}
          {link.children && (
            <svg className="w-3 h-3 opacity-40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
            </svg>
          )}
        </span>
      </Link>

      {/* Dropdown */}
      <AnimatePresence>
        {link.children && hoveredLink === link.label && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-full left-1/2 -translate-x-1/2 mt-3 bg-gray-900/95 backdrop-blur-xl rounded-2xl shadow-2xl shadow-black/40 border border-white/[0.08] py-2 min-w-[200px] overflow-hidden"
          >
            <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rotate-45 bg-gray-900/95 border-l border-t border-white/[0.08]" />
            {link.children.map((child) => (
              <Link
                key={child.path}
                to={child.path}
                className={cn(
                  'block px-5 py-2.5 text-sm transition-all duration-150 relative',
                  location.pathname === child.path
                    ? 'text-secondary bg-secondary/5'
                    : 'text-white/60 hover:text-white hover:bg-white/[0.04]'
                )}
              >
                {location.pathname === child.path && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-4 bg-secondary rounded-r-full" />
                )}
                {child.label}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
