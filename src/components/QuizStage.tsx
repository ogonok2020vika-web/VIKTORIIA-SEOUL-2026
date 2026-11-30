import { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Circle, X, XCircle } from 'lucide-react';
import { QUIZ_CLAIMS } from '../data/seoulContent';

interface QuizStageProps {
  answers: Record<number, 'O' | 'X'>;
  onAnswerClaim: (claimId: number, choice: 'O' | 'X') => void;
  onCompleteQuiz: () => void;
}

export function QuizStage({ answers, onAnswerClaim, onCompleteQuiz }: QuizStageProps) {
  const [questionIndex, setQuestionIndex] = useState(0);

  const currentClaim = QUIZ_CLAIMS[questionIndex];
  const selectedChoice = answers[currentClaim.id];
  const hasAnswered = selectedChoice !== undefined;
  const isCorrect = hasAnswered && selectedChoice === currentClaim.answer;
  const isLast = questionIndex === QUIZ_CLAIMS.length - 1;

  const correctCount = QUIZ_CLAIMS.reduce(
    (acc, claim) => (answers[claim.id] === claim.answer ? acc + 1 : acc),
    0
  );

  const handleSelect = (choice: 'O' | 'X') => {
    if (hasAnswered) return;
    onAnswerClaim(currentClaim.id, choice);
  };

  const handleNext = () => {
    if (!hasAnswered) return;
    if (isLast) {
      onCompleteQuiz();
    } else {
      setQuestionIndex((prev) => prev + 1);
    }
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      if (!hasAnswered) {
        if (key === 'o') handleSelect('O');
        if (key === 'x') handleSelect('X');
      } else if (e.key === 'Enter' || e.key === 'ArrowRight') {
        handleNext();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  return (
    <section aria-labelledby="quiz-stage-heading" className="mx-auto max-w-4xl px-6 py-8 lg:py-12">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-stone-200 pb-5">
        <div>
          <p className="text-xs font-medium tracking-widest uppercase text-stone-500">
            Stage 3 · Myth or Fact Quiz
          </p>
          <h2 id="quiz-stage-heading" className="mt-1 font-serif text-2xl font-semibold text-stone-900 sm:text-3xl">
            Tap O (Fact) or X (Myth)
          </h2>
        </div>

        <div className="flex items-center gap-6 font-mono text-xs text-stone-600 tabular-nums">
          <span>
            Claim {questionIndex + 1} / {QUIZ_CLAIMS.length}
          </span>
          <span className="font-semibold text-stone-900">
            Score: {correctCount} / {QUIZ_CLAIMS.length}
          </span>
        </div>
      </div>

      {/* Claim progress bars */}
      <div className="mt-6 grid grid-cols-5 gap-2" aria-label="Quiz progress">
        {QUIZ_CLAIMS.map((claim, idx) => {
          const ans = answers[claim.id];
          const answeredCorrectly = ans === claim.answer;
          let barClass = 'bg-stone-200';
          if (ans !== undefined) {
            barClass = answeredCorrectly ? 'bg-[#1E3A5F]' : 'bg-[#C23B2B]';
          } else if (idx === questionIndex) {
            barClass = 'bg-stone-500';
          }
          return <div key={claim.id} className={`h-1.5 rounded-full transition-colors ${barClass}`} />;
        })}
      </div>

      <div className="mt-6 rounded-xl border border-stone-200 bg-white p-6 sm:p-10">
        <div className="flex items-center justify-between gap-4">
          <span className="font-mono text-xs font-medium uppercase tracking-wider text-stone-500 tabular-nums">
            Claim 0{currentClaim.id}
          </span>
          {!hasAnswered && (
            <span className="text-xs text-stone-400">Keyboard: press O or X</span>
          )}
        </div>

        <p className="mt-4 font-serif text-2xl font-medium leading-snug text-stone-900 sm:text-3xl [text-wrap:balance]">
          “{currentClaim.claim}”
        </p>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <button
            type="button"
            disabled={hasAnswered}
            onClick={() => handleSelect('O')}
            aria-pressed={selectedChoice === 'O'}
            className={`group flex items-center justify-between rounded-xl border-2 px-6 py-5 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F] ${
              !hasAnswered
                ? 'border-stone-200 bg-[#FBF9F5] hover:border-[#1E3A5F] hover:bg-white'
                : selectedChoice === 'O'
                  ? currentClaim.answer === 'O'
                    ? 'border-[#1E3A5F] bg-[#F2F6FA]'
                    : 'border-[#C23B2B] bg-[#FDF6F4]'
                  : currentClaim.answer === 'O'
                    ? 'border-[#1E3A5F]/60 bg-[#F2F6FA]/60'
                    : 'border-stone-200 bg-stone-50 opacity-55'
            }`}
          >
            <div className="flex items-center gap-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#1E3A5F] bg-white text-[#1E3A5F]">
                <Circle className="h-6 w-6 stroke-[2.75]" aria-hidden="true" />
              </span>
              <div>
                <span className="block font-serif text-xl font-bold text-stone-900">O · Fact</span>
                <span className="block text-xs text-stone-500">True statement</span>
              </div>
            </div>
            <span className="font-mono text-xs text-stone-400">맞다</span>
          </button>

          <button
            type="button"
            disabled={hasAnswered}
            onClick={() => handleSelect('X')}
            aria-pressed={selectedChoice === 'X'}
            className={`group flex items-center justify-between rounded-xl border-2 px-6 py-5 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C23B2B] ${
              !hasAnswered
                ? 'border-stone-200 bg-[#FBF9F5] hover:border-[#C23B2B] hover:bg-white'
                : selectedChoice === 'X'
                  ? currentClaim.answer === 'X'
                    ? 'border-[#1E3A5F] bg-[#F2F6FA]'
                    : 'border-[#C23B2B] bg-[#FDF6F4]'
                  : currentClaim.answer === 'X'
                    ? 'border-[#1E3A5F]/60 bg-[#F2F6FA]/60'
                    : 'border-stone-200 bg-stone-50 opacity-55'
            }`}
          >
            <div className="flex items-center gap-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#C23B2B] bg-white text-[#C23B2B]">
                <X className="h-6 w-6 stroke-[2.75]" aria-hidden="true" />
              </span>
              <div>
                <span className="block font-serif text-xl font-bold text-stone-900">X · Myth</span>
                <span className="block text-xs text-stone-500">False claim</span>
              </div>
            </div>
            <span className="font-mono text-xs text-stone-400">아니다</span>
          </button>
        </div>

        {hasAnswered && (
          <div
            role="status"
            aria-live="polite"
            className="mt-8 border-t border-stone-200 pt-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                {isCorrect ? (
                  <CheckCircle2 className="h-5 w-5 text-[#1E3A5F]" aria-hidden="true" />
                ) : (
                  <XCircle className="h-5 w-5 text-[#C23B2B]" aria-hidden="true" />
                )}
                <span
                  className={`text-sm font-bold uppercase tracking-wider ${
                    isCorrect ? 'text-[#1E3A5F]' : 'text-[#C23B2B]'
                  }`}
                >
                  {isCorrect ? 'Correct' : 'Not quite'} · {currentClaim.verdictTitle}
                </span>
              </div>

              <span className="font-mono text-xs text-stone-600">
                {currentClaim.koreanSnippet}
              </span>
            </div>

            <p className="mt-3 text-base leading-relaxed text-stone-700">
              {currentClaim.explanation}
            </p>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 rounded-lg bg-[#C23B2B] px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#A62E20] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C23B2B]"
              >
                <span>{isLast ? 'See 3 More Expressions' : 'Next Claim'}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
