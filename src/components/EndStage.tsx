import { useState } from 'react';
import { BookOpen, Check, CheckCircle2, RotateCcw, Share2, XCircle } from 'lucide-react';
import { ENCYKOREA_URL, QUIZ_CLAIMS } from '../data/seoulContent';

interface EndStageProps {
  answers: Record<number, 'O' | 'X'>;
  onPlayAgain: () => void;
  onReviewStory: () => void;
}

function getLinguistRank(score: number): { title: string; note: string } {
  if (score === 5) {
    return {
      title: 'Honorary Silla Linguist',
      note: 'Perfect score! You caught every Hanja myth, the Seorabeol root, and the vanished ㅸ letter.',
    };
  }
  if (score >= 3) {
    return {
      title: 'Seoul Etymology Explorer',
      note: 'Great run! You know the secret behind Korea’s only pure-native-word capital.',
    };
  }
  return {
    title: 'Curious Word Traveler',
    note: 'Now you have one of Korea’s best linguistic trivia stories ready for your next conversation.',
  };
}

export function EndStage({ answers, onPlayAgain, onReviewStory }: EndStageProps) {
  const [shareFeedback, setShareFeedback] = useState<'idle' | 'copied' | 'shared'>('idle');

  const answeredCount = Object.keys(answers).length;
  const score = QUIZ_CLAIMS.reduce(
    (acc, claim) => (answers[claim.id] === claim.answer ? acc + 1 : acc),
    0
  );
  const accuracy = Math.round((score / QUIZ_CLAIMS.length) * 100);
  const rank = getLinguistRank(score);

  const handleShare = async () => {
    const shareText = `I scored ${score}/${QUIZ_CLAIMS.length} (${accuracy}%) on "What does SEOUL mean?" — turns out 서울 has zero Chinese characters and originally just meant "Capital"!`;
    const shareUrl = typeof window !== 'undefined' ? window.location.href : '';

    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: 'What Does SEOUL Mean? — My Quiz Score',
          text: shareText,
          url: shareUrl,
        });
        setShareFeedback('shared');
        return;
      } catch {
        // User cancelled or Web Share unavailable in frame; fall back to clipboard.
      }
    }

    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard) {
        await navigator.clipboard.writeText(`${shareText} ${shareUrl}`.trim());
        setShareFeedback('copied');
        window.setTimeout(() => setShareFeedback('idle'), 3000);
      }
    } catch {
      setShareFeedback('copied');
    }
  };

  return (
    <section aria-labelledby="end-stage-heading" className="mx-auto max-w-5xl px-6 py-8 lg:py-12">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="flex flex-col justify-between rounded-xl border border-stone-200 bg-white p-8 lg:col-span-5">
          <div>
            <p className="text-xs font-medium tracking-widest uppercase text-stone-500">
              Stage 5 · Final Score
            </p>
            <h2 id="end-stage-heading" className="mt-2 font-serif text-3xl font-semibold text-stone-900">
              {rank.title}
            </h2>

            <div className="mt-6 flex items-baseline gap-3 border-y border-stone-200 py-5">
              <span className="font-serif text-5xl font-bold text-[#C23B2B] tabular-nums">
                {score} / {QUIZ_CLAIMS.length}
              </span>
              <span className="font-mono text-sm text-stone-500 tabular-nums">
                ({accuracy}% accuracy · {answeredCount} answered)
              </span>
            </div>

            <p className="mt-5 text-base leading-relaxed text-stone-700">{rank.note}</p>
          </div>

          <div className="mt-8 space-y-3">
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#C23B2B] px-5 py-3.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#A62E20] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C23B2B]"
            >
              {shareFeedback === 'copied' || shareFeedback === 'shared' ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {shareFeedback === 'shared' ? 'Shared Result' : 'Copied Result to Clipboard'}
                  </span>
                </>
              ) : (
                <>
                  <Share2 className="h-4 w-4" aria-hidden="true" />
                  <span>Share Score &amp; Story</span>
                </>
              )}
            </button>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={onPlayAgain}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-stone-300 bg-white px-4 py-2.5 text-xs font-semibold text-stone-800 transition-colors hover:bg-stone-100 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C23B2B]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Play Again</span>
              </button>

              <button
                type="button"
                onClick={onReviewStory}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-stone-300 bg-white px-4 py-2.5 text-xs font-semibold text-stone-800 transition-colors hover:bg-stone-100 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C23B2B]"
              >
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Story Cards</span>
              </button>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-stone-200 bg-white p-6 sm:p-8 lg:col-span-7">
          <div className="flex items-center justify-between border-b border-stone-200 pb-4">
            <h3 className="font-serif text-xl font-semibold text-stone-900">
              Myth or Fact Ledger
            </h3>
            <a
              href={ENCYKOREA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-medium text-stone-500 underline decoration-stone-300 underline-offset-4 hover:text-stone-900"
            >
              EncyKorea Article E0027956
            </a>
          </div>

          <ul className="divide-y divide-stone-200">
            {QUIZ_CLAIMS.map((claim) => {
              const userChoice = answers[claim.id];
              const isCorrect = userChoice === claim.answer;
              return (
                <li key={claim.id} className="py-4 first:pt-4 last:pb-0">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3">
                      {userChoice === undefined ? (
                        <span className="mt-0.5 font-mono text-xs text-stone-400">—</span>
                      ) : isCorrect ? (
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1E3A5F]" aria-hidden="true" />
                      ) : (
                        <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#C23B2B]" aria-hidden="true" />
                      )}
                      <div>
                        <p className="text-sm font-medium text-stone-900">{claim.claim}</p>
                        <p className="mt-1 text-xs text-stone-600">{claim.verdictTitle}</p>
                      </div>
                    </div>

                    <span className="shrink-0 font-mono text-xs font-semibold text-stone-700 tabular-nums">
                      Answer: {claim.answer}
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
