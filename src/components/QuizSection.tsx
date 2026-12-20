import { useMemo, useState } from 'react';
import { Award, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import type { Language, QuizDifficulty, QuizQuestion } from '../types/museum';
import { computeQuizSummary, filterQuizQuestions } from '../utils/museumLogic';
import { LotusDivider } from './SriLankaMotifs';

type LevelFilter = 'all' | QuizDifficulty;

const LEVEL_LABELS: Record<LevelFilter, { en: string; si: string }> = {
  all: { en: 'All Levels', si: 'සියලු මට්ටම්' },
  beginner: { en: 'Beginner', si: 'මූලික' },
  intermediate: { en: 'Intermediate', si: 'මධ්‍යම' },
  advanced: { en: 'Advanced', si: 'උසස්' },
};

export function QuizSection({
  lang,
  questions,
}: {
  lang: Language;
  questions: QuizQuestion[];
}) {
  const [level, setLevel] = useState<LevelFilter>('beginner');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [finished, setFinished] = useState(false);

  const pool = useMemo(() => filterQuizQuestions(questions, level), [questions, level]);
  const summary = useMemo(() => computeQuizSummary(pool, answers), [pool, answers]);
  const current = pool[currentIdx] ?? pool[0];

  const handleLevelChange = (next: LevelFilter) => {
    setLevel(next);
    setCurrentIdx(0);
    setAnswers({});
    setFinished(false);
  };

  const handleSelectOption = (optionIndex: number) => {
    if (!current || Object.prototype.hasOwnProperty.call(answers, current.id)) return;
    setAnswers((prev) => ({ ...prev, [current.id]: optionIndex }));
  };

  const handleNext = () => {
    if (currentIdx + 1 < pool.length) {
      setCurrentIdx((i) => i + 1);
    } else {
      setFinished(true);
    }
  };

  const handleRetry = () => {
    setCurrentIdx(0);
    setAnswers({});
    setFinished(false);
  };

  const selected = current ? answers[current.id] : undefined;
  const isAnswered = selected !== undefined;

  return (
    <section id="quiz" className="ivory-texture py-24 sm:py-28 border-b border-[#C5A46D]/30">
      <div className="max-w-4xl mx-auto px-6 sm:px-8">
        <div className="text-center max-w-3xl mx-auto reveal-section">
          <p className="text-xs tracking-[0.22em] text-[#795638]">
            {lang === 'si' ? '10 · අධ්‍යාපනික සාහිත්‍ය ප්‍රශ්නාවලිය' : '10 · Educational Literary Quiz'}
          </p>
          <h2 className="mt-3 font-editorial text-4xl sm:text-5xl font-semibold text-[#4B3021]">
            {lang === 'si' ? 'ඔබේ සාහිත්‍ය දැනුම පරීක්ෂා කරන්න' : 'Test Your Literary Knowledge'}
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-[#5E4431]">
            {lang === 'si'
              ? `තහවුරු කළ ද්විභාෂා ප්‍රශ්න ${questions.length} කින් සමන්විත මූලික, මධ්‍යම සහ උසස් මට්ටමේ ප්‍රශ්නාවලියකි.`
              : `Explore ${questions.length} verified bilingual questions across Beginner, Intermediate, and Advanced difficulty levels with instant explanations.`}
          </p>
          <LotusDivider tone="gold" className="mt-7" />
        </div>

        {/* Difficulty Selector */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
          {(Object.keys(LEVEL_LABELS) as LevelFilter[]).map((key) => {
            const count = filterQuizQuestions(questions, key).length;
            const active = level === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => handleLevelChange(key)}
                aria-pressed={active}
                className={`px-4 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                  active
                    ? 'bg-[#4B3021] text-[#FFFFFF]'
                    : 'text-[#5E4431] border border-[#C5A46D]/35 hover:bg-[#F3E6CF]'
                }`}
              >
                {lang === 'si' ? LEVEL_LABELS[key].si : LEVEL_LABELS[key].en}{' '}
                <span className="tabular-nums opacity-75">({count})</span>
              </button>
            );
          })}
        </div>

        {/* Quiz Card */}
        <div className="mt-8 border border-[#C5A46D]/45 bg-[#FFFFFF] p-6 sm:p-10">
          {/* Progress & Score Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-[#795638] pb-4 border-b border-[#C5A46D]/25">
            <span className="tabular-nums">
              {lang === 'si'
                ? `ප්‍රශ්නය ${Math.min(currentIdx + 1, pool.length)} / ${pool.length}`
                : `Question ${Math.min(currentIdx + 1, pool.length)} of ${pool.length}`}
            </span>
            <span className="tabular-nums font-semibold text-[#4B3021]">
              {lang === 'si'
                ? `ලකුණු: ${summary.correct} / ${summary.answered}`
                : `Score: ${summary.correct} / ${summary.answered}`}
            </span>
          </div>

          <div className="w-full h-1.5 bg-[#F3E6CF] mt-3 mb-7 overflow-hidden">
            <div
              className="h-full bg-[#C5A46D] transition-all duration-300"
              style={{ width: `${summary.progressPercent}%` }}
            />
          </div>

          {!finished && current ? (
            <div key={current.id} className="animate-folio-open">
              <p className="text-[11px] tracking-[0.18em] text-[#795638]">
                {lang === 'si'
                  ? LEVEL_LABELS[current.difficulty].si
                  : LEVEL_LABELS[current.difficulty].en}
              </p>
              <h3 className="mt-2 font-editorial text-2xl sm:text-3xl font-semibold text-[#4B3021] leading-snug">
                {lang === 'si' ? current.question.si : current.question.en}
              </h3>

              <div className="mt-6 space-y-3">
                {current.options.map((opt, idx) => {
                  const isChosen = selected === idx;
                  const isCorrectOpt = idx === current.correctIndex;
                  let styleClass =
                    'border-[#C5A46D]/35 hover:bg-[#F3E6CF] text-[#2B1B12]';
                  if (isAnswered) {
                    if (isCorrectOpt) {
                      styleClass = 'border-[#4B3021] bg-[#4B3021]/10 text-[#4B3021] font-semibold';
                    } else if (isChosen && !isCorrectOpt) {
                      styleClass = 'border-[#8A2E2E] bg-[#8A2E2E]/10 text-[#722020]';
                    } else {
                      styleClass = 'border-[#C5A46D]/20 text-[#5E4431]/65';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={isAnswered}
                      onClick={() => handleSelectOption(idx)}
                      className={`w-full text-left px-5 py-3.5 border transition-colors flex items-center justify-between gap-4 text-[15px] ${styleClass}`}
                    >
                      <span>
                        <span className="text-xs font-semibold mr-3 text-[#795638]">
                          {String.fromCharCode(65 + idx)}.
                        </span>
                        {lang === 'si' ? opt.si : opt.en}
                      </span>
                      {isAnswered && isCorrectOpt && (
                        <CheckCircle2 className="w-4 h-4 text-[#4B3021] shrink-0" />
                      )}
                      {isAnswered && isChosen && !isCorrectOpt && (
                        <XCircle className="w-4 h-4 text-[#8A2E2E] shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <div className="mt-6 p-5 bg-[#F3E6CF]/80 border border-[#C5A46D]/35 animate-folio-open">
                  <p className="text-xs font-semibold tracking-[0.12em] text-[#4B3021]">
                    {selected === current.correctIndex
                      ? lang === 'si'
                        ? 'නිවැරදි පිළිතුරකි'
                        : 'Correct Answer'
                      : lang === 'si'
                        ? 'නිවැරදි නොවේ'
                        : 'Not Quite Right'}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#5E4431]">
                    {lang === 'si' ? current.explanation.si : current.explanation.en}
                  </p>
                  <p className="mt-2 text-[11px] text-[#795638]">
                    {lang === 'si' ? 'මූලාශ්‍රය: ' : 'Source: '}
                    {current.sourceNote}
                  </p>
                </div>
              )}

              <div className="mt-7 flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={handleRetry}
                  className="inline-flex items-center gap-1.5 text-xs text-[#795638] hover:text-[#4B3021]"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{lang === 'si' ? 'නැවත අරඹන්න' : 'Restart'}</span>
                </button>
                <button
                  type="button"
                  disabled={!isAnswered}
                  onClick={handleNext}
                  className="px-6 py-2.5 bg-[#4B3021] text-[#FFFFFF] text-xs font-semibold tracking-wide disabled:opacity-40 hover:bg-[#795638] transition-colors"
                >
                  {currentIdx + 1 < pool.length
                    ? lang === 'si'
                      ? 'ඊළඟ ප්‍රශ්නය →'
                      : 'Next Question →'
                    : lang === 'si'
                      ? 'ප්‍රතිඵල බලන්න'
                      : 'View Results'}
                </button>
              </div>
            </div>
          ) : (
            <div className="text-center py-6 animate-folio-open">
              <Award className="w-10 h-10 text-[#C5A46D] mx-auto" />
              <h3 className="mt-3 font-editorial text-3xl sm:text-4xl font-semibold text-[#4B3021]">
                {summary.tier === 'scholar'
                  ? lang === 'si'
                    ? 'විශිෂ්ට සාහිත්‍ය විද්වතෙකි'
                    : 'Literary Scholar'
                  : summary.tier === 'enthusiast'
                    ? lang === 'si'
                      ? 'සාහිත්‍ය ලෝලියෙකි'
                      : 'Devoted Reader'
                    : lang === 'si'
                      ? 'කෞතුකාගාර ගවේෂකයෙකි'
                      : 'Museum Explorer'}
              </h3>
              <p className="mt-3 text-lg text-[#795638] tabular-nums font-semibold">
                {summary.correct} / {summary.total} ({summary.accuracyPercent}%)
              </p>
              <p className="mt-2 max-w-md mx-auto text-sm text-[#5E4431]">
                {lang === 'si'
                  ? 'නව මට්ටමක් තෝරාගෙන හෝ නැවත උත්සාහ කර ඔබේ දැනුම තවදුරටත් පුළුල් කරගන්න.'
                  : 'Try another difficulty level or retake this quiz to deepen your mastery of Sri Lanka’s literary heritage.'}
              </p>
              <button
                type="button"
                onClick={handleRetry}
                className="mt-6 inline-flex items-center gap-2 px-6 py-3 bg-[#4B3021] text-[#FFFFFF] text-xs font-semibold tracking-wide hover:bg-[#795638]"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{lang === 'si' ? 'නැවත උත්සාහ කරන්න' : 'Retry Quiz'}</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
