import { useState } from 'react';
import { CheckCircle2, Circle, Clock } from 'lucide-react';
import type { LifecycleStage } from '../data/portfolioData';
import type { CategoryTheme } from '../data/projectThemes';

interface ProjectLifecycleTrackerProps {
  stages: LifecycleStage[];
  projectTitle: string;
  theme: CategoryTheme;
}

const STATUS_LABELS: Record<LifecycleStage['status'], string> = {
  completed: 'Completed',
  in_progress: 'In Progress',
  upcoming: 'Planned',
};

export default function ProjectLifecycleTracker({
  stages,
  projectTitle,
  theme,
}: ProjectLifecycleTrackerProps) {
  const activeDefaultIndex = Math.max(
    0,
    stages.findIndex((s) => s.status === 'in_progress') !== -1
      ? stages.findIndex((s) => s.status === 'in_progress')
      : stages.length - 1
  );

  const [selectedIdx, setSelectedIdx] = useState<number>(activeDefaultIndex);

  const completedCount = stages.filter((s) => s.status === 'completed').length;
  const inProgressCount = stages.filter((s) => s.status === 'in_progress').length;
  const progressPercent = Math.round(
    ((completedCount + inProgressCount * 0.5) / Math.max(1, stages.length)) * 100
  );

  const selectedStage = stages[selectedIdx] ?? stages[0];

  return (
    <section
      aria-label={`Developmental lifecycle for ${projectTitle}`}
      className="pt-6 border-t border-[#EFE8FF]"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-3 mb-4">
        <div>
          <h4 className="font-display text-base font-semibold text-[#17142F]">
            Developmental Lifecycle
          </h4>
          <p className="text-xs text-[#463D6E] mt-0.5">
            Select a phase to inspect engineering milestones and verification status.
          </p>
        </div>

        <div className="flex items-center gap-3 text-xs">
          <span className="font-mono tabular-nums text-[#17142F] font-medium">
            {completedCount}/{stages.length} Phases Complete
          </span>
          <span aria-hidden="true" className="text-[#D4C4FF]">
            ·
          </span>
          <span className={`font-mono tabular-nums font-semibold ${theme.textClass}`}>
            {progressPercent}%
          </span>
        </div>
      </div>

      {/* Continuous Overall Progress Bar */}
      <div
        role="progressbar"
        aria-valuenow={progressPercent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Project lifecycle completion"
        className="w-full h-2 bg-[#EFE8FF] rounded-full overflow-hidden mb-5"
      >
        <div
          style={{ width: `${progressPercent}%`, backgroundColor: theme.accentHex }}
          className="h-full rounded-full transition-all duration-200"
        />
      </div>

      {/* 4-Stage Interactive Stepper Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {stages.map((stage, idx) => {
          const isSelected = idx === selectedIdx;
          const isCompleted = stage.status === 'completed';
          const isInProgress = stage.status === 'in_progress';

          return (
            <button
              key={stage.phase}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              aria-pressed={isSelected}
              className={`text-left p-3.5 rounded-xl border transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#542BC5] ${
                isSelected
                  ? `${theme.tintBgClass} ${theme.tintBorderClass}`
                  : 'bg-white border-[#E5DFFF] hover:border-[#B49AFB]'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="font-mono text-xs tabular-nums text-[#6F659B]">
                  0{idx + 1}
                </span>
                {isCompleted ? (
                  <CheckCircle2
                    className="w-4 h-4 shrink-0 text-[#542BC5]"
                    aria-hidden="true"
                  />
                ) : isInProgress ? (
                  <Clock className="w-4 h-4 text-[#7D56F3] shrink-0" aria-hidden="true" />
                ) : (
                  <Circle className="w-4 h-4 text-[#D4C4FF] shrink-0" aria-hidden="true" />
                )}
              </div>

              <p className="font-display text-sm font-semibold text-[#17142F] truncate">
                {stage.phase}
              </p>

              <p
                className={`text-xs mt-0.5 font-medium ${
                  isCompleted
                    ? 'text-[#542BC5]'
                    : isInProgress
                      ? 'text-[#302078]'
                      : 'text-[#6F659B]'
                }`}
              >
                {STATUS_LABELS[stage.status]}
              </p>
            </button>
          );
        })}
      </div>

      {/* Selected Phase Detail Panel */}
      {selectedStage && (
        <div
          className={`mt-3 ${theme.tintBgClass} border ${theme.tintBorderClass} rounded-xl p-4 space-y-1.5`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-[#17142F]">
              Phase 0{selectedIdx + 1}: {selectedStage.phase}
            </span>
            <span className={`font-mono font-medium ${theme.textClass}`}>
              {STATUS_LABELS[selectedStage.status]} · {selectedStage.evidence}
            </span>
          </div>
          <p className="text-sm text-[#302078]/85 leading-relaxed">{selectedStage.milestone}</p>
        </div>
      )}
    </section>
  );
}
