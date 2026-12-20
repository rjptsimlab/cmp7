import { useEffect, useState, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { SITE_CONFIG } from '../data/siteConfig';

function WorkshopMonogram({ inverted = false }: { inverted?: boolean }) {
  return (
    <svg
      width="26"
      height="26"
      viewBox="0 0 26 26"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect
        x="0.75"
        y="0.75"
        width="24.5"
        height="24.5"
        fill={inverted ? '#191E26' : '#FFFFFF'}
        stroke={inverted ? 'rgba(255,255,255,0.28)' : '#191E26'}
        strokeWidth="1.25"
      />
      <rect x="5" y="5" width="7" height="16" fill={inverted ? '#FFFFFF' : '#191E26'} />
      <rect x="14" y="5" width="7" height="7" fill="#3156D8" />
      <rect x="14" y="14" width="7" height="7" fill="#C6F36B" />
    </svg>
  );
}

function isNavItemActive(pathname: string, itemPath: string): boolean {
  if (itemPath === '/services') {
    return pathname === '/services' || pathname.startsWith('/services/');
  }
  if (itemPath === '/solutions') {
    return pathname === '/solutions' || pathname === '/industries';
  }
  if (itemPath === '/work') {
    return pathname === '/work' || pathname.startsWith('/work/');
  }
  if (itemPath === '/insights') {
    return pathname === '/insights' || pathname.startsWith('/insights/');
  }
  return pathname === itemPath;
}

export function EngineeringHeader() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstMobileLinkRef = useRef<HTMLAnchorElement>(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 36,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) {
      document.body.style.overflow = '';
      return;
    }
    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => {
      firstMobileLinkRef.current?.focus();
    }, 60);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const isContactActive = pathname === '/contact';

  return (
    <>
      <motion.header
        initial={prefersReducedMotion ? false : { opacity: 0, y: -6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        className={`sticky top-0 z-40 w-full transition-[background-color,border-color,box-shadow] duration-200 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-sm border-b border-[#191E26]/15 shadow-[0_1px_0_rgba(25,30,38,0.06)]'
            : 'bg-[#F2F4F7] border-b border-[#DCE1E8]'
        }`}
      >
        {/* Subtle technical top reference strip on desktop when unscrolled */}
        <div
          className={`hidden lg:block overflow-hidden transition-[max-height,opacity] duration-200 border-b border-[#DCE1E8]/80 bg-white/50 ${
            scrolled ? 'max-h-0 opacity-0 border-b-0' : 'max-h-7 opacity-100'
          }`}
          aria-hidden="true"
        >
          <div className="max-w-[1440px] mx-auto px-6 h-7 flex items-center justify-between font-mono text-[10px] tracking-[0.08em] text-[#525D6D]">
            <span>NAV-CTRL · PRODUCT ENGINEERING INTERFACE</span>
            <span className="tabular-nums">18.5204° N / 73.8567° E · PUNE, INDIA</span>
          </div>
        </div>

        {/* Desktop Engineering Navigation Bar */}
        <div
          className={`hidden lg:grid grid-cols-[auto_1fr_auto] items-stretch max-w-[1440px] mx-auto transition-[height] duration-200 ${
            scrolled ? 'h-[60px]' : 'h-[74px]'
          }`}
        >
          {/* LEFT COMPARTMENT — BRAND IDENTITY */}
          <Link
            to="/"
            className="flex items-center gap-3 px-4 xl:px-6 border-r border-[#DCE1E8] hover:bg-white/70 transition-colors group shrink-0"
          >
            <WorkshopMonogram />
            <div className="flex flex-col leading-none min-w-0">
              <span className="font-display text-[14px] xl:text-[15px] font-bold tracking-[-0.02em] text-[#191E26] whitespace-nowrap group-hover:text-[#3156D8] transition-colors">
                {SITE_CONFIG.brandName}
              </span>
              <div
                className={`overflow-hidden transition-[max-height,opacity,margin] duration-200 ${
                  scrolled
                    ? 'max-h-0 opacity-0 mt-0'
                    : 'max-h-5 opacity-100 mt-1.5'
                }`}
              >
                <span className="font-mono text-[9.5px] xl:text-[10px] tracking-[0.06em] text-[#525D6D] whitespace-nowrap flex items-center gap-1.5">
                  <span className="hidden xl:inline">PRODUCT ENGINEERING STUDIO</span>
                  <span className="xl:hidden">PRODUCT STUDIO</span>
                  <span className="text-[#AEB6C2]" aria-hidden="true">/</span>
                  <span className="text-[#191E26]">PUNE</span>
                </span>
              </div>
            </div>
          </Link>

          {/* CENTRE COMPARTMENT — SEGMENTED NUMBERED NAVIGATION */}
          <nav
            aria-label="Primary navigation"
            className="flex items-stretch justify-center px-1 overflow-hidden"
          >
            <ul className="flex items-stretch h-full">
              {SITE_CONFIG.navigation.map((item) => {
                const active = isNavItemActive(pathname, item.path);
                return (
                  <li key={item.path} className="relative flex items-stretch">
                    <Link
                      to={item.path}
                      aria-current={active ? 'page' : undefined}
                      className={`group relative flex items-center gap-1.5 px-2.5 xl:px-4 h-full text-[10.5px] xl:text-[12px] font-mono tracking-[0.05em] uppercase whitespace-nowrap shrink-0 transition-colors ${
                        active
                          ? 'text-[#191E26] font-medium bg-white/80'
                          : 'text-[#525D6D] hover:text-[#191E26] hover:bg-white/50'
                      }`}
                    >
                      <span
                        className={`text-[9.5px] xl:text-[10px] tabular-nums transition-colors ${
                          active
                            ? 'text-[#3156D8]'
                            : 'text-[#AEB6C2] group-hover:text-[#3156D8]'
                        }`}
                      >
                        {item.index}
                      </span>
                      <span>{item.label}</span>

                      {active && (
                        <motion.span
                          layoutId="eng-nav-indicator"
                          transition={
                            prefersReducedMotion
                              ? { duration: 0 }
                              : { type: 'spring', stiffness: 420, damping: 36 }
                          }
                          className="absolute left-0 right-0 bottom-0 h-[2.5px] bg-[#3156D8]"
                        />
                      )}
                      {!active && (
                        <span
                          aria-hidden="true"
                          className="absolute left-4 right-4 bottom-0 h-[1.5px] bg-[#191E26]/25 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-200"
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* RIGHT COMPARTMENT — PRIMARY CTA */}
          <div className="flex items-stretch border-l border-[#DCE1E8] shrink-0">
            <Link
              to="/contact"
              className={`group relative flex items-center gap-2 px-4 xl:px-7 font-mono text-[10.5px] xl:text-[12px] font-medium tracking-[0.05em] uppercase whitespace-nowrap transition-colors duration-200 ${
                isContactActive
                  ? 'bg-[#191E26] text-white'
                  : 'bg-[#3156D8] text-white hover:bg-[#191E26]'
              }`}
            >
              <span className="transition-transform duration-200 group-hover:-translate-x-0.5">
                Discuss a Project
              </span>
              <ArrowUpRight
                className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-[#C6F36B]"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        {/* MOBILE & TABLET — INDEPENDENT COMPACT CONTROL PANEL */}
        <div className="lg:hidden flex items-stretch justify-between h-16 border-b border-transparent">
          <Link
            to="/"
            className="flex items-center gap-3 px-4 sm:px-6 min-w-0 flex-1 hover:bg-white/60 transition-colors"
            aria-label={`${SITE_CONFIG.brandName} — Home`}
          >
            <WorkshopMonogram />
            <div className="flex flex-col leading-none min-w-0">
              <span className="font-display text-[15px] font-bold tracking-[-0.02em] text-[#191E26] truncate">
                {SITE_CONFIG.brandName}
              </span>
              <span className="hidden sm:block font-mono text-[9.5px] tracking-[0.08em] text-[#525D6D] mt-1 truncate">
                PRODUCT STUDIO · PUNE / INDIA
              </span>
            </div>
          </Link>

          <div className="flex items-stretch shrink-0 border-l border-[#DCE1E8]">
            {/* Compact project action */}
            <Link
              to="/contact"
              aria-label="Discuss a project"
              className={`w-14 sm:w-auto sm:px-4 flex items-center justify-center gap-1.5 border-r border-[#DCE1E8] transition-colors ${
                isContactActive
                  ? 'bg-[#191E26] text-white'
                  : 'bg-[#3156D8] text-white active:bg-[#191E26]'
              }`}
            >
              <span className="hidden sm:inline font-mono text-[10px] tracking-[0.06em] uppercase whitespace-nowrap">
                Project
              </span>
              <ArrowUpRight className="w-4 h-4 text-[#C6F36B]" aria-hidden="true" />
            </Link>

            {/* Custom animated precision menu icon */}
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-control-panel"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="w-16 flex flex-col items-center justify-center bg-white text-[#191E26] hover:bg-[#F2F4F7] transition-colors cursor-pointer relative"
            >
              <span className="sr-only">Toggle navigation</span>
              <div className="w-5 h-3.5 relative flex flex-col justify-between" aria-hidden="true">
                <motion.span
                  animate={
                    mobileOpen
                      ? { rotate: 45, y: 6, width: '100%' }
                      : { rotate: 0, y: 0, width: '100%' }
                  }
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="block h-[1.75px] bg-[#191E26] origin-center"
                />
                <motion.span
                  animate={
                    mobileOpen
                      ? { opacity: 0, scaleX: 0 }
                      : { opacity: 1, scaleX: 1 }
                  }
                  transition={{ duration: 0.14 }}
                  className="block h-[1.75px] w-3.5 ml-auto bg-[#3156D8] origin-right"
                />
                <motion.span
                  animate={
                    mobileOpen
                      ? { rotate: -45, y: -6, width: '100%' }
                      : { rotate: 0, y: 0, width: '100%' }
                  }
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="block h-[1.75px] bg-[#191E26] origin-center"
                />
              </div>
            </button>
          </div>
        </div>

        {/* Hairline scroll-progress indicator */}
        <motion.div
          style={{ scaleX: prefersReducedMotion ? 0 : scaleX }}
          className="h-[2px] w-full bg-[#3156D8] origin-left pointer-events-none"
          aria-hidden="true"
        />
      </motion.header>

      {/* Full-Screen Mobile Blueprint Control Panel */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-control-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden fixed inset-0 top-16 z-30 bg-[#191E26] text-white workshop-grid-dark overflow-y-auto flex flex-col justify-between"
          >
            {/* Top specification strip */}
            <div className="px-5 sm:px-8 pt-6 pb-4 flex items-center justify-between border-b border-white/10 font-mono text-[10px] tracking-[0.08em] text-[#AEB6C2]">
              <span>NAVIGATION INDEX</span>
              <span>PUNE / INDIA</span>
            </div>

            {/* Numbered large navigation links */}
            <nav aria-label="Mobile navigation" className="flex-1 px-5 sm:px-8 py-4">
              <ul className="divide-y divide-white/10">
                {[
                  ...SITE_CONFIG.navigation,
                  { index: '07', label: 'Contact', path: '/contact' },
                ].map((item, idx) => {
                  const active = isNavItemActive(pathname, item.path);
                  return (
                    <motion.li
                      key={item.path}
                      initial={prefersReducedMotion ? false : { opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.2,
                        delay: prefersReducedMotion ? 0 : idx * 0.03,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    >
                      <Link
                        ref={idx === 0 ? firstMobileLinkRef : undefined}
                        to={item.path}
                        aria-current={active ? 'page' : undefined}
                        className="group min-h-[58px] py-3.5 flex items-center justify-between gap-4"
                      >
                        <div className="flex items-baseline gap-4 min-w-0">
                          <span
                            className={`font-mono text-xs tabular-nums ${
                              active ? 'text-[#C6F36B]' : 'text-[#AEB6C2]'
                            }`}
                          >
                            {item.index}
                          </span>
                          <span
                            className={`font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] transition-colors ${
                              active
                                ? 'text-[#C6F36B]'
                                : 'text-white group-hover:text-[#C6F36B]'
                            }`}
                          >
                            {item.label}
                          </span>
                        </div>
                        <ArrowUpRight
                          className={`w-5 h-5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                            active ? 'text-[#C6F36B]' : 'text-white/40'
                          }`}
                          aria-hidden="true"
                        />
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>

            {/* Bottom brand signature & primary CTA */}
            <div className="px-5 sm:px-8 pt-6 pb-8 border-t border-white/10 bg-[#191E26]/95 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-[#AEB6C2]">
                <span>PRODUCT ENGINEERING STUDIO</span>
                <Link
                  to="/careers"
                  className="text-white/80 underline underline-offset-4 hover:text-[#C6F36B]"
                >
                  Careers
                </Link>
              </div>
              <Link
                to="/contact"
                className="w-full min-h-[52px] inline-flex items-center justify-center gap-2.5 bg-[#3156D8] text-white font-mono text-xs font-medium tracking-[0.06em] uppercase hover:bg-[#2645B5] transition-colors"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="w-4 h-4 text-[#C6F36B]" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
