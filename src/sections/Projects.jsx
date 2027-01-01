import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Info,
  Github,
  ExternalLink,
  Database,
  Sparkles,
  LineChart,
  Lightbulb,
  Target,
  Users,
  ClipboardList,
  Workflow,
  CheckCircle2,
  FileSearch,
  BarChart3,
} from 'lucide-react';
import { portfolioService } from '../services/portfolioService';
import { PROJECT_CATEGORIES } from '../data/projectsData';
import SectionHeading from '../components/SectionHeading';
import ProjectCard from '../components/ProjectCard';
import ProjectArtwork from '../components/ProjectArtwork';
import ScrollReveal from '../animations/ScrollReveal';
import Button from '../components/Button';

const DA_DETAIL_FIELDS = [
  { key: 'datasetOverview', label: 'Dataset Overview', icon: Database },
  { key: 'dataCleaning', label: 'Data Cleaning', icon: Sparkles },
  { key: 'analysisMethodology', label: 'Analysis Methodology', icon: FileSearch },
  { key: 'keyFindings', label: 'Key Findings', icon: Target },
  { key: 'visualisations', label: 'Visualisations', icon: BarChart3 },
  { key: 'businessInsights', label: 'Business Insights', icon: Lightbulb },
];

const BA_DETAIL_FIELDS = [
  { key: 'businessProblem', label: 'Business Problem', icon: FileSearch },
  { key: 'projectObjective', label: 'Project Objective', icon: Target },
  { key: 'stakeholders', label: 'Stakeholders', icon: Users },
  { key: 'businessRequirements', label: 'Business Requirements', icon: ClipboardList },
  { key: 'functionalRequirements', label: 'Functional Requirements', icon: CheckCircle2 },
  { key: 'processFlow', label: 'Process Flow', icon: Workflow },
  { key: 'proposedSolution', label: 'Proposed Solution', icon: Lightbulb },
  { key: 'expectedBusinessOutcome', label: 'Expected Business Outcome', icon: LineChart },
];

export default function Projects() {
  const [allProjects, setAllProjects] = useState(() => portfolioService.getProjects());
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);
  const [notice, setNotice] = useState(null);

  useEffect(() => {
    if (!portfolioService.isApiEnabled()) return undefined;
    let active = true;
    portfolioService
      .fetchProjects()
      .then((rows) => {
        if (active && rows.length > 0) setAllProjects(rows);
      })
      .catch(() => {
        // Keep local projects silently if backend server is offline during dev.
      });
    return () => {
      active = false;
    };
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return allProjects;
    return allProjects.filter((item) => item.type === activeFilter);
  }, [allProjects, activeFilter]);

  useEffect(() => {
    if (!notice) return undefined;
    const timer = window.setTimeout(() => setNotice(null), 4600);
    return () => window.clearTimeout(timer);
  }, [notice]);

  useEffect(() => {
    if (!selectedProject) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject]);

  const handlePlaceholderLink = (e, label, project) => {
    if (project.isPlaceholderLinks) {
      e.preventDefault();
      setNotice(
        `${label} link for "${project.title}" is an editable placeholder. Update src/data/projectsData.js with your repository or dashboard link.`
      );
    }
  };

  const detailFields =
    selectedProject?.type === 'business-analysis' ? BA_DETAIL_FIELDS : DA_DETAIL_FIELDS;

  return (
    <section
      id="projects"
      className="border-t border-[#383838]/45 bg-[#181818]/45 py-18 sm:py-22 lg:py-26"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Work & Projects"
            title="Analytics & Business Case Studies"
            subtitle="Structured across Data Analytics projects and Business Analysis practice case studies. Practice exercises and planned projects are labelled clearly."
          />

          {/* Minimal Responsive Filter Tabs */}
          <ScrollReveal delay={0.1} className="w-full lg:w-auto">
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="inline-flex w-full flex-wrap items-center gap-1.5 rounded-2xl border border-[#383838] bg-[#202020] p-1.5 sm:w-auto"
            >
              {PROJECT_CATEGORIES.map((tab) => {
                const isActive = activeFilter === tab.id;
                const count =
                  tab.id === 'all'
                    ? allProjects.length
                    : allProjects.filter((p) => p.type === tab.id).length;

                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(tab.id)}
                    className={`relative flex-1 cursor-pointer whitespace-nowrap rounded-xl px-3.5 py-2 text-xs font-medium transition-colors duration-200 sm:flex-initial sm:text-[13px] ${
                      isActive ? 'text-[#0E1318]' : 'text-[#B8B8B8] hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeProjectFilter"
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute inset-0 rounded-xl bg-[#36B9E9]"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center gap-1.5">
                      {tab.label}
                      <span
                        className={`text-[11px] ${
                          isActive ? 'text-[#0E1318]/75' : 'text-[#8A8A8A]'
                        }`}
                      >
                        {count}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </ScrollReveal>
        </div>

        {/* Filtered Projects Grid */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-6 sm:mt-12 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: -8 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="h-full"
              >
                <ProjectCard project={project} onViewDetails={setSelectedProject} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project / Case Study Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/78 p-4 backdrop-blur-sm sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[90svh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[#383838] bg-[#202020] shadow-2xl"
            >
              {/* Modal Header */}
              <div className="flex items-start justify-between gap-4 border-b border-[#383838] px-6 py-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`text-[11px] font-semibold tracking-[0.16em] uppercase ${
                        selectedProject.type === 'business-analysis'
                          ? 'text-[#A879D8]'
                          : 'text-[#36B9E9]'
                      }`}
                    >
                      {selectedProject.category}
                    </span>
                    <span className="text-[#4A4A4A]">·</span>
                    <span className="text-[11px] font-medium text-[#B8B8B8]">
                      {selectedProject.status}
                    </span>
                  </div>
                  <h4
                    id="project-modal-title"
                    className="mt-1 font-heading text-lg font-semibold text-white sm:text-2xl"
                  >
                    {selectedProject.title}
                  </h4>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[#383838] bg-[#151515] text-[#B8B8B8] transition-colors hover:border-[#36B9E9]/60 hover:text-white"
                >
                  <X size={17} />
                </button>
              </div>

              {/* Scrollable Modal Body */}
              <div className="overflow-y-auto p-6">
                <div className="overflow-hidden rounded-xl border border-[#383838] bg-[#151515] aspect-[16/7]">
                  {selectedProject.image ? (
                    <img
                      src={selectedProject.image}
                      alt={selectedProject.imageAlt || selectedProject.title}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <ProjectArtwork variant={selectedProject.artworkVariant} />
                  )}
                </div>

                <p className="mt-5 text-sm leading-relaxed text-[#D4D4D4]">
                  {selectedProject.description}
                </p>

                <ul className="mt-4 flex flex-wrap gap-2" aria-label="Tools and tags">
                  {selectedProject.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-md border border-[#383838] bg-[#151515] px-2.5 py-1 text-[11px] font-medium text-[#D1D1D1]"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>

                {/* Structured DA or BA Breakdown */}
                <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  {detailFields.map(({ key, label, icon: Icon }) => {
                    const value = selectedProject.details?.[key];
                    if (!value) return null;
                    const isBA = selectedProject.type === 'business-analysis';
                    return (
                      <div
                        key={key}
                        className="rounded-xl border border-[#383838]/80 bg-[#151515]/85 p-4"
                      >
                        <h5 className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.06em] text-white">
                          <Icon
                            size={14}
                            className={isBA ? 'text-[#A879D8]' : 'text-[#36B9E9]'}
                            strokeWidth={1.8}
                          />
                          {label}
                        </h5>
                        <p className="mt-2 text-xs leading-relaxed text-[#B8B8B8]">{value}</p>
                      </div>
                    );
                  })}
                </div>

                {/* Modal Footer Actions */}
                <div className="mt-6 flex flex-col-reverse gap-2.5 border-t border-[#383838]/75 pt-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row sm:flex-wrap">
                    {selectedProject.githubUrl && (
                      <Button
                        href={selectedProject.githubUrl}
                        variant="secondary"
                        size="sm"
                        onClick={(e) => handlePlaceholderLink(e, 'GitHub', selectedProject)}
                        className="min-h-[42px] w-full sm:min-h-0 sm:w-auto"
                      >
                        <Github size={14} />
                        <span>Repository</span>
                      </Button>
                    )}
                    {selectedProject.liveDemoUrl && (
                      <Button
                        href={selectedProject.liveDemoUrl}
                        variant="secondary"
                        size="sm"
                        onClick={(e) => handlePlaceholderLink(e, 'Dashboard / Demo', selectedProject)}
                        className="min-h-[42px] w-full sm:min-h-0 sm:w-auto"
                      >
                        <ExternalLink size={14} />
                        <span>Dashboard / Demo</span>
                      </Button>
                    )}
                  </div>

                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => setSelectedProject(null)}
                    className="min-h-[42px] w-full sm:min-h-0 sm:w-auto"
                  >
                    Close
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Helper toast for editable placeholder links */}
      <AnimatePresence>
        {notice && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="fixed right-5 bottom-5 left-5 z-[110] mx-auto flex max-w-md items-start gap-3 rounded-2xl border border-[#36B9E9]/50 bg-[#202020]/96 p-4 text-xs leading-relaxed text-[#E4E4E4] shadow-2xl backdrop-blur-md sm:left-auto sm:mx-0"
          >
            <Info size={16} className="mt-0.5 shrink-0 text-[#36B9E9]" />
            <p className="flex-1">{notice}</p>
            <button
              type="button"
              onClick={() => setNotice(null)}
              aria-label="Dismiss notification"
              className="cursor-pointer rounded-md p-0.5 text-[#8A8A8A] transition-colors hover:text-white"
            >
              <X size={15} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
