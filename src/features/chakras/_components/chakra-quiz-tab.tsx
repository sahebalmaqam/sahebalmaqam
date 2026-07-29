'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, RefreshCw } from 'lucide-react';
import { CHAKRAS, CHAKRA_QUIZ } from '@/shared/lib/data/chakras-data';
import type { ChakraQuizQuestion } from '../_types/chakras.types';
import { Button } from '@/shared/ui/button';
import { Progress } from '@/shared/ui/progress';
import { cn } from '@/shared/lib/utils';

function QuizQuestionRow({
  question,
  index,
  answer,
  onAnswer,
}: {
  question: ChakraQuizQuestion;
  index: number;
  answer: 'balanced' | 'imbalanced' | undefined;
  onAnswer: (v: 'balanced' | 'imbalanced') => void;
}) {
  return (
    <div className="bg-white/[0.02] rounded-lg p-3 border border-white/5">
      <p className="text-sm text-gray-200 mb-3">
        <span className="text-gold ms-1">{index + 1}.</span>
        {question.question}
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {question.options.map((opt) => (
          <button
            key={opt.value}
            onClick={() => onAnswer(opt.value)}
            className={cn(
              'text-xs px-3 py-2.5 rounded-lg border text-start transition-all',
              answer === opt.value
                ? opt.value === 'balanced'
                  ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-100'
                  : 'bg-rose-500/20 border-rose-500/50 text-rose-100'
                : 'bg-white/[0.02] border-white/10 text-gray-300 hover:bg-white/[0.05]'
            )}
          >
            {opt.text}
          </button>
        ))}
      </div>
    </div>
  );
}

export function ChakraQuizTab() {
  const isRtl = typeof document !== 'undefined' && document.documentElement.dir === 'rtl';
  const [answers, setAnswers] = React.useState<Record<string, 'balanced' | 'imbalanced' | undefined>>({});
  const [showResults, setShowResults] = React.useState(false);
  const scrollTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useEffect(() => {
    return () => { if (scrollTimerRef.current) clearTimeout(scrollTimerRef.current); };
  }, []);

  const totalQuestions = CHAKRA_QUIZ.length;
  const answeredCount = Object.values(answers).filter(Boolean).length;
  const allAnswered = answeredCount === totalQuestions;

  const handleAnswer = (qId: string, value: 'balanced' | 'imbalanced') => {
    setAnswers((prev) => ({ ...prev, [qId]: value }));
  };

  const handleShowResults = () => {
    if (!allAnswered) return;
    setShowResults(true);
    if (scrollTimerRef.current) clearTimeout(scrollTimerRef.current);
    scrollTimerRef.current = setTimeout(() => {
      document.getElementById('quiz-results')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleReset = () => {
    setAnswers({});
    setShowResults(false);
  };

  const results = React.useMemo(() => {
    if (!showResults) return [];
    return CHAKRAS.map((c) => {
      const questions = CHAKRA_QUIZ.filter((q) => q.chakraId === c.id);
      const balancedCount = questions.filter((q) => answers[q.id] === 'balanced').length;
      const percent = Math.round((balancedCount / questions.length) * 100);
      return { chakra: c, percent, balancedCount, total: questions.length };
    });
  }, [answers, showResults]);

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gold mb-2">اختبار الشاكرات</h2>
        <p className="text-gray-400 text-sm">أجب عن 21 سؤالاً لمعرفة حالة شاكراتك السبع</p>
      </div>

      <div className="glass-card p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-gray-400">التقدم</span>
          <span className="text-xs text-gold font-semibold">{answeredCount} من {totalQuestions}</span>
        </div>
        <Progress value={(answeredCount / totalQuestions) * 100} className="h-2 bg-purple-500/10" />
      </div>

      <div className="space-y-4">
        {CHAKRAS.map((chakra) => {
          const questions = CHAKRA_QUIZ.filter((q) => q.chakraId === chakra.id);
          return (
            <div key={chakra.id} className="glass-card p-5" style={{ borderInlineStartWidth: '4px', borderInlineStartStyle: 'solid', borderInlineStartColor: chakra.color }}>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold" style={{ background: chakra.color }}>{chakra.position}</div>
                <h3 className="text-sm font-bold text-white">{chakra.name}</h3>
              </div>
              <div className="space-y-4">
                {questions.map((q, qi) => (
                  <QuizQuestionRow key={q.id} question={q} index={qi} answer={answers[q.id]} onAnswer={(v) => handleAnswer(q.id, v)} />
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap gap-3 justify-center">
        <Button onClick={handleShowResults} disabled={!allAnswered || showResults} className="btn-gradient-gold h-12 px-6 font-semibold">
          <Activity className="w-4 h-4 ms-2" />
          {showResults ? 'النتائج معروضة' : 'اعرض النتائج'}
        </Button>
        {showResults && (
          <Button onClick={handleReset} variant="outline" className="h-12 px-6 border-purple-500/40 hover:bg-purple-500/10">
            <RefreshCw className="w-4 h-4 ms-2" />
            ابدأ من جديد
          </Button>
        )}
      </div>

      <AnimatePresence>
        {showResults && (
          <motion.div id="quiz-results" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card glow-border p-6 space-y-4">
            <h3 className="text-xl font-bold text-gold text-center mb-4">نتائج توازن شاكراتك</h3>
            <div className="space-y-3">
              {results.map((r) => (
                <div key={r.chakra.id} className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full inline-block" style={{ background: r.chakra.color }} />
                      <span className="text-white font-semibold">{r.chakra.name}</span>
                    </div>
                    <span className={cn('text-xs font-bold', r.percent >= 67 ? 'text-emerald-400' : r.percent >= 34 ? 'text-yellow-400' : 'text-rose-400')}>
                      {r.percent}% • {r.balancedCount} من {r.total} متوازنة
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-white/5 overflow-hidden">
                    <motion.div initial={{ width: 0 }} animate={{ width: `${r.percent}%` }} transition={{ duration: 0.8, ease: 'easeOut' }} className="h-full rounded-full" style={{ background: `linear-gradient(${isRtl ? 270 : 90}deg, ${r.chakra.color}, ${r.chakra.color}aa)`, boxShadow: `0 0 10px ${r.chakra.color}60` }} />
                  </div>
                  {r.percent < 50 && (
                    <p className="text-[11px] text-rose-300/80 italic">تحتاج هذه الشاكرا إلي توازن، يُنصح بممارسة التقنيات المخصصة لها</p>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
