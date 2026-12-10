import { useState } from 'react';
import { ArrowRight, PlayCircle, Rocket } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PROJECTS, type ProjectFilter, type ProjectItem } from '../data/portfolioData';

interface ProjectsProps {
  onSelectProject: (project: ProjectItem) => void;
  onViewAllProjects: () => void;
}

const PROJECT_FILTERS: ProjectFilter[] = [
  'All',
  'Conversational AI',
  'Speech & Voice AI',
  'Mobile & Analytics',
  'Digital Twin & Robotics',
];

export default function Projects({ onSelectProject, onViewAllProjects }: ProjectsProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('All');

  const visibleProjects =
    activeFilter === 'All'
      ? PROJECTS.filter((p) => p.featuredOnRow)
      : PROJECTS.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="py-16 sm:py-20 bg-[#F3EDFF]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8">
          <div>
            <div className="inline-flex items-center gap-2.5">
              <Rocket className="w-6 h-6 text-[#542BC5]" aria-hidden="true" />
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#17142F] tracking-tight">
                My Projects
              </h2>
            </div>
            <p className="mt-2 text-sm sm:text-base text-[#463D6E] max-w-2xl">
              End-to-end systems spanning Generative AI, multilingual speech pipelines, mobile intelligence, and digital twin simulations.
            </p>
          </div>

          <button
            type="button"
            onClick={onViewAllProjects}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/85 border border-[#E5DFFF] hover:border-[#542BC5] text-xs sm:text-sm font-semibold text-[#542BC5] hover:text-[#302078] shadow-xs transition-all whitespace-nowrap shrink-0 cursor-pointer self-start md:self-auto"
          >
            View All Projects ({PROJECTS.length})
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-6">
          {PROJECT_FILTERS.map((filter) => {
            const isSelected = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#542BC5] ${
                  isSelected
                    ? 'bg-[#542BC5] text-white shadow-[0_6px_16px_-4px_rgba(84,43,197,0.45)]'
                    : 'bg-white/85 text-[#302078] border border-[#E5DFFF] hover:border-[#542BC5]'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* Animated Project Cards Grid / 5-Column Row when showing featured */}
        <motion.div
          layout
          className={`grid gap-4 ${
            activeFilter === 'All'
              ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5'
              : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project) => (
              <motion.button
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.94, y: 14 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92, y: -10 }}
                transition={{ duration: 0.24, ease: 'easeOut' }}
                whileHover={{ scale: 1.03, y: -5 }}
                whileTap={{ scale: 0.99 }}
                type="button"
                onClick={() => onSelectProject(project)}
                className="bg-white/95 border border-[#EAE2FF] hover:border-[#B49AFB] rounded-[22px] overflow-hidden text-left flex flex-col shadow-[0_8px_24px_-10px_rgba(48,32,120,0.14)] hover:shadow-[0_18px_36px_-10px_rgba(84,43,197,0.3)] transition-shadow cursor-pointer focus-visible:outline-2 focus-visible:outline-[#542BC5]"
              >
                <div className="relative w-full aspect-[16/10] bg-[#EFE7FF] overflow-hidden">
                  <img
                    src={project.thumbnail}
                    alt={`${project.title} preview thumbnail`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  {project.videoSrc && (
                    <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#11102F]/85 text-white text-[11px] font-semibold">
                      <PlayCircle className="w-3.5 h-3.5 text-[#B49AFB]" aria-hidden="true" />
                      Demo Video
                    </span>
                  )}
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display text-[15px] font-bold text-[#17142F] leading-snug">
                      {project.title}
                    </h3>
                    <p className="text-xs font-medium text-[#542BC5] mt-1">
                      {project.shortTech}
                    </p>
                  </div>

                  <p className="text-xs text-[#463D6E] mt-2.5 line-clamp-2 leading-relaxed">
                    {project.summary}
                  </p>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
