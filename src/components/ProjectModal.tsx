import { useEffect } from 'react';
import { Github, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import { CATEGORY_THEMES } from '../data/projectThemes';
import ProjectLifecycleTracker from './ProjectLifecycleTracker';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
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
  }, [project, onClose]);

  if (!project) return null;

  const theme = CATEGORY_THEMES[project.category];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#11102F]/65 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="bg-white border border-[#E5DFFF] rounded-3xl w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Purple Edge */}
        <div className={`h-1.5 w-full ${theme.barClass}`} aria-hidden="true" />

        {/* Modal Header */}
        <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-xs border-b border-[#EFE8FF] px-6 sm:px-8 py-5 flex items-start justify-between gap-6">
          <div>
            <p className="text-xs font-medium text-[#463D6E]">
              <span className={`font-mono font-semibold ${theme.textClass}`}>
                Project {project.index}
              </span>
              <span aria-hidden="true" className="mx-2 text-[#B49AFB]">
                ·
              </span>
              <span>{project.context}</span>
              <span aria-hidden="true" className="mx-2 text-[#B49AFB]">
                ·
              </span>
              <span className={`font-semibold ${theme.textClass}`}>{project.category}</span>
            </p>
            <h3
              id="project-modal-title"
              className="font-display text-2xl font-bold text-[#17142F] tracking-tight mt-1"
            >
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="w-10 h-10 inline-flex items-center justify-center rounded-xl bg-[#F3EDFF] text-[#302078] hover:text-white hover:bg-[#542BC5] transition-colors shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#542BC5]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="px-6 sm:px-8 py-7 space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-[190px_1fr] gap-5 items-center">
            <div className="rounded-2xl overflow-hidden bg-[#EFE7FF] border border-[#E5DFFF] aspect-[16/10]">
              <img
                src={project.thumbnail}
                alt={`${project.title} visual preview`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="space-y-2.5">
              <p className="text-base text-[#17142F] leading-relaxed">{project.summary}</p>
              <p className="text-sm text-[#463D6E] leading-relaxed">{project.architectureNote}</p>
            </div>
          </div>

          {/* Developmental Lifecycle Progress Tracker */}
          <ProjectLifecycleTracker
            key={project.id}
            stages={project.lifecycle}
            projectTitle={project.title}
            theme={theme}
          />

          {/* Simulation / Product Demo Video */}
          {project.videoSrc && (
            <div className="pt-6 border-t border-[#EFE8FF] space-y-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h4 className="font-display text-base font-semibold text-[#17142F]">
                  Recorded Simulation Demo
                </h4>
                <span className={`font-mono text-xs font-medium ${theme.textClass}`}>
                  MP4 Walkthrough
                </span>
              </div>
              <div className="rounded-2xl overflow-hidden bg-[#11102F] border border-[#E5DFFF]">
                <video
                  src={project.videoSrc}
                  controls
                  playsInline
                  preload="metadata"
                  className="w-full aspect-video block bg-[#11102F]"
                >
                  Your browser does not support embedded video playback.
                </video>
              </div>
              {project.videoCaption && (
                <p className="text-xs text-[#463D6E] leading-relaxed">{project.videoCaption}</p>
              )}
            </div>
          )}

          {/* Pipeline Stages */}
          <div className="pt-6 border-t border-[#EFE8FF]">
            <h4 className="font-display text-base font-semibold text-[#17142F] mb-4">
              System Architecture &amp; Pipeline
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5">
              {project.pipeline.map((stage) => (
                <div key={stage.step} className="space-y-1">
                  <div className="flex items-baseline gap-2.5">
                    <span className={`font-mono text-xs tabular-nums font-semibold ${theme.textClass}`}>
                      {stage.step}
                    </span>
                    <h5 className="text-sm font-semibold text-[#17142F]">{stage.title}</h5>
                  </div>
                  <p className="text-sm text-[#463D6E] leading-relaxed pl-6">{stage.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Key Contributions */}
          <div className="pt-6 border-t border-[#EFE8FF]">
            <h4 className="font-display text-base font-semibold text-[#17142F] mb-3.5">
              Key Engineering Contributions
            </h4>
            <ul className="space-y-2.5">
              {project.deliverables.map((item) => (
                <li key={item} className="text-sm text-[#463D6E] leading-relaxed flex gap-3">
                  <span aria-hidden="true" className={`font-semibold select-none ${theme.textClass}`}>
                    —
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Sample Artifact */}
          <div className="pt-6 border-t border-[#EFE8FF]">
            <div className="flex items-center justify-between gap-3 mb-2.5">
              <h4 className="font-display text-base font-semibold text-[#17142F]">
                {project.sampleArtifact.label}
              </h4>
              <span className={`font-mono text-xs font-medium ${theme.textClass}`}>
                {project.sampleArtifact.format}
              </span>
            </div>
            <pre className="bg-[#11102F] text-[#F3EDFF] rounded-2xl p-4 sm:p-5 font-mono text-xs leading-relaxed overflow-x-auto border border-[#302078]">
              <code>{project.sampleArtifact.content}</code>
            </pre>
          </div>

          {/* Stack & Actions */}
          <div className="pt-6 border-t border-[#EFE8FF] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="text-xs text-[#463D6E] leading-relaxed">
              <span className="font-semibold text-[#17142F] mr-2">Tools &amp; Stack:</span>
              {project.tools.map((tool, idx) => (
                <span key={tool}>
                  {tool}
                  {idx < project.tools.length - 1 && (
                    <span aria-hidden="true" className="mx-1.5 text-[#B49AFB]">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-2.5 shrink-0">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#542BC5] hover:bg-[#302078] rounded-full transition-colors whitespace-nowrap shrink-0"
                >
                  <Github className="w-3.5 h-3.5" aria-hidden="true" />
                  GitHub
                </a>
              )}
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-semibold text-[#302078] border border-[#E5DFFF] hover:border-[#542BC5] rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Close Details
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
