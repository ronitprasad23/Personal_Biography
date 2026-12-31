import { useEffect, useState } from 'react';
import {
  FileSpreadsheet,
  Database,
  Code2,
  BarChart3,
  Server,
  Table2,
  Grid3x3,
  LineChart,
  Layers,
  Brain,
  Kanban,
  FileText,
  GitMerge,
  Workflow,
  Sparkles,
  Search,
  Sigma,
  PieChart,
  ClipboardList,
  FileSearch,
  BookOpen,
  ListChecks,
  Network,
  Users,
  Lightbulb,
  Repeat,
  Target,
} from 'lucide-react';
import { portfolioService } from '../services/portfolioService';
import SectionHeading from '../components/SectionHeading';
import ScrollReveal, { StaggerGroup, StaggerItem } from '../animations/ScrollReveal';

const ICON_MAP = {
  sheet: FileSpreadsheet,
  database: Database,
  code: Code2,
  chartBar: BarChart3,
  barChart: BarChart3,
  server: Server,
  table: Table2,
  grid: Grid3x3,
  lineChart: LineChart,
  layers: Layers,
  brain: Brain,
  kanban: Kanban,
  fileText: FileText,
  gitMerge: GitMerge,
  workflow: Workflow,
  sparkles: Sparkles,
  search: Search,
  sigma: Sigma,
  pieChart: PieChart,
  clipboardList: ClipboardList,
  fileSearch: FileSearch,
  bookOpen: BookOpen,
  listChecks: ListChecks,
  network: Network,
  users: Users,
  lightbulb: Lightbulb,
  repeat: Repeat,
  target: Target,
};

export default function Skills() {
  const [toolCategories, setToolCategories] = useState(() => portfolioService.getTools());
  const [skillGroups, setSkillGroups] = useState(() => portfolioService.getSkills());

  useEffect(() => {
    if (!portfolioService.isApiEnabled()) return undefined;
    let active = true;
    portfolioService
      .fetchSkills()
      .then(({ tools, coreSkills }) => {
        if (!active) return;
        if (tools?.length) setToolCategories(tools);
        if (coreSkills?.length) setSkillGroups(coreSkills);
      })
      .catch(() => {
        // Keep local skills if backend is offline.
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section
      id="skills"
      className="border-t border-[#383838]/45 py-18 sm:py-22 lg:py-26"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="Tools & Skills"
          title="Analytical Stack & Capabilities"
          subtitle="Structured across Data Analytics tools, Python analysis libraries, Business Analysis software, and core analytical methodologies—no inflated claims or proficiency scores."
        />

        {/* SUBSECTION 1: TOOLS & PLATFORMS */}
        <div className="mt-12">
          <ScrollReveal
            variant="fadeIn"
            className="flex flex-col gap-1 border-b border-[#383838]/70 pb-3.5 sm:flex-row sm:items-end sm:justify-between"
          >
            <h3 className="font-heading text-xl font-semibold text-white">
              Tools &amp; Platforms
            </h3>
            <span className="text-xs font-medium text-[#8A8A8A]">
              Tools studied &amp; used at academic / foundational level
            </span>
          </ScrollReveal>

          <StaggerGroup
            staggerDelay={0.09}
            className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-3"
          >
            {toolCategories.map((group) => {
              const isBlue = group.accent === 'blue';
              return (
                <StaggerItem key={group.id} className="h-full">
                  <div
                    className={`flex h-full flex-col rounded-2xl border border-[#383838] bg-[#202020] p-6 transition-colors duration-250 ${
                      isBlue ? 'hover:border-[#36B9E9]/50' : 'hover:border-[#A879D8]/50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-[11px] font-semibold tracking-[0.16em] uppercase ${
                          isBlue ? 'text-[#36B9E9]' : 'text-[#A879D8]'
                        }`}
                      >
                        {group.code}
                      </span>
                      <span
                        className={`h-2 w-2 rounded-full ${
                          isBlue ? 'bg-[#36B9E9]' : 'bg-[#A879D8]'
                        }`}
                        aria-hidden="true"
                      />
                    </div>

                    <h4 className="mt-2 font-heading text-lg font-semibold text-white">
                      {group.category}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#8A8A8A]">
                      {group.description}
                    </p>

                    <StaggerGroup
                      as="ul"
                      staggerDelay={0.05}
                      delayChildren={0.08}
                      className="mt-5 flex flex-col gap-2.5 border-t border-[#383838]/70 pt-4"
                    >
                      {group.items.map((tool) => {
                        const Icon = ICON_MAP[tool.icon] || Database;
                        return (
                          <StaggerItem
                            as="li"
                            y={10}
                            key={`${group.id}-${tool.name}`}
                            className={`group/item flex items-start gap-3 rounded-xl border border-[#383838]/75 bg-[#151515]/85 p-3 transition-colors duration-200 ${
                              isBlue ? 'hover:border-[#36B9E9]/45' : 'hover:border-[#A879D8]/45'
                            }`}
                          >
                            <span
                              className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#383838] bg-[#202020] transition-transform duration-200 ease-out group-hover/item:scale-110 ${
                                isBlue ? 'text-[#36B9E9]' : 'text-[#A879D8]'
                              }`}
                              aria-hidden="true"
                            >
                              <Icon size={15} strokeWidth={1.8} />
                            </span>
                            <div className="min-w-0">
                              <span className="block text-[13px] font-medium text-white">
                                {tool.name}
                              </span>
                              <span className="mt-0.5 block text-[11px] leading-relaxed text-[#8A8A8A]">
                                {tool.description}
                              </span>
                            </div>
                          </StaggerItem>
                        );
                      })}
                    </StaggerGroup>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>

        {/* SUBSECTION 2: CORE SKILLS */}
        <div className="mt-14 sm:mt-16">
          <ScrollReveal
            variant="fadeIn"
            className="flex flex-col gap-1 border-b border-[#383838]/70 pb-3.5 sm:flex-row sm:items-end sm:justify-between"
          >
            <h3 className="font-heading text-xl font-semibold text-white">Core Skills</h3>
            <span className="text-xs font-medium text-[#8A8A8A]">
              Separated by Data Analytics &amp; Business Analysis disciplines
            </span>
          </ScrollReveal>

          <StaggerGroup
            staggerDelay={0.1}
            className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-2"
          >
            {skillGroups.map((group) => {
              const isBlue = group.accent === 'blue';
              return (
                <StaggerItem key={group.id} className="h-full">
                  <div
                    className={`flex h-full flex-col rounded-2xl border border-[#383838] bg-[#202020] p-6 transition-colors duration-250 sm:p-7 ${
                      isBlue ? 'hover:border-[#36B9E9]/50' : 'hover:border-[#A879D8]/50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <h4 className="font-heading text-lg font-semibold text-white sm:text-xl">
                        {group.title}
                      </h4>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
                          isBlue
                            ? 'border-[#36B9E9]/35 bg-[#36B9E9]/10 text-[#36B9E9]'
                            : 'border-[#A879D8]/35 bg-[#A879D8]/10 text-[#A879D8]'
                        }`}
                      >
                        {group.skills.length} Skills
                      </span>
                    </div>

                    <p className="mt-2 text-xs leading-relaxed text-[#8A8A8A]">
                      {group.subtitle}
                    </p>

                    <StaggerGroup
                      as="ul"
                      staggerDelay={0.04}
                      delayChildren={0.06}
                      className="mt-5 flex flex-wrap gap-2.5 border-t border-[#383838]/70 pt-5"
                    >
                      {group.skills.map((skill) => {
                        const Icon = ICON_MAP[skill.icon] || Target;
                        return (
                          <StaggerItem
                            as="li"
                            y={8}
                            key={skill.name}
                            className={`group/tag inline-flex items-center gap-2 rounded-xl border border-[#383838] bg-[#151515] px-3 py-2 text-xs font-medium text-[#E4E4E4] transition-colors duration-200 hover:text-white sm:text-[13px] ${
                              isBlue ? 'hover:border-[#36B9E9]/50' : 'hover:border-[#A879D8]/50'
                            }`}
                          >
                            <Icon
                              size={14}
                              className={`transition-transform duration-200 ease-out group-hover/tag:scale-110 ${
                                isBlue ? 'text-[#36B9E9]' : 'text-[#A879D8]'
                              }`}
                              strokeWidth={1.8}
                            />
                            <span>{skill.name}</span>
                          </StaggerItem>
                        );
                      })}
                    </StaggerGroup>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}
