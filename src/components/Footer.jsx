import { motion, useReducedMotion } from 'motion/react';
import { ArrowUp } from 'lucide-react';
import { profileData } from '../data/profileData';
import BrandLogo from './BrandLogo';
import SocialLinks from './SocialLinks';

const EASE = [0.22, 1, 0.36, 1];

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const prefersReducedMotion = useReducedMotion();

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  const reveal = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 'some' },
          transition: { duration: 0.5, delay, ease: EASE },
        };

  return (
    <footer className="relative bg-[#111111]">
      {/* Refined subtle gradient top edge separator */}
      <div
        className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#383838] to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#36B9E9]/25 to-transparent"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-5 pt-14 pb-9 sm:px-8 lg:px-10">
        {/* Top Footer Area — Balanced 3-part layout */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8 lg:gap-12">
          {/* Left: Personal Branding */}
          <motion.div
            {...reveal(0)}
            className="flex flex-col items-center text-center md:col-span-5 md:items-start md:text-left"
          >
            <BrandLogo animateOnMount={false} />
            <p className="mt-3 text-sm font-medium text-[#E4E4E4]">
              {profileData.tagline}
            </p>
            <p className="mt-2 max-w-xs text-xs leading-relaxed text-[#8A8A8A] sm:text-[13px]">
              Turning data into meaningful insights and supporting smarter business decisions.
            </p>
          </motion.div>

          {/* Center: Quick Navigation */}
          <motion.div
            {...reveal(0.08)}
            className="flex flex-col items-center text-center md:col-span-4 md:items-start md:text-left"
          >
            <h2 className="text-[11px] font-semibold tracking-[0.18em] text-[#8A8A8A] uppercase">
              Navigation
            </h2>
            <nav
              aria-label="Footer navigation"
              className="mt-4 flex flex-wrap justify-center gap-x-5 gap-y-2.5 md:grid md:grid-cols-2 md:justify-start md:gap-x-8 md:gap-y-2.5"
            >
              {profileData.navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="group relative w-fit text-sm text-[#B8B8B8] transition-colors duration-200 hover:text-white"
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className="absolute right-0 -bottom-0.5 left-0 h-[1.5px] origin-left scale-x-0 rounded-full bg-gradient-to-r from-[#36B9E9] to-[#7BE2FF]/70 transition-transform duration-250 ease-out group-hover:scale-x-100"
                  />
                </a>
              ))}
            </nav>
          </motion.div>

          {/* Right: Social Connections & Back to Top */}
          <motion.div
            {...reveal(0.14)}
            className="flex flex-col items-center md:col-span-3 md:items-end"
          >
            <h2 className="text-[11px] font-semibold tracking-[0.18em] text-[#8A8A8A] uppercase">
              Connect
            </h2>

            <SocialLinks
              socials={profileData.socials}
              includeEmail={false}
              size="md"
              className="mt-4"
            />

            <button
              type="button"
              onClick={handleScrollToTop}
              aria-label="Back to top"
              title="Back to top"
              className="group mt-5 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#383838] bg-[#1A1A1A] px-4 py-2 text-xs font-medium text-[#D4D4D4] transition-all duration-200 hover:border-[#36B9E9]/65 hover:bg-[#202020] hover:text-[#36B9E9] focus-visible:outline-2 focus-visible:outline-[#36B9E9] focus-visible:outline-offset-2 active:scale-95"
            >
              <ArrowUp
                size={14}
                strokeWidth={2.2}
                className="transition-transform duration-200 ease-out group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
              <span>Back to Top</span>
            </button>
          </motion.div>
        </div>

        {/* Bottom Footer Area */}
        <motion.div
          {...reveal(0.18)}
          className="mt-12 flex flex-col items-center gap-2 border-t border-[#383838]/60 pt-6 text-center text-xs text-[#8A8A8A] sm:flex-row sm:items-center sm:justify-between sm:text-left"
        >
          <p>&copy; {currentYear} Ronit Prasad. All rights reserved.</p>
          <p>Data Analytics &amp; Business Analysis Portfolio.</p>
        </motion.div>
      </div>
    </footer>
  );
}
