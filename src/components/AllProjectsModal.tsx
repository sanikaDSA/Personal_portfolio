import { useEffect, useState } from 'react';
import { ArrowUpRight, PlayCircle, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PROJECTS, type ProjectFilter, type ProjectItem } from '../data/portfolioData';

interface AllProjectsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

const FILTERS: ProjectFilter[] = [
  'All',
  'Conversational AI',
  'Speech & Voice AI',
  'Mobile & Analytics',
  'Digital Twin & Robotics',
];

export default function AllProjectsModal({
  isOpen,
  onClose,
  onSelectProject,
}: AllProjectsModalProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('All');

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="all-projects-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#11102F]/65 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="bg-white border border-[#E5DFFF] rounded-3xl w-full max-w-5xl max-h-[90vh] flex flex-col overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="h-1.5 w-full bg-gradient-to-r from-[#542BC5] via-[#7A52E8] to-[#B49AFB]"
          aria-hidden="true"
        />

        {/* Header */}
        <div className="px-6 sm:px-8 py-5 border-b border-[#EFE8FF] flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3
              id="all-projects-modal-title"
              className="font-display text-2xl font-bold text-[#17142F]"
            >
              All Engineering Projects
            </h3>
            <p className="text-xs sm:text-sm text-[#463D6E] mt-0.5">
              Select any project to inspect its developmental lifecycle, pipeline, and live demos.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close all projects modal"
            className="w-10 h-10 rounded-xl bg-[#F3EDFF] text-[#302078] hover:bg-[#542BC5] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Category Filter Tabs */}
        <div className="px-6 sm:px-8 py-3.5 bg-[#FAF7FF] border-b border-[#EFE8FF] flex items-center gap-2 overflow-x-auto">
          {FILTERS.map((filter) => {
            const isSelected = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  isSelected
                    ? 'bg-[#542BC5] text-white shadow-sm'
                    : 'bg-white text-[#302078] border border-[#E5DFFF] hover:border-[#542BC5]'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* Animated Project Grid */}
        <div className="p-6 sm:p-8 overflow-y-auto flex-1 bg-[#F7F3FF]/55">
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.button
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.94, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94, y: -8 }}
                  transition={{ duration: 0.22 }}
                  whileHover={{ scale: 1.025, y: -4 }}
                  type="button"
                  onClick={() => {
                    onClose();
                    onSelectProject(project);
                  }}
                  className="bg-white border border-[#E5DFFF] hover:border-[#542BC5] rounded-2xl overflow-hidden text-left flex flex-col shadow-xs hover:shadow-[0_14px_28px_-10px_rgba(84,43,197,0.28)] transition-shadow cursor-pointer"
                >
                  <div className="relative aspect-[16/10] bg-[#EFE7FF] overflow-hidden">
                    <img
                      src={project.thumbnail}
                      alt={`${project.title} thumbnail`}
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
                      <span className="text-[11px] font-semibold text-[#542BC5]">
                        {project.category}
                      </span>
                      <h4 className="font-display text-base font-bold text-[#17142F] mt-1">
                        {project.title}
                      </h4>
                      <p className="text-xs text-[#463D6E] mt-1.5 line-clamp-2 leading-relaxed">
                        {project.summary}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-[#F3EDFF] flex items-center justify-between text-xs font-semibold text-[#542BC5]">
                      <span>{project.shortTech}</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </div>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
