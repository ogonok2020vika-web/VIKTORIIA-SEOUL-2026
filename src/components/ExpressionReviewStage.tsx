import { useState } from 'react';
import { ArrowRight, Volume2 } from 'lucide-react';
import { EXPRESSION_FACTS } from '../data/seoulContent';
import { speakKorean } from '../utils/speech';

interface ExpressionReviewStageProps {
  onCompleteReview: () => void;
}

export function ExpressionReviewStage({ onCompleteReview }: ExpressionReviewStageProps) {
  const [speakingId, setSpeakingId] = useState<number | null>(null);

  const handleListen = (id: number, koreanText: string) => {
    setSpeakingId(id);
    speakKorean(koreanText, () => {
      setSpeakingId((prev) => (prev === id ? null : prev));
    });
  };

  return (
    <section aria-labelledby="expressions-heading" className="mx-auto max-w-6xl px-6 py-8 lg:py-12">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-stone-200 pb-5">
        <div>
          <p className="text-xs font-medium tracking-widest uppercase text-stone-500">
            Stage 4 · Expression Review
          </p>
          <h2 id="expressions-heading" className="mt-1 font-serif text-2xl font-semibold text-stone-900 sm:text-3xl">
            3 Everyday Expressions &amp; Facts About SEOUL
          </h2>
        </div>
        <p className="text-sm text-stone-600">
          Tap Listen on any card to hear the Korean pronunciation.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {EXPRESSION_FACTS.map((item) => {
          const isSpeaking = speakingId === item.id;
          return (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-xl border border-stone-200 bg-white p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#C23B2B]">
                    {item.category}
                  </span>

                  <button
                    type="button"
                    onClick={() => handleListen(item.id, item.korean)}
                    aria-label={`Listen to ${item.korean}`}
                    className="inline-flex items-center gap-1.5 rounded-md border border-stone-200 bg-[#FBF9F5] px-3 py-1.5 text-xs font-medium text-stone-700 transition-colors duration-150 hover:bg-stone-100 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C23B2B]"
                  >
                    <Volume2 className="h-3.5 w-3.5 text-[#C23B2B]" aria-hidden="true" />
                    <span>{isSpeaking ? 'Speaking...' : 'Listen'}</span>
                  </button>
                </div>

                <h3 className="mt-4 font-serif text-2xl font-bold leading-snug text-stone-900">
                  {item.korean}
                </h3>

                <p className="mt-1.5 font-mono text-xs text-stone-500">
                  {item.romanization}
                </p>

                <dl className="mt-5 space-y-3 border-t border-stone-200 pt-4 text-sm">
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-stone-400">
                      Literal translation
                    </dt>
                    <dd className="mt-0.5 font-medium text-stone-800">
                      “{item.literalEnglish}”
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-stone-400">
                      Real meaning
                    </dt>
                    <dd className="mt-0.5 font-semibold text-[#1E3A5F]">
                      {item.meaning}
                    </dd>
                  </div>
                </dl>
              </div>

              <p className="mt-5 border-t border-stone-200 pt-4 text-sm leading-relaxed text-stone-600">
                {item.funnyContext}
              </p>
            </article>
          );
        })}
      </div>

      <div className="mt-8 flex justify-end border-t border-stone-200 pt-6">
        <button
          type="button"
          onClick={onCompleteReview}
          className="inline-flex items-center gap-2 rounded-lg bg-[#C23B2B] px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#A62E20] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C23B2B]"
        >
          <span>See Your Final Score</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
