import { useState } from 'react';
import { ArrowRight, BookOpen, Volume2 } from 'lucide-react';
import { ENCYKOREA_URL, HERO_IMAGE_URL } from '../data/seoulContent';
import { speakKorean } from '../utils/speech';

interface StartStageProps {
  onStartStory: () => void;
  onJumpToQuiz: () => void;
}

export function StartStage({ onStartStory, onJumpToQuiz }: StartStageProps) {
  const [imageError, setImageError] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const handleListen = () => {
    setIsSpeaking(true);
    speakKorean('서울', () => setIsSpeaking(false));
  };

  return (
    <section aria-labelledby="start-heading" className="mx-auto max-w-6xl px-6 py-10 lg:py-16">
      <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col justify-between lg:col-span-6">
          <div>
            <p className="text-xs font-medium tracking-widest uppercase text-stone-500">
              Korean Word Origin · EncyKorea E0027956
            </p>

            <h1
              id="start-heading"
              className="mt-4 font-serif text-4xl font-semibold leading-[1.12] tracking-tight text-stone-900 sm:text-5xl [text-wrap:balance]"
            >
              What does SEOUL mean and what its story is?
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-stone-600 sm:text-lg">
              Almost every major Korean city name comes from Chinese characters.{' '}
              <span className="font-semibold text-stone-900">서울 (Seoul)</span> is the surprising exception: it has zero Chinese signs and literally began as the pure Korean word for{' '}
              <span className="italic font-serif text-stone-900">“capital.”</span>
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onStartStory}
                className="inline-flex items-center gap-2.5 rounded-lg bg-[#C23B2B] px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#A62E20] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C23B2B]"
              >
                <span>Read the 4-Card Story</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onJumpToQuiz}
                className="inline-flex items-center gap-2 rounded-lg border border-stone-300 bg-white px-5 py-3.5 text-sm font-medium text-stone-800 transition-colors duration-150 hover:bg-stone-100 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C23B2B]"
              >
                <span>Skip to O/X Quiz</span>
              </button>
            </div>
          </div>

          <div className="mt-10 border-t border-stone-200 pt-6">
            <div className="grid grid-cols-3 gap-6">
              <div>
                <p className="font-mono text-xs text-stone-500">01 · Story</p>
                <p className="mt-1 text-sm font-semibold text-stone-900">4 Swipe Cards</p>
              </div>
              <div>
                <p className="font-mono text-xs text-stone-500">02 · Quiz</p>
                <p className="mt-1 text-sm font-semibold text-stone-900">5 O/X Claims</p>
              </div>
              <div>
                <p className="font-mono text-xs text-stone-500">03 · Review</p>
                <p className="mt-1 text-sm font-semibold text-stone-900">3 Expressions</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:col-span-6">
          <div className="flex flex-1 flex-col overflow-hidden rounded-xl border border-stone-200 bg-white">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F3EFE6]">
              {!imageError ? (
                <img
                  src={HERO_IMAGE_URL}
                  alt="Sumi ink illustration of Gyeongbokgung palace roof and modern Seoul skyline"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-[#F3EFE6] p-8 text-center">
                  <BookOpen className="h-10 w-10 text-[#C23B2B]" aria-hidden="true" />
                  <p className="mt-3 font-serif text-3xl font-bold text-stone-900">서울</p>
                  <p className="mt-1 text-sm text-stone-600">Pure Native Korean · Capital</p>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-stone-200 px-6 py-4">
              <div className="flex items-baseline gap-3">
                <span className="font-serif text-2xl font-bold text-stone-900">서울</span>
                <span className="font-mono text-xs text-stone-500">[sʌ.ul] · Pure Native Korean</span>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleListen}
                  aria-label="Listen to Korean pronunciation of Seoul"
                  className="inline-flex items-center gap-1.5 rounded-md border border-stone-200 bg-[#FBF9F5] px-3 py-1.5 text-xs font-medium text-stone-700 transition-colors duration-150 hover:border-stone-300 hover:bg-stone-100 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C23B2B]"
                >
                  <Volume2 className="h-3.5 w-3.5 text-[#C23B2B]" aria-hidden="true" />
                  <span>{isSpeaking ? 'Speaking...' : 'Listen'}</span>
                </button>

                <a
                  href={ENCYKOREA_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-medium text-stone-500 underline decoration-stone-300 underline-offset-4 transition-colors hover:text-stone-900 whitespace-nowrap shrink-0"
                >
                  EncyKorea Source
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
