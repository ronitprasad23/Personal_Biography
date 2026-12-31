import { useEffect, useState } from 'react';
import { Trophy } from 'lucide-react';
import { motion } from 'motion/react';
import { portfolioService } from '../services/portfolioService';
import ScrollReveal, { StaggerGroup, StaggerItem } from '../animations/ScrollReveal';
import { MOTION_EASE } from '../animations/motionVariants';

export default function Achievements() {
  const [achievements, setAchievements] = useState(() => portfolioService.getAchievements());

  useEffect(() => {
    if (!portfolioService.isApiEnabled()) return undefined;
    let active = true;
    portfolioService
      .fetchAchievements()
      .then((rows) => {
        if (active) setAchievements(rows);
      })
      .catch(() => {
        // Keep local achievements if backend is offline.
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div>
      <ScrollReveal
        variant="fadeIn"
        className="flex items-center justify-between border-b border-[#383838]/70 pb-3.5"
      >
        <h3 className="font-heading text-xl font-semibold text-white">Achievements</h3>
        <span className="text-xs font-medium text-[#8A8A8A]">
          {achievements.length} Highlights
        </span>
      </ScrollReveal>

      {achievements.length === 0 ? (
        <p className="mt-7 rounded-2xl border border-[#383838]/75 bg-[#202020]/70 px-6 py-8 text-center text-sm text-[#8A8A8A]">
          No achievements added yet. Add entries anytime via Django Admin.
        </p>
      ) : (
        <StaggerGroup
          staggerDelay={0.09}
          className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {achievements.map((item) => {
            const isBlue = item.accent === 'blue';
            return (
              <StaggerItem key={item.id} className="h-full">
                <motion.article
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.22, ease: MOTION_EASE }}
                  className={`group flex h-full flex-col rounded-2xl border border-[#383838] bg-[#202020] p-5 transition-colors duration-250 sm:p-6 ${
                    isBlue ? 'hover:border-[#36B9E9]/50' : 'hover:border-[#A879D8]/50'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl border bg-[#151515] transition-transform duration-200 ease-out group-hover:scale-105 ${
                        isBlue
                          ? 'border-[#36B9E9]/35 text-[#36B9E9]'
                          : 'border-[#A879D8]/35 text-[#A879D8]'
                      }`}
                      aria-hidden="true"
                    >
                      <Trophy size={18} strokeWidth={1.8} />
                    </div>

                    <span
                      className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold ${
                        isBlue
                          ? 'border-[#36B9E9]/35 bg-[#36B9E9]/10 text-[#36B9E9]'
                          : 'border-[#A879D8]/35 bg-[#A879D8]/10 text-[#A879D8]'
                      }`}
                    >
                      {item.result}
                    </span>
                  </div>

                  <h4 className="mt-5 font-heading text-lg font-semibold leading-snug text-white">
                    {item.title}
                  </h4>
                  <p className="mt-1 text-xs font-medium text-[#8A8A8A]">
                    {item.organization} · {item.year}
                  </p>

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-[#B8B8B8]">
                    {item.description}
                  </p>
                </motion.article>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      )}
    </div>
  );
}
