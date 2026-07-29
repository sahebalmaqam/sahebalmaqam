'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import {
  Scale,
  BookOpen,
  HelpCircle,
  Wind,
  ScrollText,
  Sun, Circle,
  Heart,
  Brain,
  Gem,
  HandHeart,
  CheckCircle2,
  ChevronLeft,
  RefreshCw,
  AlertTriangle,
  Award,
  Lightbulb,
} from 'lucide-react';
import { SectionHeader } from '@/shared/ui/section-header';
import { getSection } from '@/shared/lib/sections-data';
import {
  KARMIC_TYPES,
  KARMIC_DEBTS,
  KARMA_QUIZ,
  KARMIC_PATTERNS,
  KARMA_TECHNIQUES,
  SOUL_CONTRACTS,
  KARMA_LAWS,
  toArabicNumeral,
  type KarmicType,
  type KarmicDebt,
  type KarmicPattern,
  type KarmaTechnique,
  type SoulContract,
} from '@/shared/lib/data/karma-data';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/shared/ui/tabs';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/shared/ui/accordion';
import { Button } from '@/shared/ui/button';
import { Badge } from '@/shared/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/shared/ui/dialog';
import { toast } from 'sonner';
import { cn } from '@/shared/lib/utils';

const sectionMeta = getSection('karma')!;

const ICONS: Record<string, React.ReactNode> = {
  Heart: <Heart className="w-5 h-5" />,
  HandHeart: <HandHeart className="w-5 h-5" />,
  Brain: <Brain className="w-5 h-5" />,
  Gem: <Gem className="w-5 h-5" />,
};

/* ============================================================
   Karmic Type Card (Tab 1)
   ============================================================ */
function KarmicTypeCard({
  data,
  index,
  onClick,
}: {
  data: KarmicType;
  index: number;
  onClick: () => void;
}) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -6, scale: 1.02 }}
      onClick={onClick}
      className="group glass-card p-5 text-start relative overflow-hidden w-full"
      
    >
      <div
        className="absolute -inset-1 -z-10 opacity-0 group-hover:opacity-30 blur-2xl transition-opacity duration-500"
        style={{
          background: `radial-gradient(circle at center, ${data.color}, transparent 70%)`,
        }}
      />
      <div
        className="w-14 h-14 rounded-2xl flex items-center justify-center mb-3"
        style={{
          background: `linear-gradient(135deg, ${data.color}40, ${data.color}20)`,
          boxShadow: `0 0 20px ${data.color}40`,
          border: `1px solid ${data.color}50`,
        }}
      >
        <Scale className="w-6 h-6 text-white" />
      </div>
      <h3 className="text-xl font-bold text-gold mb-2">{data.arabicName}</h3>
      <p className="text-xs text-gray-400 line-clamp-3 leading-relaxed">
        {data.description}
      </p>
      <div className="flex items-center gap-1 mt-3 text-[11px]" style={{ color: data.color }}>
        <span>المدة</span>
        <span className="text-gray-300">{data.duration}</span>
      </div>
    </motion.button>
  );
}

function KarmicTypeDialog({
  data,
  open,
  onOpenChange,
}: {
  data: KarmicType | null;
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  if (!data) return null;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl bg-[#0f0f1a] border-purple-500/30 text-white modal-scroll max-h-[90vh] overflow-x-hidden overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl text-gold flex items-center gap-2">
            <Scale className="w-6 h-6" style={{ color: data.color }} />
            {data.arabicName}
          </DialogTitle>
          <DialogDescription className="text-gray-400">
            نوع كارمي - {data.duration}
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4" >
          <div className="glass-card p-4">
            <p className="text-gray-300 leading-relaxed text-sm">{data.description}</p>
          </div>
          <div className="glass-card p-4">
            <h4 className="text-gold mb-2 text-sm font-bold flex items-center gap-2">
              <Lightbulb className="w-4 h-4" /> كيف تتشكل
            </h4>
            <p className="text-gray-300 text-sm leading-relaxed">{data.howItForms}</p>
          </div>
          <div className="glass-card p-4">
            <h4 className="text-gold mb-3 text-sm font-bold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" /> العلامات الدالة
            </h4>
            <ul className="space-y-2">
              {data.signs.map((s, i) => (
                <li key={i} className="text-sm text-gray-300 flex items-start gap-2">
                  <span style={{ color: data.color }}>◆</span>
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

/* ============================================================
   Karmic Debt Card (Tab 1)
   ============================================================ */
function KarmicDebtCard({ data, index }: { data: KarmicDebt; index: number }) {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <motion.button
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: '-30px' }}
        transition={{ duration: 0.4, delay: index * 0.05 }}
        whileHover={{ y: -6, scale: 1.02 }}
        onClick={() => setOpen(true)}
        className="group glass-card p-5 text-start relative overflow-hidden w-full"
        
      >
        <div
          className="absolute -inset-1 -z-10 opacity-0 group-hover:opacity-30 blur-2xl transition-opacity duration-500"
          style={{
            background: `radial-gradient(circle at center, ${data.color}, transparent 70%)`,
          }}
        />
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center mb-3"
          style={{
            background: `linear-gradient(135deg, ${data.color}40, ${data.color}20)`,
            border: `1px solid ${data.color}50`,
          }}
        >
          <AlertTriangle className="w-5 h-5" style={{ color: data.color }} />
        </div>
        <h3 className="text-lg font-bold text-gold mb-2">{data.arabicName}</h3>
        <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed">{data.origin}</p>
        <Badge
          className="mt-3 text-[10px]"
          style={{
            background: `${data.color}20`,
            color: data.color,
            border: `1px solid ${data.color}40`,
          }}
        >
          {data.lesson}
        </Badge>
      </motion.button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-2xl bg-[#0f0f1a] border-purple-500/30 text-white modal-scroll max-h-[90vh] overflow-x-hidden overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl text-gold flex items-center gap-2">
              <AlertTriangle className="w-6 h-6" style={{ color: data.color }} />
              {data.arabicName}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4" >
            <div className="glass-card p-4">
              <h4 className="text-gold mb-2 text-sm font-bold">الأصل</h4>
              <p className="text-gray-300 text-sm leading-relaxed">{data.origin}</p>
            </div>
            <div className="glass-card p-4">
              <h4 className="text-gold mb-3 text-sm font-bold">الأعراض</h4>
              <ul className="space-y-2">
                {data.symptoms.map((s, i) => (
                  <li key={i} className="text-sm text-gray-300 flex items-start gap-2">
                    <span style={{ color: data.color }}>◆</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="glass-card p-4 border-e-2" style={{ borderColor: data.color }}>
              <h4 className="text-gold mb-2 text-sm font-bold">الدرس</h4>
              <p className="text-gray-200 text-sm leading-relaxed">{data.lesson}</p>
            </div>
            <div className="glass-card p-4">
              <h4 className="text-gold mb-2 text-sm font-bold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" /> طريق الحل
              </h4>
              <p className="text-gray-300 text-sm leading-relaxed">{data.resolution}</p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

/* ============================================================
   Karma Quiz Tab
   ============================================================ */
function KarmaQuizTab() {
  const [answers, setAnswers] = React.useState<Record<number, string>>({});
  const [result, setResult] = React.useState<KarmicPattern | null>(null);
  const [showResult, setShowResult] = React.useState(false);

  const selectAnswer = (qid: number, pattern: string) => {
    setAnswers((prev) => ({ ...prev, [qid]: pattern }));
  };

  const calculateResult = () => {
    const counts: Record<string, number> = {};
    Object.values(answers).forEach((p) => {
      counts[p] = (counts[p] || 0) + 1;
    });
    let topPattern = 'instant';
    let maxCount = 0;
    Object.entries(counts).forEach(([p, c]) => {
      if (c > maxCount) {
        maxCount = c;
        topPattern = p;
      }
    });
    const pattern = KARMIC_PATTERNS.find((p) => p.id === topPattern) ?? KARMIC_PATTERNS[0] ?? null;
    setResult(pattern);
    setShowResult(true);
    toast.success('تم تحليل نمطك الكارمي');
  };

  const resetQuiz = () => {
    setAnswers({});
    setResult(null);
    setShowResult(false);
  };

  const answeredCount = Object.keys(answers).length;
  const allAnswered = answeredCount === KARMA_QUIZ.length;

  if (showResult && result) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-6"
        
      >
        <div
          className="glass-card p-8 text-center relative overflow-hidden"
          style={{
            background: `linear-gradient(135deg, ${result.color}15, transparent)`,
            border: `1px solid ${result.color}40`,
          }}
        >
          <div
            className="absolute -inset-1 -z-10 opacity-20 blur-3xl"
            style={{ background: `radial-gradient(circle at center, ${result.color}, transparent)` }}
          />
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15 }}
            className="w-24 h-24 rounded-full mx-auto mb-4 flex items-center justify-center"
            style={{
              background: `linear-gradient(135deg, ${result.color}40, ${result.color}20)`,
              boxShadow: `0 0 50px ${result.color}60`,
            }}
          >
            <Award className="w-12 h-12" style={{ color: result.color }} />
          </motion.div>
          <h3 className="text-3xl font-bold mb-2 text-gold">{result.arabicName}</h3>
          <p className="text-gray-300 leading-relaxed max-w-2xl mx-auto">
            {result.description}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="glass-card p-5">
            <h4 className="text-gold mb-3 font-bold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" /> علامات النمط
            </h4>
            <ul className="space-y-2">
              {result.signs.map((s, i) => (
                <li key={i} className="text-sm text-gray-300 flex items-start gap-2">
                  <span style={{ color: result.color }}>◆</span>
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="glass-card p-5">
            <h4 className="text-gold mb-3 font-bold flex items-center gap-2">
              <Lightbulb className="w-4 h-4" /> خطوات التحرر
            </h4>
            <ul className="space-y-2">
              {result.healing.map((s, i) => (
                <li key={i} className="text-sm text-gray-300 flex items-start gap-2">
                  <span style={{ color: result.color }}>✦</span>
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="text-center">
          <Button
            onClick={resetQuiz}
            variant="outline"
            className="border-purple-500/30 text-purple-300 hover:bg-purple-500/10"
          >
            <RefreshCw className="w-4 h-4 ms-2" />
            إعادة الاختبار
          </Button>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="space-y-6" >
      <div className="glass-card p-4 flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm text-gray-300">
          <HelpCircle className="w-4 h-4 text-purple-300" />
          <span>أجب عن كل الأسئلة بصدق</span>
        </div>
        <Badge className="bg-purple-500/20 text-purple-200 border-purple-500/30">
          {toArabicNumeral(answeredCount)} من {toArabicNumeral(KARMA_QUIZ.length)}
        </Badge>
      </div>

      <div className="space-y-4">
        {KARMA_QUIZ.map((q, idx) => (
          <motion.div
            key={q.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.03 }}
            className="glass-card p-5"
          >
            <div className="flex items-start gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold bg-purple-500/20 text-purple-300 flex-shrink-0">
                {q.arabicId}
              </div>
              <h3 className="text-gold font-bold text-lg leading-snug">{q.question}</h3>
            </div>
            <div className="grid sm:grid-cols-2 gap-2">
              {q.options.map((opt, i) => {
                const selected = answers[q.id] === opt.pattern;
                return (
                  <button
                    key={i}
                    onClick={() => selectAnswer(q.id, opt.pattern)}
                    className={cn(
                      'text-start p-3 rounded-xl border transition-all text-sm',
                      selected
                        ? 'bg-purple-500/20 border-purple-500/60 text-white'
                        : 'bg-white/5 border-white/10 text-gray-300 hover:bg-white/10'
                    )}
                  >
                    {opt.text}
                  </button>
                );
              })}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="text-center">
        <Button
          onClick={calculateResult}
          disabled={!allAnswered}
          className="btn-gradient-purple px-8 py-3 disabled:opacity-40"
        >
          <Sun className="w-4 h-4 ms-2" />
          {allAnswered ? 'اعرف نمطك الكارمي' : `أكمل الإجابة (${toArabicNumeral(KARMA_QUIZ.length - answeredCount)} متبقية)`}
        </Button>
      </div>
    </div>
  );
}

/* ============================================================
   Karma Technique Card (Tab 3)
   ============================================================ */
function KarmaTechniqueCard({
  data,
  index,
  onClick,
}: {
  data: KarmaTechnique;
  index: number;
  onClick: () => void;
}) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -6, scale: 1.02 }}
      onClick={onClick}
      className="group glass-card p-5 text-start relative overflow-hidden w-full"
      
    >
      <div
        className="absolute -inset-1 -z-10 opacity-0 group-hover:opacity-30 blur-2xl transition-opacity duration-500"
        style={{
          background: `radial-gradient(circle at center, ${data.color}, transparent 70%)`,
        }}
      />
      <div className="flex items-start justify-between mb-3">
        <div
          className="w-14 h-14 rounded-2xl flex items-center justify-center text-white"
          style={{
            background: `linear-gradient(135deg, ${data.color}40, ${data.color}20)`,
            boxShadow: `0 0 20px ${data.color}40`,
            border: `1px solid ${data.color}50`,
          }}
        >
          {ICONS[data.icon] ?? <Circle className="w-5 h-5" />}
        </div>
        <Badge
          className="text-[10px]"
          style={{
            background: `${data.color}20`,
            color: data.color,
            border: `1px solid ${data.color}40`,
          }}
        >
          {data.duration}
        </Badge>
      </div>
      <h3 className="text-lg font-bold text-gold mb-2">{data.arabicName}</h3>
      <p className="text-xs text-gray-400 line-clamp-3 leading-relaxed">{data.description}</p>
      {data.crystals && (
        <div className="flex flex-wrap gap-1 mt-3">
          {data.crystals.slice(0, 2).map((c) => (
            <span key={c} className="tag-chip text-[10px] py-0.5 px-2">
              {c}
            </span>
          ))}
        </div>
      )}
    </motion.button>
  );
}

function KarmaTechniqueDialog({
  data,
  open,
  onOpenChange,
}: {
  data: KarmaTechnique | null;
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  if (!data) return null;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl bg-[#0f0f1a] border-purple-500/30 text-white modal-scroll max-h-[90vh] overflow-x-hidden overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl text-gold flex items-center gap-2">
            <span style={{ color: data.color }}>{ICONS[data.icon]}</span>
            {data.arabicName}
          </DialogTitle>
          <DialogDescription className="text-gray-400">{data.duration}</DialogDescription>
        </DialogHeader>
        <div className="space-y-4" >
          <div className="glass-card p-4">
            <p className="text-gray-300 leading-relaxed text-sm">{data.description}</p>
          </div>
          <div className="glass-card p-4">
            <h4 className="text-gold mb-3 text-sm font-bold">الخطوات</h4>
            <ol className="space-y-2">
              {data.steps.map((s, i) => (
                <li key={i} className="text-sm text-gray-300 flex items-start gap-2">
                  <span
                    className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold"
                    style={{
                      background: `${data.color}30`,
                      color: data.color,
                    }}
                  >
                    {toArabicNumeral(i + 1)}
                  </span>
                  <span>{s}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="glass-card p-4">
            <h4 className="text-gold mb-3 text-sm font-bold">الفوائد</h4>
            <ul className="grid grid-cols-2 gap-2">
              {data.benefits.map((b, i) => (
                <li key={i} className="text-sm text-gray-300 flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: data.color }} />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
          {data.crystals && (
            <div className="glass-card p-4">
              <h4 className="text-gold mb-3 text-sm font-bold flex items-center gap-2">
                <Gem className="w-4 h-4" /> الأحجار المناسبة
              </h4>
              <div className="flex flex-wrap gap-2">
                {data.crystals.map((c) => (
                  <span key={c} className="tag-chip">{c}</span>
                ))}
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

/* ============================================================
   Soul Contract Card (Tab 4)
   ============================================================ */
function SoulContractCard({
  data,
  index,
  onClick,
}: {
  data: SoulContract;
  index: number;
  onClick: () => void;
}) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -6, scale: 1.02 }}
      onClick={onClick}
      className="group glass-card p-5 text-start relative overflow-hidden w-full"
      
    >
      <div
        className="absolute -inset-1 -z-10 opacity-0 group-hover:opacity-30 blur-2xl transition-opacity duration-500"
        style={{
          background: `radial-gradient(circle at center, ${data.color}, transparent 70%)`,
        }}
      />
      <div
        className="w-14 h-14 rounded-2xl flex items-center justify-center mb-3"
        style={{
          background: `linear-gradient(135deg, ${data.color}40, ${data.color}20)`,
          boxShadow: `0 0 20px ${data.color}40`,
          border: `1px solid ${data.color}50`,
        }}
      >
        <ScrollText className="w-6 h-6 text-white" />
      </div>
      <h3 className="text-lg font-bold text-gold mb-2">{data.arabicName}</h3>
      <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed">{data.description}</p>
      <div className="mt-3 text-[11px] flex items-center gap-1" style={{ color: data.color }}>
        <Lightbulb className="w-3 h-3" />
        <span>الهدف: {data.purpose}</span>
      </div>
    </motion.button>
  );
}

function SoulContractDialog({
  data,
  open,
  onOpenChange,
}: {
  data: SoulContract | null;
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  if (!data) return null;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl bg-[#0f0f1a] border-purple-500/30 text-white modal-scroll max-h-[90vh] overflow-x-hidden overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl text-gold flex items-center gap-2">
            <ScrollText className="w-6 h-6" style={{ color: data.color }} />
            {data.arabicName}
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4" >
          <div className="glass-card p-4">
            <p className="text-gray-300 leading-relaxed text-sm">{data.description}</p>
          </div>
          <div className="glass-card p-4 border-e-2" style={{ borderColor: data.color }}>
            <h4 className="text-gold mb-2 text-sm font-bold">الهدف من العقد</h4>
            <p className="text-gray-200 text-sm leading-relaxed">{data.purpose}</p>
          </div>
          <div className="glass-card p-4">
            <h4 className="text-gold mb-3 text-sm font-bold">العلامات الدالة</h4>
            <ul className="space-y-2">
              {data.signs.map((s, i) => (
                <li key={i} className="text-sm text-gray-300 flex items-start gap-2">
                  <span style={{ color: data.color }}>◆</span>
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="glass-card p-4">
            <h4 className="text-gold mb-3 text-sm font-bold flex items-center gap-2">
              <RefreshCw className="w-4 h-4" /> كيف تحول العقد
            </h4>
            <ul className="space-y-2">
              {data.transform.map((s, i) => (
                <li key={i} className="text-sm text-gray-300 flex items-start gap-2">
                  <ChevronLeft className="w-4 h-4 mt-0.5 flex-shrink-0 rtl:rotate-180" style={{ color: data.color }} />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="glass-card p-4">
            <h4 className="text-gold mb-3 text-sm font-bold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" /> علامات التحرر
            </h4>
            <ul className="space-y-2">
              {data.release.map((s, i) => (
                <li key={i} className="text-sm text-gray-300 flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: data.color }} />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

/* ============================================================
   Tab 1: Understanding Karma
   ============================================================ */
function UnderstandingTab() {
  const [selectedType, setSelectedType] = React.useState<KarmicType | null>(null);
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-gold mb-4 flex items-center gap-2">
          <Scale className="w-6 h-6" /> أنواع الكارما
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {KARMIC_TYPES.map((t, i) => (
            <KarmicTypeCard
              key={t.id}
              data={t}
              index={i}
              onClick={() => setSelectedType(t)}
            />
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-bold text-gold mb-4 flex items-center gap-2">
          <AlertTriangle className="w-6 h-6" /> الديون الكارمية
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {KARMIC_DEBTS.map((d, i) => (
            <KarmicDebtCard key={d.id} data={d} index={i} />
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-bold text-gold mb-4 flex items-center gap-2">
          <BookOpen className="w-6 h-6" /> قوانين الكارما العشرة
        </h2>
        <Accordion type="single" collapsible className="space-y-2">
          {KARMA_LAWS.map((law, i) => (
            <AccordionItem
              key={law.id}
              value={law.id}
              className="glass-card border-white/10 px-4"
            >
              <AccordionTrigger className="text-start hover:no-underline">
                <span className="flex items-center gap-3 text-gold font-bold">
                  <span className="w-7 h-7 rounded-lg flex items-center justify-center text-xs bg-purple-500/20 text-purple-300">
                    {toArabicNumeral(i + 1)}
                  </span>
                  {law.name}
                </span>
              </AccordionTrigger>
              <AccordionContent className="text-gray-300 text-sm leading-relaxed pt-2">
                {law.description}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>

      <KarmicTypeDialog
        data={selectedType}
        open={!!selectedType}
        onOpenChange={(v) => !v && setSelectedType(null)}
      />
    </div>
  );
}

/* ============================================================
   Tab 3: Karma Release Techniques
   ============================================================ */
function ReleaseTab() {
  const [selectedTech, setSelectedTech] = React.useState<KarmaTechnique | null>(null);
  return (
    <div className="space-y-6">
      <div className="glass-card p-4 text-sm text-gray-300 flex items-center gap-2">
        <Wind className="w-5 h-5 text-purple-300 flex-shrink-0" />
        <p>
          خمس تقنيات قوية لتحرير الكارما. اختر ما يناسبك ومارس بانتظام. الصبر والمثابرة مفتاح النجاح.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {KARMA_TECHNIQUES.map((t, i) => (
          <KarmaTechniqueCard
            key={t.id}
            data={t}
            index={i}
            onClick={() => setSelectedTech(t)}
          />
        ))}
      </div>

      <KarmaTechniqueDialog
        data={selectedTech}
        open={!!selectedTech}
        onOpenChange={(v) => !v && setSelectedTech(null)}
      />
    </div>
  );
}

/* ============================================================
   Tab 4: Soul Contracts
   ============================================================ */
function ContractsTab() {
  const [selected, setSelected] = React.useState<SoulContract | null>(null);
  return (
    <div className="space-y-6">
      <div className="glass-card p-4 text-sm text-gray-300 flex items-center gap-2">
        <ScrollText className="w-5 h-5 text-purple-300 flex-shrink-0" />
        <p>
          العقود الروحية اتفاقات بين الأرواح قبل التجسد. خمسة عقود رئيسية تكشف لك سبب علاقاتك. تعلم كيف تحولها وتتحرر منها.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {SOUL_CONTRACTS.map((c, i) => (
          <SoulContractCard
            key={c.id}
            data={c}
            index={i}
            onClick={() => setSelected(c)}
          />
        ))}
      </div>

      <SoulContractDialog
        data={selected}
        open={!!selected}
        onOpenChange={(v) => !v && setSelected(null)}
      />
    </div>
  );
}

/* ============================================================
   MAIN: KarmaSection
   ============================================================ */
export function KarmaSection() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8" >
      <SectionHeader section={sectionMeta}>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs">
          <span className="tag-chip flex items-center gap-1">
            <BookOpen className="w-3 h-3 text-purple-300" /> قانون الكارما
          </span>
          <span className="tag-chip flex items-center gap-1">
            <HelpCircle className="w-3 h-3 text-yellow-300" /> اختبار 15 سؤالا
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Wind className="w-3 h-3 text-pink-300" /> تقنيات التحرر
          </span>
          <span className="tag-chip flex items-center gap-1">
            <ScrollText className="w-3 h-3 text-cyan-300" /> العقود الروحية
          </span>
        </div>
      </SectionHeader>

      <Tabs dir="rtl" defaultValue="understanding" className="w-full">
        <TabsList className="glass-card p-1.5 h-auto flex flex-wrap gap-1 w-full justify-center">
          <TabsTrigger
            value="understanding"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <BookOpen className="w-4 h-4" />
            <span className="hidden sm:inline">فهم الكارما</span>
            <span className="sm:hidden">الفهم</span>
          </TabsTrigger>
          <TabsTrigger
            value="quiz"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <HelpCircle className="w-4 h-4" />
            <span className="hidden sm:inline">اختبار الكارما</span>
            <span className="sm:hidden">الاختبار</span>
          </TabsTrigger>
          <TabsTrigger
            value="release"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Wind className="w-4 h-4" />
            <span className="hidden sm:inline">تحرير الكارما</span>
            <span className="sm:hidden">التحرر</span>
          </TabsTrigger>
          <TabsTrigger
            value="contracts"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <ScrollText className="w-4 h-4" />
            <span className="hidden sm:inline">العقود الروحية</span>
            <span className="sm:hidden">العقود</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="understanding" className="mt-6">
          <UnderstandingTab />
        </TabsContent>
        <TabsContent value="quiz" className="mt-6">
          <KarmaQuizTab />
        </TabsContent>
        <TabsContent value="release" className="mt-6">
          <ReleaseTab />
        </TabsContent>
        <TabsContent value="contracts" className="mt-6">
          <ContractsTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}
