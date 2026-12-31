import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { GraduationCap, ChevronDown, Trophy, BookOpen } from 'lucide-react';
import { portfolioService } from '../services/portfolioService';
import SectionHeading from '../components/SectionHeading';
import ScrollReveal, { TimelineTrack } from '../animations/ScrollReveal';
import { MOTION_EASE, VIEWPORT_CONFIG } from '../animations/motionVariants';

export default function Education() {
  const [educationList, setEducationList] = useState(() => portfolioService.getEducation());
  const [openId, setOpenId] = useState(() => portfolioService.getEducation()[0]?.id ?? null);
  const timelineRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!portfolioService.isApiEnabled()) return undefined;
    let active = true;
    portfolioService
      .fetchEducation()
      .then((rows) => {
        if (active && rows.length > 0) {
          setEducationList(rows);
          setOpenId((prev) => prev || rows[0].id);
        }
      })
      .catch(() => {
        // Keep local education records if backend is offline.
      });
    return () => {
      active = false;
    };
  }, []);

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="education"
      className="border-t border-[#383838]/45 bg-[#181818]/45 py-18 sm:py-22 lg:py-26"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="Education"
          title="Academic Timeline"
          subtitle="Structured academic progression with semester-wise SGPA, overall CGPA, and key academic achievements."
        />

        <div ref={timelineRef} className="relative mt-12 pl-7 sm:pl-11">
          {/* Scroll-linked Vertical Timeline Drawing Animation */}
          <TimelineTrack targetRef={timelineRef} className="left-[9px] sm:left-[15px]" />

          <div className="flex flex-col gap-8 sm:gap-10">
            {educationList.map((edu, index) => {
              const isExpanded = openId === edu.id;
              const isPursuing = edu.status === 'Pursuing';
              const hasAchievements = Boolean(edu.achievements?.length);
              const hasQualifications = Boolean(edu.additionalQualifications?.length);
              const hasExtras = hasAchievements || hasQualifications;

              return (
                <div key={edu.id} className="relative">
                  {/* Animated Timeline Node Indicator */}
                  <motion.span
                    initial={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.65 }}
                    whileInView={prefersReducedMotion ? undefined : { opacity: 1, scale: 1 }}
                    viewport={VIEWPORT_CONFIG}
                    transition={{ duration: 0.44, delay: index * 0.1, ease: MOTION_EASE }}
                    className={`absolute top-7 -left-7 z-10 flex h-5 w-5 items-center justify-center rounded-full border-2 bg-[#151515] sm:-left-11 sm:h-8 sm:w-8 ${
                      isPursuing
                        ? 'border-[#36B9E9] text-[#36B9E9] shadow-[0_0_16px_-2px_rgba(54,185,233,0.45)]'
                        : 'border-[#A879D8] text-[#A879D8] shadow-[0_0_16px_-2px_rgba(168,121,216,0.4)]'
                    }`}
                    aria-hidden="true"
                  >
                    <GraduationCap size={14} className="hidden sm:block" />
                    <span
                      className={`h-2 w-2 rounded-full sm:hidden ${
                        isPursuing ? 'bg-[#36B9E9]' : 'bg-[#A879D8]'
                      }`}
                    />
                  </motion.span>

                  <ScrollReveal delay={index * 0.1} duration={0.58}>
                    <article
                      className={`overflow-hidden rounded-2xl border border-[#383838] bg-[#202020] transition-colors duration-250 ${
                        isPursuing ? 'hover:border-[#36B9E9]/50' : 'hover:border-[#A879D8]/50'
                      }`}
                    >
                      <div className="p-5 sm:p-7 lg:p-8">
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                          <div>
                            <div className="flex flex-wrap items-center gap-2.5">
                              <span
                                className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
                                  isPursuing
                                    ? 'border-[#36B9E9]/40 bg-[#36B9E9]/10 text-[#36B9E9]'
                                    : 'border-[#A879D8]/40 bg-[#A879D8]/10 text-[#A879D8]'
                                }`}
                              >
                                {edu.status}
                              </span>
                              <span className="text-xs font-medium text-[#8A8A8A]">{edu.period}</span>
                            </div>

                            <h3 className="mt-3 font-heading text-xl font-semibold text-white sm:text-2xl">
                              {edu.degree}
                            </h3>
                            <p className="mt-1 text-sm font-medium text-[#B8B8B8]">
                              {edu.institution}
                            </p>
                          </div>

                          <div className="shrink-0 rounded-xl border border-[#383838] bg-[#151515] px-4 py-2.5">
                            <span className="block text-[10px] font-semibold tracking-[0.14em] text-[#8A8A8A] uppercase">
                              Overall CGPA
                            </span>
                            <span
                              className={`mt-0.5 block font-heading font-semibold ${
                                /^\d/.test(edu.overallCgpa)
                                  ? 'text-lg leading-tight text-white'
                                  : 'text-xs font-medium text-[#B8B8B8]'
                              }`}
                            >
                              {edu.overallCgpa}
                            </span>
                          </div>
                        </div>

                        <p className="mt-4 max-w-[68ch] text-sm leading-relaxed text-[#B8B8B8]">
                          {edu.description}
                        </p>

                        {/* Expandable Academic Records Toggle */}
                        <button
                          type="button"
                          onClick={() => toggleItem(edu.id)}
                          aria-expanded={isExpanded}
                          className="mt-5 inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-[#36B9E9] transition-colors duration-200 hover:text-[#7BE2FF]"
                        >
                          <span>
                            {isExpanded
                              ? hasExtras
                                ? 'Hide semester records & highlights'
                                : 'Hide semester records'
                              : hasExtras
                                ? 'View semester records & highlights'
                                : 'View semester records'}
                          </span>
                          <ChevronDown
                            size={15}
                            className={`transition-transform duration-200 ${
                              isExpanded ? 'rotate-180' : ''
                            }`}
                          />
                        </button>

                        <AnimatePresence initial={false}>
                          {isExpanded && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.3, ease: MOTION_EASE }}
                              className="overflow-hidden"
                            >
                              <div className="mt-6 grid grid-cols-1 gap-6 border-t border-[#383838]/75 pt-6 lg:grid-cols-12">
                                {/* Semester-wise SGPA cards with subtle stagger */}
                                <div className={hasExtras ? 'lg:col-span-6' : 'lg:col-span-12'}>
                                  <h4 className="text-[11px] font-semibold tracking-[0.16em] text-[#8A8A8A] uppercase">
                                    Semester-wise SGPA
                                  </h4>
                                  <div
                                    className={`mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3 ${
                                      hasExtras ? '' : 'lg:grid-cols-6'
                                    }`}
                                  >
                                    {edu.semesters.map((sem, semIdx) => (
                                      <motion.div
                                        key={sem.name}
                                        initial={
                                          prefersReducedMotion ? undefined : { opacity: 0, y: 10 }
                                        }
                                        animate={
                                          prefersReducedMotion ? undefined : { opacity: 1, y: 0 }
                                        }
                                        transition={{
                                          duration: 0.35,
                                          delay: semIdx * 0.05,
                                          ease: MOTION_EASE,
                                        }}
                                        className="rounded-xl border border-[#383838]/80 bg-[#151515]/85 px-3.5 py-2.5 transition-colors duration-200 hover:border-[#36B9E9]/35"
                                      >
                                        <span className="block text-[11px] text-[#8A8A8A]">
                                          {sem.name}
                                        </span>
                                        <span
                                          className={`mt-0.5 block font-heading ${
                                            /^\d/.test(sem.sgpa)
                                              ? 'text-sm font-semibold text-white'
                                              : 'text-xs font-medium text-[#8A8A8A]'
                                          }`}
                                        >
                                          {sem.sgpa}
                                        </span>
                                      </motion.div>
                                    ))}
                                  </div>
                                </div>

                                {/* Achievements & Qualifications (only rendered when present) */}
                                {hasExtras && (
                                  <div className="flex flex-col gap-5 lg:col-span-6">
                                    {hasAchievements && (
                                      <div>
                                        <h4 className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.16em] text-[#8A8A8A] uppercase">
                                          <Trophy size={13} className="text-[#36B9E9]" />
                                          Academic Achievements
                                        </h4>
                                        <ul className="mt-2.5 space-y-2 text-sm text-[#B8B8B8]">
                                          {edu.achievements.map((item, itemIdx) => (
                                            <motion.li
                                              key={item}
                                              initial={
                                                prefersReducedMotion
                                                  ? undefined
                                                  : { opacity: 0, x: -6 }
                                              }
                                              animate={
                                                prefersReducedMotion
                                                  ? undefined
                                                  : { opacity: 1, x: 0 }
                                              }
                                              transition={{
                                                duration: 0.32,
                                                delay: 0.08 + itemIdx * 0.06,
                                                ease: MOTION_EASE,
                                              }}
                                              className="flex items-start gap-2"
                                            >
                                              <span
                                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#36B9E9]"
                                                aria-hidden="true"
                                              />
                                              <span>{item}</span>
                                            </motion.li>
                                          ))}
                                        </ul>
                                      </div>
                                    )}

                                    {hasQualifications && (
                                      <div>
                                        <h4 className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.16em] text-[#8A8A8A] uppercase">
                                          <BookOpen size={13} className="text-[#A879D8]" />
                                          Additional Qualifications
                                        </h4>
                                        <ul className="mt-2.5 space-y-2 text-sm text-[#B8B8B8]">
                                          {edu.additionalQualifications.map((item, itemIdx) => (
                                            <motion.li
                                              key={item}
                                              initial={
                                                prefersReducedMotion
                                                  ? undefined
                                                  : { opacity: 0, x: -6 }
                                              }
                                              animate={
                                                prefersReducedMotion
                                                  ? undefined
                                                  : { opacity: 1, x: 0 }
                                              }
                                              transition={{
                                                duration: 0.32,
                                                delay: 0.14 + itemIdx * 0.06,
                                                ease: MOTION_EASE,
                                              }}
                                              className="flex items-start gap-2"
                                            >
                                              <span
                                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A879D8]"
                                                aria-hidden="true"
                                              />
                                              <span>{item}</span>
                                            </motion.li>
                                          ))}
                                        </ul>
                                      </div>
                                    )}
                                  </div>
                                )}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </article>
                  </ScrollReveal>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
