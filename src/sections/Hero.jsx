import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowDownRight, Download } from 'lucide-react';
import { profileData } from '../data/profileData';
import Button from '../components/Button';
import SocialLinks from '../components/SocialLinks';
import heroProfileImg from '../assets/images/Self_photo.png';

const EASE = [0.22, 1, 0.36, 1];

const HERO_GREETING = profileData.greeting;
const HERO_LINE_1 = 'ASPIRING';
const HERO_LINE_2 = 'DATA ANALYST';
const HERO_LINE_3 = 'BUSINESS ANALYST';
const HERO_SUBHEADING = profileData.subheading;

// Minimal, low-density floating particles positioned behind/around the hero text area.
// Only 3 render on mobile (< sm) to stay ultra-clean and lightweight.
const HERO_PARTICLES = [
  {
    id: 'p1',
    className: 'top-[14%] left-[6%] h-1.5 w-1.5 bg-[#36B9E9]',
    style: { '--p-duration': '13s', '--p-delay': '-2s', '--p-dx': '8px', '--p-dy': '-20px', '--p-opacity-min': '0.16', '--p-opacity-max': '0.45' },
    mobileVisible: true,
  },
  {
    id: 'p2',
    className: 'top-[58%] left-[12%] h-1 w-1 bg-[#A879D8]',
    style: { '--p-duration': '16s', '--p-delay': '-5s', '--p-dx': '-6px', '--p-dy': '-18px', '--p-opacity-min': '0.15', '--p-opacity-max': '0.4' },
    mobileVisible: true,
  },
  {
    id: 'p3',
    className: 'top-[26%] left-[44%] h-1 w-1 bg-white',
    style: { '--p-duration': '15s', '--p-delay': '-1s', '--p-dx': '10px', '--p-dy': '-16px', '--p-opacity-min': '0.12', '--p-opacity-max': '0.32' },
    mobileVisible: true,
  },
  {
    id: 'p4',
    className: 'top-[76%] left-[34%] h-1.5 w-1.5 bg-[#36B9E9]',
    style: { '--p-duration': '18s', '--p-delay': '-7s', '--p-dx': '12px', '--p-dy': '-24px', '--p-opacity-min': '0.1', '--p-opacity-max': '0.3' },
    mobileVisible: false,
  },
  {
    id: 'p5',
    className: 'top-[18%] left-[28%] h-1 w-1 bg-[#A879D8]',
    style: { '--p-duration': '14s', '--p-delay': '-4s', '--p-dx': '-8px', '--p-dy': '-20px', '--p-opacity-min': '0.14', '--p-opacity-max': '0.36' },
    mobileVisible: false,
  },
  {
    id: 'p6',
    className: 'top-[42%] left-[52%] h-1 w-1 bg-[#36B9E9]',
    style: { '--p-duration': '17s', '--p-delay': '-9s', '--p-dx': '-10px', '--p-dy': '-14px', '--p-opacity-min': '0.1', '--p-opacity-max': '0.28' },
    mobileVisible: false,
  },
  {
    id: 'p7',
    className: 'top-[68%] left-[48%] h-1 w-1 bg-white',
    style: { '--p-duration': '19s', '--p-delay': '-3s', '--p-dx': '6px', '--p-dy': '-18px', '--p-opacity-min': '0.08', '--p-opacity-max': '0.24' },
    mobileVisible: false,
  },
];

export default function Hero({ introComplete = true }) {
  const prefersReducedMotion = useReducedMotion();
  const baseDelay = prefersReducedMotion ? 0 : introComplete ? 0.05 : 0.85;

  // Regular repeating medium-speed typing animation strictly for the 5 featured Hero lines:
  // Greeting -> ASPIRING -> DATA ANALYST -> & BUSINESS ANALYST -> MSc IT Student | Data Analytics & AI
  const [greetingLen, setGreetingLen] = useState(() => (prefersReducedMotion ? HERO_GREETING.length : 0));
  const [line1Len, setLine1Len] = useState(() => (prefersReducedMotion ? HERO_LINE_1.length : 0));
  const [line2Len, setLine2Len] = useState(() => (prefersReducedMotion ? HERO_LINE_2.length : 0));
  const [line3Len, setLine3Len] = useState(() => (prefersReducedMotion ? HERO_LINE_3.length : 0));
  const [subLen, setSubLen] = useState(() => (prefersReducedMotion ? HERO_SUBHEADING.length : 0));
  const [typingStage, setTypingStage] = useState(() => (prefersReducedMotion ? 5 : 0));

  useEffect(() => {
    if (prefersReducedMotion) {
      setGreetingLen(HERO_GREETING.length);
      setLine1Len(HERO_LINE_1.length);
      setLine2Len(HERO_LINE_2.length);
      setLine3Len(HERO_LINE_3.length);
      setSubLen(HERO_SUBHEADING.length);
      setTypingStage(5);
      return undefined;
    }

    if (!introComplete) return undefined;

    let timer;
    if (typingStage === 0) {
      if (greetingLen < HERO_GREETING.length) {
        timer = window.setTimeout(() => setGreetingLen((n) => n + 1), greetingLen === 0 ? 220 : 58);
      } else {
        timer = window.setTimeout(() => setTypingStage(1), 160);
      }
    } else if (typingStage === 1) {
      if (line1Len < HERO_LINE_1.length) {
        timer = window.setTimeout(() => setLine1Len((n) => n + 1), 82);
      } else {
        timer = window.setTimeout(() => setTypingStage(2), 140);
      }
    } else if (typingStage === 2) {
      if (line2Len < HERO_LINE_2.length) {
        timer = window.setTimeout(() => setLine2Len((n) => n + 1), 75);
      } else {
        timer = window.setTimeout(() => setTypingStage(3), 140);
      }
    } else if (typingStage === 3) {
      if (line3Len < HERO_LINE_3.length) {
        timer = window.setTimeout(() => setLine3Len((n) => n + 1), 68);
      } else {
        timer = window.setTimeout(() => setTypingStage(4), 180);
      }
    } else if (typingStage === 4) {
      if (subLen < HERO_SUBHEADING.length) {
        timer = window.setTimeout(() => setSubLen((n) => n + 1), 52);
      } else {
        timer = window.setTimeout(() => setTypingStage(5), 2800);
      }
    } else if (typingStage === 5) {
      // Pause finished — restart the typing sequence smoothly
      timer = window.setTimeout(() => {
        setGreetingLen(0);
        setLine1Len(0);
        setLine2Len(0);
        setLine3Len(0);
        setSubLen(0);
        setTypingStage(0);
      }, 320);
    }

    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion, introComplete, typingStage, greetingLen, line1Len, line2Len, line3Len, subLen]);

  const fadeUp = (delayOffset = 0, duration = 0.56) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration, delay: baseDelay + delayOffset, ease: EASE },
        };

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative isolate flex min-h-[calc(100svh-4.5rem)] items-center overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-20 lg:py-16"
    >
      {/* Existing subtle directional ambient light behind the hero portrait */}
      <div
        className="pointer-events-none absolute top-1/2 right-0 h-[520px] w-[520px] -translate-y-1/2 translate-x-1/4 rounded-full bg-[#36B9E9]/[0.06] blur-[110px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-10 right-1/4 h-[340px] w-[340px] rounded-full bg-[#A879D8]/[0.055] blur-[100px]"
        aria-hidden="true"
      />

      {/* ANIMATION A: Subtle animated blue/purple glow drifting behind hero text */}
      <div
        className="hero-glow-a pointer-events-none absolute top-[18%] -left-16 h-[240px] w-[240px] rounded-full bg-[#36B9E9]/[0.06] blur-[80px] sm:h-[340px] sm:w-[340px] sm:bg-[#36B9E9]/[0.08] sm:blur-[105px] lg:left-[2%]"
        aria-hidden="true"
      />
      <div
        className="hero-glow-b pointer-events-none absolute bottom-[16%] left-[8%] h-[210px] w-[210px] rounded-full bg-[#A879D8]/[0.055] blur-[78px] sm:h-[300px] sm:w-[300px] sm:bg-[#A879D8]/[0.075] sm:blur-[100px] lg:left-[18%]"
        aria-hidden="true"
      />

      {/* ANIMATION B: Low-density subtle floating particles */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        {HERO_PARTICLES.map((particle) => (
          <span
            key={particle.id}
            style={particle.style}
            className={`hero-particle absolute rounded-full ${particle.className} ${
              particle.mobileVisible ? 'block' : 'hidden sm:block'
            }`}
          />
        ))}
      </div>

      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-10">
        {/* LEFT SIDE – Introduction */}
        <div className="relative order-2 flex w-full min-w-0 flex-col items-start lg:order-1 lg:col-span-6 xl:col-span-7">
          {/* ANIMATION D: One subtle rotating circular outline ring behind text area */}
          <div
            className="hero-orbit-ring pointer-events-none absolute -top-10 -left-10 -z-10 hidden h-[280px] w-[280px] rounded-full border border-dashed border-white/[0.06] md:block lg:h-[340px] lg:w-[340px]"
            aria-hidden="true"
          >
            <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#36B9E9]/55 shadow-[0_0_12px_rgba(54,185,233,0.45)]" />
          </div>

          {/* 1. Small introductory label (typed) */}
          <p
            className="inline-flex min-h-[1.25rem] max-w-full items-center gap-2.5 text-[11px] font-semibold tracking-[0.14em] text-[#36B9E9] uppercase sm:text-[13px] sm:tracking-[0.22em]"
            aria-label={HERO_GREETING}
          >
            <span className="h-[2px] w-6 shrink-0 rounded-full bg-[#36B9E9] sm:w-7" aria-hidden="true" />
            <span className="relative min-w-0" aria-hidden="true">
              <span className="invisible block select-none sm:whitespace-nowrap">{HERO_GREETING}</span>
              <span className="absolute inset-x-0 top-0 block sm:whitespace-nowrap">
                <span>{HERO_GREETING.slice(0, greetingLen)}</span>
                {!prefersReducedMotion && typingStage === 0 && (
                  <span className="hero-caret ml-1 inline-block h-[1.05em] w-[2px] -mt-[0.12em] rounded-full bg-[#36B9E9] align-middle" />
                )}
              </span>
            </span>
          </p>

          {/* 2. Main heading with sequential typing typography + subtle light-sweep highlight */}
          <h1
            className="mt-5 w-full font-heading text-[clamp(1.45rem,6.5vw,2.6rem)] font-bold leading-[1.12] tracking-[-0.03em] text-white sm:text-[2.6rem] sm:leading-[1.09] md:text-[3rem] lg:text-[2.95rem] xl:text-[3.65rem]"
            aria-label="ASPIRING DATA ANALYST & BUSINESS ANALYST"
          >
            {/* Line 1: ASPIRING */}
            <span className="relative block pb-[0.06em]" aria-hidden="true">
              <span className="invisible block select-none">{HERO_LINE_1}</span>
              <span className="absolute inset-x-0 top-0 block">
                <span>{HERO_LINE_1.slice(0, line1Len)}</span>
                {!prefersReducedMotion && typingStage === 1 && (
                  <span className="hero-caret ml-1 inline-block h-[0.82em] w-[3px] -mt-[0.1em] rounded-full bg-white align-middle" />
                )}
              </span>
            </span>

            {/* Line 2: DATA ANALYST */}
            <span className="relative block pb-[0.06em]" aria-hidden="true">
              <span className="invisible block select-none">{HERO_LINE_2}</span>
              <span className="absolute inset-x-0 top-0 block">
                <span className="hero-text-highlight-blue">
                  {HERO_LINE_2.slice(0, line2Len)}
                </span>
                {!prefersReducedMotion && typingStage === 2 && (
                  <span className="hero-caret ml-1 inline-block h-[0.82em] w-[3px] -mt-[0.1em] rounded-full bg-[#36B9E9] align-middle shadow-[0_0_10px_rgba(54,185,233,0.65)]" />
                )}
              </span>
            </span>

            {/* Line 3: & BUSINESS ANALYST */}
            <span className="relative block pb-[0.08em]" aria-hidden="true">
              <span className="invisible block select-none sm:whitespace-nowrap">&amp; {HERO_LINE_3}</span>
              <span className="absolute inset-x-0 top-0 block sm:whitespace-nowrap">
                {typingStage >= 3 && (
                  <>
                    <span className="text-[#36B9E9]">&amp;</span>{' '}
                    <span className="hero-text-highlight-purple">
                      {HERO_LINE_3.slice(0, line3Len)}
                    </span>
                    {!prefersReducedMotion && typingStage === 3 && (
                      <span className="hero-caret ml-1 inline-block h-[0.82em] w-[3px] -mt-[0.1em] rounded-full bg-[#A879D8] align-middle shadow-[0_0_10px_rgba(168,121,216,0.65)]" />
                    )}
                  </>
                )}
              </span>
            </span>
          </h1>

          {/* 3. Supporting designation (typed once, stays visible) */}
          <p
            className="relative mt-4 w-full font-heading text-[0.95rem] font-medium leading-snug text-[#A879D8] sm:text-lg md:text-xl"
            aria-label={HERO_SUBHEADING}
          >
            <span className="invisible block select-none" aria-hidden="true">
              {HERO_SUBHEADING}
            </span>
            <span className="absolute inset-x-0 top-0 block" aria-hidden="true">
              <span>{HERO_SUBHEADING.slice(0, subLen)}</span>
              {!prefersReducedMotion && typingStage === 4 && (
                <span className="hero-caret ml-1 inline-block h-[1.05em] w-[2px] -mt-[0.12em] rounded-full bg-[#A879D8] align-middle shadow-[0_0_8px_rgba(168,121,216,0.6)]" />
              )}
            </span>
          </p>

          {/* 4. Description (static — no typing animation) */}
          <motion.p
            {...fadeUp(0.28, 0.56)}
            className="mt-5 max-w-xl text-sm leading-relaxed text-[#B8B8B8] sm:text-base sm:leading-7"
          >
            {profileData.heroDescription}
          </motion.p>

          {/* 5. CTA Buttons */}
          <motion.div
            {...fadeUp(0.62, 0.54)}
            className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center"
          >
            <Button
              href="#projects"
              variant="primary"
              size="lg"
              className="w-full sm:w-auto"
            >
              <span>Explore My Projects</span>
              <ArrowDownRight size={17} />
            </Button>

            <Button
              href={profileData.resumeUrl}
              download={profileData.resumeFileName}
              variant="secondary"
              size="lg"
              className="w-full sm:w-auto"
            >
              <Download size={16} />
              <span>Download Resume</span>
            </Button>
          </motion.div>

          {/* 6. Social Icons */}
          <motion.div
            {...fadeUp(0.72, 0.5)}
            className="mt-8 flex flex-wrap items-center gap-4 border-t border-[#383838]/60 pt-6"
          >
            <span className="text-xs font-medium tracking-[0.14em] text-[#8A8A8A] uppercase">
              Connect
            </span>
            <SocialLinks socials={profileData.socials} includeEmail />
          </motion.div>
        </div>

        {/* RIGHT SIDE – Studio-styled Self Portrait */}
        <div className="order-1 flex items-center justify-center lg:order-2 lg:col-span-6 lg:justify-end xl:col-span-5">
          <motion.div
            initial={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.94 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, scale: 1 }}
            transition={{ duration: 0.72, delay: baseDelay + 0.1, ease: EASE }}
            className="relative w-full max-w-[310px] sm:max-w-[380px] md:max-w-[420px] lg:max-w-[460px] xl:max-w-[500px]"
          >
            {/* Subtle outer halo ring */}
            <div
              className="pointer-events-none absolute -inset-4 rounded-[2.5rem] border border-white/[0.045]"
              aria-hidden="true"
            />

            {/* Minimal floating geometric accent 1 (top-right subtle cyan prism dot) */}
            {!prefersReducedMotion && (
              <motion.span
                aria-hidden="true"
                animate={{ y: [0, -10, 0], rotate: [0, 8, 0] }}
                transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute -top-2 -right-2 z-20 hidden h-5 w-5 rounded-md border border-[#36B9E9]/50 bg-[#36B9E9]/15 backdrop-blur-sm sm:block"
              />
            )}

            {/* Minimal floating geometric accent 2 (bottom-left subtle purple orb) */}
            {!prefersReducedMotion && (
              <motion.span
                aria-hidden="true"
                animate={{ y: [0, 9, 0] }}
                transition={{ duration: 5.8, delay: 0.8, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute -bottom-3 -left-2 z-20 hidden h-3.5 w-3.5 rounded-full bg-[#A879D8]/80 shadow-[0_0_20px_rgba(168,121,216,0.45)] sm:block"
              />
            )}

            {/* Gently floating studio portrait container matching original AI aesthetic */}
            <motion.div
              animate={prefersReducedMotion ? undefined : { y: [0, -8, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
              className="relative aspect-square w-full overflow-hidden rounded-[2rem] border border-[#383838]/75 bg-[radial-gradient(circle_at_50%_38%,#2b2d34_0%,#1b1c20_52%,#141416_100%)] shadow-[0_28px_70px_-25px_rgba(0,0,0,0.85)]"
            >
              {/* Dual-tone soft studio rim glow behind subject */}
              <div
                className="pointer-events-none absolute top-[18%] left-[10%] h-[55%] w-[48%] rounded-full bg-[#36B9E9]/[0.14] blur-[56px]"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute top-[24%] right-[6%] h-[50%] w-[44%] rounded-full bg-[#A879D8]/[0.13] blur-[58px]"
                aria-hidden="true"
              />

              {/* Subtle 3D-inspired inner negative-space accents matching previous composition */}
              <motion.span
                aria-hidden="true"
                animate={prefersReducedMotion ? undefined : { y: [0, -7, 0], rotate: [12, 20, 12] }}
                transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute top-[20%] left-[10%] z-0 h-8 w-8 rounded-lg border border-[#36B9E9]/35 bg-gradient-to-br from-[#36B9E9]/25 via-[#36B9E9]/10 to-transparent shadow-[0_0_24px_rgba(54,185,233,0.18)] backdrop-blur-[2px] sm:h-10 sm:w-10"
              />
              <motion.span
                aria-hidden="true"
                animate={prefersReducedMotion ? undefined : { y: [0, 6, 0] }}
                transition={{ duration: 5.5, delay: 0.6, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute right-[9%] bottom-[24%] z-0 h-3 w-3 rounded-full bg-gradient-to-br from-[#d3b6f0] to-[#7c4fb3] opacity-85 shadow-[0_0_16px_rgba(168,121,216,0.45)] sm:h-3.5 sm:w-3.5"
              />
              <motion.span
                aria-hidden="true"
                animate={prefersReducedMotion ? undefined : { y: [0, -6, 0], rotate: [0, -10, 0] }}
                transition={{ duration: 7.4, delay: 0.4, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute right-[13%] bottom-[13%] z-0 h-8 w-8 rounded-full border-[3.5px] border-white/25 bg-transparent shadow-[inset_0_0_10px_rgba(255,255,255,0.14),0_8px_20px_rgba(0,0,0,0.45)] sm:h-10 sm:w-10"
              />

              {/* Self photo cutout cleanly framed with headroom & studio lighting blend */}
              <img
                src={heroProfileImg}
                alt="Portrait photo of Ronit Prasad"
                className="relative z-10 h-full w-full translate-y-[2%] object-contain object-bottom px-2 pt-3 contrast-[1.03] saturate-[0.95] brightness-[0.94] drop-shadow-[0_18px_36px_rgba(0,0,0,0.68)] sm:px-3 sm:pt-4"
                loading="eager"
                decoding="async"
              />

              {/* Soft vignette & bottom edge fade into dark charcoal ground */}
              <div
                className="pointer-events-none absolute inset-0 z-20 rounded-[2rem] bg-[radial-gradient(circle_at_center,transparent_58%,rgba(21,21,21,0.68)_100%)]"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-20 bg-gradient-to-t from-[#151515]/88 via-[#151515]/22 to-transparent"
                aria-hidden="true"
              />
            </motion.div>

            {/* Restrained floating caption pill */}
            <motion.div
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 10 }}
              animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: baseDelay + 0.45, ease: EASE }}
              className="absolute right-4 -bottom-4 z-30 inline-flex items-center gap-2 rounded-full border border-[#383838] bg-[#202020]/95 px-3.5 py-1.5 text-[11px] font-medium text-[#E4E4E4] shadow-lg backdrop-blur-md"
            >
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#36B9E9] opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#36B9E9]" />
              </span>
              <span>{profileData.availability}</span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
