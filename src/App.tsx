import { useState } from 'react';
import { StageHeader } from './components/StageHeader';
import { StartStage } from './components/StartStage';
import { StoryCardsStage } from './components/StoryCardsStage';
import { QuizStage } from './components/QuizStage';
import { ExpressionReviewStage } from './components/ExpressionReviewStage';
import { EndStage } from './components/EndStage';
import { ENCYKOREA_URL, type AppStage } from './data/seoulContent';

export default function App() {
  const [stage, setStage] = useState<AppStage>('start');
  const [quizAnswers, setQuizAnswers] = useState<Record<number, 'O' | 'X'>>({});
  const [quizSessionKey, setQuizSessionKey] = useState(0);

  const navigateTo = (nextStage: AppStage) => {
    setStage(nextStage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAnswerClaim = (claimId: number, choice: 'O' | 'X') => {
    setQuizAnswers((prev) => ({ ...prev, [claimId]: choice }));
  };

  const handleRestartAll = () => {
    setQuizAnswers({});
    setQuizSessionKey((prev) => prev + 1);
    navigateTo('start');
  };

  const handlePlayQuizAgain = () => {
    setQuizAnswers({});
    setQuizSessionKey((prev) => prev + 1);
    navigateTo('quiz');
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#FBF9F5] text-stone-900">
      <StageHeader
        currentStage={stage}
        onSelectStage={navigateTo}
        onRestart={handleRestartAll}
      />

      <main className="flex-1">
        {stage === 'start' && (
          <StartStage
            onStartStory={() => navigateTo('story')}
            onJumpToQuiz={() => navigateTo('quiz')}
          />
        )}

        {stage === 'story' && (
          <StoryCardsStage onCompleteStory={() => navigateTo('quiz')} />
        )}

        {stage === 'quiz' && (
          <QuizStage
            key={quizSessionKey}
            answers={quizAnswers}
            onAnswerClaim={handleAnswerClaim}
            onCompleteQuiz={() => navigateTo('expressions')}
          />
        )}

        {stage === 'expressions' && (
          <ExpressionReviewStage onCompleteReview={() => navigateTo('end')} />
        )}

        {stage === 'end' && (
          <EndStage
            answers={quizAnswers}
            onPlayAgain={handlePlayQuizAgain}
            onReviewStory={() => navigateTo('story')}
          />
        )}
      </main>

      <footer className="border-t border-stone-200 bg-[#FBF9F5] py-5">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 text-xs text-stone-500">
          <span>Seoul Etymology · Native Korean Word Origin</span>
          <a
            href={ENCYKOREA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-stone-300 underline-offset-4 transition-colors hover:text-stone-900"
          >
            Reference: Encyclopedia of Korean Culture (E0027956)
          </a>
        </div>
      </footer>
    </div>
  );
}
