import type { AppStage } from '../data/seoulContent';

interface StageHeaderProps {
  currentStage: AppStage;
  onSelectStage: (stage: AppStage) => void;
  onRestart: () => void;
}

const NAV_STAGES: Array<{ id: AppStage; label: string }> = [
  { id: 'start', label: 'Start' },
  { id: 'story', label: 'Story' },
  { id: 'quiz', label: 'Quiz' },
  { id: 'expressions', label: 'Expressions' },
  { id: 'end', label: 'Results' },
];

export function StageHeader({ currentStage, onSelectStage, onRestart }: StageHeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-stone-200/90 bg-[#FBF9F5]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-3.5">
        <button
          type="button"
          onClick={() => onSelectStage('start')}
          className="font-serif text-lg font-semibold tracking-tight text-stone-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C23B2B]"
        >
          Seoul Etymology
        </button>

        <nav aria-label="Journey stages" className="hidden md:flex items-center gap-6">
          {NAV_STAGES.map((stage) => {
            const isActive = currentStage === stage.id;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => onSelectStage(stage.id)}
                aria-current={isActive ? 'step' : undefined}
                className={`text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 pb-0.5 border-b-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C23B2B] ${
                  isActive
                    ? 'border-[#C23B2B] text-stone-900'
                    : 'border-transparent text-stone-500 hover:text-stone-900'
                }`}
              >
                {stage.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onRestart}
            className="rounded-lg border border-stone-300 bg-white px-4 py-2 text-xs font-semibold text-stone-800 transition-colors duration-150 hover:border-stone-400 hover:bg-stone-100 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C23B2B]"
          >
            Start Over
          </button>
        </div>
      </div>
    </header>
  );
}
