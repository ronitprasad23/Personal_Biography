import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import Button from './Button';
import ProjectArtwork from './ProjectArtwork';
import { MOTION_EASE } from '../animations/motionVariants';

export default function ProjectCard({ project, onViewDetails }) {
  const isBA = project.type === 'business-analysis';

  return (
    <motion.article
      whileHover={{ y: -3 }}
      transition={{ duration: 0.22, ease: MOTION_EASE }}
      className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-[#383838] bg-[#202020] transition-colors duration-250 ${
        isBA ? 'hover:border-[#A879D8]/55' : 'hover:border-[#36B9E9]/55'
      }`}
    >
      {/* 1. Project Image (Fixed 16:9 Container) */}
      <div className="relative aspect-video w-full overflow-hidden border-b border-[#383838]/60 bg-[#181818]">
        {project.image ? (
          <img
            src={project.image}
            alt={project.imageAlt || project.title}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        ) : (
          <ProjectArtwork variant={project.artworkVariant} />
        )}

        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#202020]/75 via-transparent to-transparent"
          aria-hidden="true"
        />

        {/* 2. Category Badge */}
        <span
          className={`absolute top-3 left-3 rounded-lg border px-2.5 py-1 text-[11px] font-medium backdrop-blur-sm ${
            isBA
              ? 'border-[#A879D8]/40 bg-[#151515]/85 text-[#D8BFEF]'
              : 'border-[#36B9E9]/40 bg-[#151515]/85 text-[#9EE2FA]'
          }`}
        >
          {project.category}
        </span>

        {project.status && (
          <span className="absolute right-3 bottom-3 rounded-md border border-white/10 bg-[#151515]/85 px-2 py-0.5 text-[10px] font-medium text-[#D4D4D4] backdrop-blur-sm">
            {project.status}
          </span>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        {/* 3. Project Title */}
        <h3
          className={`font-heading text-lg font-semibold leading-snug text-white transition-colors duration-200 sm:text-xl ${
            isBA ? 'group-hover:text-[#A879D8]' : 'group-hover:text-[#36B9E9]'
          }`}
        >
          {project.title}
        </h3>

        {/* 4. Short Description */}
        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#B8B8B8]">
          {project.description}
        </p>

        {/* 5. Technologies Used */}
        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies or tools used">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-md border border-[#383838] bg-[#151515]/85 px-2.5 py-1 text-[11px] font-medium text-[#D1D1D1]"
            >
              {tag}
            </li>
          ))}
        </ul>

        {/* 6. View Details Button */}
        <div className="mt-5 border-t border-[#383838]/75 pt-4">
          <Button
            variant={isBA ? 'secondary' : 'primary'}
            size="sm"
            onClick={() => onViewDetails(project)}
            className="group/btn w-full"
          >
            <span>View Details</span>
            <ArrowUpRight
              size={14}
              className="transition-transform duration-200 ease-out group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
              aria-hidden="true"
            />
          </Button>
        </div>
      </div>
    </motion.article>
  );
}
