import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { profileData } from '../data/profileData';
import BrandLogo from './BrandLogo';

const BADGE_LABEL = 'OPEN TO OPPORTUNITIES';

function AvailabilityBadge({ onClick, compact = false, fullWidth = false, animateEntry = false }) {
  const prefersReducedMotion = useReducedMotion();

  const baseClasses = [
    'group inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-[#315B4A] bg-[#222B28] text-[#B9F5CE] whitespace-nowrap transition-all duration-250 ease-out',
    'hover:border-[#4ADE80]/60 hover:bg-[#293631] hover:text-[#D5FCE2] hover:shadow-[0_0_20px_-4px_rgba(74,222,128,0.28)]',
    'focus-visible:outline-2 focus-visible:outline-[#4ADE80] focus-visible:outline-offset-2',
    compact
      ? 'px-3 py-1.5 text-[10px] font-semibold tracking-[0.1em] uppercase'
      : 'px-3 py-1.5 text-[10.5px] font-semibold tracking-[0.11em] uppercase xl:px-3.5 xl:text-[11px]',
    fullWidth ? 'w-full py-2.5' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const content = (
    <>
      <span className="relative flex h-2 w-2 shrink-0 items-center justify-center" aria-hidden="true">
        <span className="availability-dot-ring absolute inline-flex h-full w-full rounded-full bg-[#4ADE80]" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-[#4ADE80] shadow-[0_0_8px_rgba(74,222,128,0.65)]" />
      </span>
      <span>{BADGE_LABEL}</span>
      <ArrowUpRight
        size={compact ? 12 : 13}
        strokeWidth={2.2}
        className="shrink-0 text-[#86E6A9] transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#D5FCE2]"
        aria-hidden="true"
      />
    </>
  );

  if (animateEntry && !prefersReducedMotion) {
    return (
      <motion.a
        href="#contact"
        onClick={onClick}
        aria-label="Open to opportunities — scroll to Contact section"
        title="Open to internships & entry-level opportunities"
        initial={{ opacity: 0, x: 8 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.45, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
        className={baseClasses}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <a
      href="#contact"
      onClick={onClick}
      aria-label="Open to opportunities — scroll to Contact section"
      title="Open to internships & entry-level opportunities"
      className={baseClasses}
    >
      {content}
    </a>
  );
}

export default function Navbar() {
  const prefersReducedMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = profileData.navLinks.map((link) => link.href.replace('#', ''));
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(`#${visible[0].target.id}`);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.3, 0.6],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const scrollToSection = (href, delayMs = 0) => {
    const id = href.replace('#', '');
    const performScroll = () => {
      const targetEl = document.getElementById(id);
      if (!targetEl) return;
      const isDesktop = window.matchMedia('(min-width: 1024px)').matches;
      const headerOffset = isDesktop ? 88 : 72;
      const targetTop = Math.max(
        0,
        targetEl.getBoundingClientRect().top + window.scrollY - headerOffset
      );
      window.scrollTo({
        top: targetTop,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
      window.history.replaceState(null, '', href);
    };

    if (delayMs > 0) {
      window.setTimeout(performScroll, delayMs);
    } else {
      performScroll();
    }
  };

  const handleNavClick = (href) => {
    setActiveSection(href);
    setMobileOpen(false);
  };

  const handleMobileNavClick = (e, href) => {
    e.preventDefault();
    setActiveSection(href);
    setMobileOpen(false);
    scrollToSection(href, 80);
  };

  const handleBadgeClick = (e) => {
    e.preventDefault();
    const wasMobileOpen = mobileOpen;
    setActiveSection('#contact');
    setMobileOpen(false);
    scrollToSection('#contact', wasMobileOpen ? 80 : 0);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 w-full transition-colors duration-300 lg:sticky ${
          scrolled || mobileOpen
            ? 'border-b border-[#383838]/75 bg-[#151515]/88 backdrop-blur-md'
            : 'border-b border-transparent bg-[#151515]/40 backdrop-blur-[2px]'
        }`}
      >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
        {/* Left: Redesigned Personal Brand Logo (shared component) */}
        <BrandLogo onClick={() => handleNavClick('#home')} />

        {/* Right: Desktop Navigation + Availability Badge */}
        <div className="hidden items-center gap-5 lg:flex xl:gap-7">
          <nav aria-label="Primary navigation" className="flex items-center gap-4 xl:gap-6">
            {profileData.navLinks.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className={`group relative py-1 text-[13px] font-medium transition-colors duration-200 xl:text-sm ${
                    isActive ? 'text-white' : 'text-[#B8B8B8] hover:text-white'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute right-0 -bottom-0.5 left-0 h-[2px] origin-left rounded-full bg-gradient-to-r from-[#36B9E9] to-[#A879D8] transition-transform duration-250 ease-out ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                    aria-hidden="true"
                  />
                </a>
              );
            })}
          </nav>

          <div className="h-4 w-[1px] shrink-0 bg-[#383838]" aria-hidden="true" />

          <AvailabilityBadge onClick={handleBadgeClick} animateEntry />
        </div>

        {/* Tablet & Mobile Right Controls */}
        <div className="flex items-center gap-3 lg:hidden">
          <div className="hidden md:block">
            <AvailabilityBadge onClick={handleBadgeClick} compact animateEntry />
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="flex h-10 w-10 shrink-0 cursor-pointer touch-manipulation items-center justify-center rounded-xl border border-[#383838] bg-[#202020] text-white transition-colors hover:border-[#36B9E9]/70"
          >
            {mobileOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Panel */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="max-h-[calc(100svh-4.5rem)] overflow-y-auto border-b border-[#383838] bg-[#181818]/98 backdrop-blur-lg lg:hidden"
          >
            <nav
              aria-label="Mobile navigation"
              className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-4 sm:px-8"
            >
              {profileData.navLinks.map((link) => {
                const isActive = activeSection === link.href;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleMobileNavClick(e, link.href)}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#202020] text-white'
                        : 'text-[#B8B8B8] hover:bg-[#202020]/70 hover:text-white'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-[#36B9E9]"
                        aria-hidden="true"
                      />
                    )}
                  </a>
                );
              })}

              <div className="mt-3 border-t border-[#383838] pt-4 md:hidden">
                <AvailabilityBadge onClick={handleBadgeClick} compact fullWidth />
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
      </header>

      {/* Mobile tap-outside backdrop */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
            className="fixed inset-0 top-18 z-40 bg-black/50 backdrop-blur-[2px] lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Keeps mobile content from starting behind the fixed mobile header */}
      <div className="h-18 lg:hidden" aria-hidden="true" />
    </>
  );
}
