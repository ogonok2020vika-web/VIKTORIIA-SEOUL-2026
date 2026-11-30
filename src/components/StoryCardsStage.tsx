import { useEffect, useState } from 'react';
import { AnimatePresence, motion, type PanInfo } from 'motion/react';
import { ArrowLeft, ArrowRight, BookOpen, Volume2 } from 'lucide-react';
import { STORY_CARDS, type StoryCard } from '../data/seoulContent';
import { speakKorean } from '../utils/speech';

interface StoryCardsStageProps {
  onCompleteStory: () => void;
}

const SWIPE_CONFIDENCE_THRESHOLD = 65;

export function StoryCardsStage({ onCompleteStory }: StoryCardsStageProps) {
  const [cardIndex, setCardIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [brokenImages, setBrokenImages] = useState<Record<number, boolean>>({});
  const [isSpeaking, setIsSpeaking] = useState(false);

  const currentCard = STORY_CARDS[cardIndex];
  const isFirst = cardIndex === 0;
  const isLast = cardIndex === STORY_CARDS.length - 1;

  const goToIndex = (nextIdx: number) => {
    if (nextIdx < 0 || nextIdx >= STORY_CARDS.length || nextIdx === cardIndex) return;
    setDirection(nextIdx > cardIndex ? 1 : -1);
    setCardIndex(nextIdx);
  };

  const handleNext = () => {
    if (isLast) {
      onCompleteStory();
      return;
    }
    goToIndex(cardIndex + 1);
  };

  const handlePrev = () => {
    if (!isFirst) {
      goToIndex(cardIndex - 1);
    }
  };

  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -SWIPE_CONFIDENCE_THRESHOLD && !isLast) {
      handleNext();
    } else if (info.offset.x > SWIPE_CONFIDENCE_THRESHOLD && !isFirst) {
      handlePrev();
    }
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        if (!isLast) goToIndex(cardIndex + 1);
      } else if (e.key === 'ArrowLeft') {
        if (!isFirst) goToIndex(cardIndex - 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [cardIndex, isFirst, isLast]);

  const handleListen = (text: string) => {
    setIsSpeaking(true);
    speakKorean(text, () => setIsSpeaking(false));
  };

  return (
    <section aria-labelledby="story-stage-heading" className="mx-auto max-w-6xl px-6 py-8 lg:py-12">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-stone-200 pb-5">
        <div>
          <p className="text-xs font-medium tracking-widest uppercase text-stone-500">
            Stage 2 · Origin Story Cards
          </p>
          <h2 id="story-stage-heading" className="mt-1 font-serif text-2xl font-semibold text-stone-900 sm:text-3xl">
            How “Capital” became SEOUL
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 rounded-lg bg-[#EFEAE0] p-1" role="tablist" aria-label="Story card selector">
            {STORY_CARDS.map((card, idx) => {
              const active = idx === cardIndex;
              return (
                <button
                  key={card.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => goToIndex(idx)}
                  className={`rounded-md px-3 py-1.5 font-mono text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C23B2B] ${
                    active ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  0{card.id}
                </button>
              );
            })}
          </div>
          <span className="ml-2 font-mono text-xs text-stone-500 tabular-nums whitespace-nowrap shrink-0">
            {cardIndex + 1} / {STORY_CARDS.length}
          </span>
        </div>
      </div>

      <div className="mt-6 overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.article
            key={currentCard.id}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.18}
            onDragEnd={handleDragEnd}
            initial={{ opacity: 0, x: direction * 28 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -28 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="grid cursor-grab grid-cols-1 items-stretch overflow-hidden rounded-xl border border-stone-200 bg-white active:cursor-grabbing lg:grid-cols-12"
          >
            <div className="flex flex-col justify-between border-b border-stone-200 bg-[#F5F1E8] lg:col-span-6 lg:border-r lg:border-b-0">
              <StoryCardVisual
                card={currentCard}
                isBroken={!!brokenImages[currentCard.id]}
                onImageError={() =>
                  setBrokenImages((prev) => ({ ...prev, [currentCard.id]: true }))
                }
              />
              <p className="border-t border-stone-200/80 px-6 py-3 font-serif text-xs italic text-stone-600">
                {currentCard.figureCaption}
              </p>
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 lg:p-10">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-xs font-medium tracking-wider uppercase text-[#C23B2B]">
                    {currentCard.chapter}
                  </span>
                  <span className="text-xs text-stone-400">Swipe card or use arrows</span>
                </div>

                <h3 className="mt-3 font-serif text-2xl font-semibold leading-snug text-stone-900 sm:text-3xl [text-wrap:balance]">
                  {currentCard.title}
                </h3>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-y border-stone-200 py-3.5">
                  <div className="flex items-baseline gap-3">
                    <span className="font-serif text-xl font-bold text-stone-900 sm:text-2xl">
                      {currentCard.koreanTerm}
                    </span>
                    <span className="font-mono text-xs text-stone-500">
                      {currentCard.romanization}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleListen(currentCard.koreanTerm)}
                    className="inline-flex items-center gap-1.5 rounded-md border border-stone-200 bg-[#FBF9F5] px-3 py-1.5 text-xs font-medium text-stone-700 transition-colors duration-150 hover:bg-stone-100 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C23B2B]"
                  >
                    <Volume2 className="h-3.5 w-3.5 text-[#C23B2B]" aria-hidden="true" />
                    <span>{isSpeaking ? 'Speaking...' : 'Listen'}</span>
                  </button>
                </div>

                <p className="mt-5 text-base leading-relaxed text-stone-700">
                  {currentCard.summary}
                </p>

                <div className="mt-5 rounded-lg border border-stone-200 bg-[#FBF9F5] p-4">
                  <p className="font-mono text-xs font-medium uppercase tracking-wider text-stone-500">
                    Why it surprises learners
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-stone-800">
                    {currentCard.funFact}
                  </p>
                </div>
              </div>

              <div className="mt-8 flex items-center justify-between gap-4 border-t border-stone-200 pt-5">
                <button
                  type="button"
                  onClick={handlePrev}
                  disabled={isFirst}
                  className="inline-flex items-center gap-2 rounded-lg border border-stone-300 bg-white px-4 py-2.5 text-sm font-medium text-stone-800 transition-colors duration-150 hover:bg-stone-100 disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C23B2B]"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Previous</span>
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#C23B2B] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#A62E20] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C23B2B]"
                >
                  <span>{isLast ? 'Take the O/X Quiz' : 'Next Card'}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.article>
        </AnimatePresence>
      </div>
    </section>
  );
}

function StoryCardVisual({
  card,
  isBroken,
  onImageError,
}: {
  card: StoryCard;
  isBroken: boolean;
  onImageError: () => void;
}) {
  if (card.visualType === 'hanja-comparison') {
    const cities = [
      { korean: '부산', english: 'Busan', hanja: '釜山', literal: 'Cauldron Mountain', hasHanja: true },
      { korean: '인천', english: 'Incheon', hanja: '仁川', literal: 'Benevolent River', hasHanja: true },
      { korean: '대구', english: 'Daegu', hanja: '大邱', literal: 'Great Hill', hasHanja: true },
      { korean: '서울', english: 'Seoul', hanja: '— None —', literal: 'Native word for Capital', hasHanja: false },
    ];

    return (
      <div className="flex flex-1 flex-col justify-center p-6 sm:p-8">
        <p className="font-mono text-xs uppercase tracking-widest text-stone-500">
          Comparative Script Plate
        </p>
        <div className="mt-4 divide-y divide-stone-300/70 rounded-lg border border-stone-300/80 bg-white">
          {cities.map((city) => (
            <div
              key={city.english}
              className={`flex items-center justify-between gap-4 px-5 py-4 ${
                !city.hasHanja ? 'bg-[#FDF6F4]' : ''
              }`}
            >
              <div>
                <div className="flex items-baseline gap-2.5">
                  <span className="font-serif text-xl font-bold text-stone-900">{city.korean}</span>
                  <span className="text-sm font-medium text-stone-600">{city.english}</span>
                </div>
                <p className="mt-0.5 text-xs text-stone-500">{city.literal}</p>
              </div>
              <div className="text-right">
                <span
                  className={`font-serif text-lg font-semibold ${
                    city.hasHanja ? 'text-stone-700' : 'font-mono text-xs uppercase tracking-wider text-[#C23B2B]'
                  }`}
                >
                  {city.hanja}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-1 flex-col justify-between">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EFEAE0]">
        {card.imageUrl && !isBroken ? (
          <img
            src={card.imageUrl}
            alt={card.imageAlt ?? card.title}
            referrerPolicy="no-referrer"
            onError={onImageError}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center">
            <BookOpen className="h-9 w-9 text-[#C23B2B]" aria-hidden="true" />
            <p className="mt-3 font-serif text-2xl font-bold text-stone-900">{card.koreanTerm}</p>
          </div>
        )}
      </div>

      {card.visualType === 'timeline' && card.timelineSteps && (
        <div className="grid grid-cols-2 gap-px border-t border-stone-200 bg-stone-200 sm:grid-cols-4">
          {card.timelineSteps.map((step) => (
            <div key={step.era} className="bg-[#FBF9F5] p-3">
              <p className="font-mono text-[11px] text-stone-500">{step.era}</p>
              <p className="mt-0.5 font-serif text-sm font-bold text-stone-900">{step.form}</p>
              <p className="mt-0.5 text-[11px] leading-tight text-stone-600">{step.note}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
