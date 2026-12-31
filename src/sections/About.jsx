import { useEffect, useState } from 'react';
import { profileData } from '../data/profileData';
import { portfolioService } from '../services/portfolioService';
import SectionHeading from '../components/SectionHeading';
import ScrollReveal, { StaggerGroup, StaggerItem } from '../animations/ScrollReveal';

export default function About() {
  const { about } = profileData;
  const [paragraphs, setParagraphs] = useState(about.paragraphs);

  useEffect(() => {
    if (!portfolioService.isApiEnabled()) return undefined;
    let active = true;
    portfolioService
      .fetchProfile()
      .then((profile) => {
        if (!active || !profile?.about_description) return;
        const split = profile.about_description
          .split(/\n\s*\n/)
          .map((p) => p.trim())
          .filter(Boolean);
        if (split.length > 0) setParagraphs(split);
      })
      .catch(() => {
        // Keep local summary if backend is offline.
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section
      id="about"
      className="border-t border-[#383838]/45 py-18 sm:py-22 lg:py-26"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Top Row: Heading + Concise Summary */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="About Me"
              title="Structured thinking. Practical insights."
            />
            <ScrollReveal
              variant="fadeIn"
              delay={0.14}
              className="mt-6 hidden border-t border-[#383838]/60 pt-5 lg:block"
            >
              <p className="text-[11px] font-semibold tracking-[0.18em] text-[#8A8A8A] uppercase">
                Location
              </p>
              <p className="mt-1 text-sm font-medium text-[#E4E4E4]">{profileData.location}</p>
            </ScrollReveal>
          </div>

          <div className="flex max-w-2xl flex-col gap-4 lg:col-span-8 lg:max-w-[66ch]">
            {paragraphs.map((paragraph, index) => (
              <ScrollReveal
                key={paragraph.slice(0, 24)}
                variant="fadeIn"
                delay={0.08 + index * 0.08}
                duration={0.52}
              >
                <p
                  className={
                    index === 0
                      ? 'font-heading text-lg font-medium leading-relaxed text-white sm:text-xl sm:leading-8'
                      : 'text-sm leading-7 text-[#B8B8B8] sm:text-base sm:leading-7'
                  }
                >
                  {paragraph}
                </p>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* Bottom Row: Three Minimal Structured Content Blocks */}
        <div className="mt-12 border-t border-[#383838]/70 pt-9 sm:mt-14 sm:pt-10">
          <StaggerGroup
            staggerDelay={0.1}
            className="grid grid-cols-1 gap-7 divide-y divide-[#383838]/55 md:grid-cols-3 md:gap-9 md:divide-y-0"
          >
            {about.blocks.map((block) => {
              const isBlue = block.accent === 'blue';
              return (
                <StaggerItem
                  key={block.title}
                  y={16}
                  className="group pt-7 transition-colors first:pt-0 md:border-l md:border-[#383838]/55 md:pt-0 md:pl-8 md:first:border-l-0 md:first:pl-0"
                >
                  <h3
                    className={`text-[11px] font-semibold tracking-[0.18em] uppercase transition-colors duration-200 ${
                      isBlue
                        ? 'text-[#36B9E9] group-hover:text-[#7BE2FF]'
                        : 'text-[#A879D8] group-hover:text-[#D1B0F2]'
                    }`}
                  >
                    {block.title}
                  </h3>

                  <ul className="mt-4 space-y-2.5">
                    {block.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[#D4D4D4] transition-colors duration-200 hover:text-white"
                      >
                        <span
                          className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full transition-transform duration-200 group-hover:scale-110 ${
                            isBlue ? 'bg-[#36B9E9]/85' : 'bg-[#A879D8]/85'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}
