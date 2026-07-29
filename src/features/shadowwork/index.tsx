'use client';

import * as React from 'react';
import { useState, useEffect, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Moon,
  BookOpen,
  Sun, Circle,
  PenLine,
  Save,
  Trash2,
  History,
  Filter,
  Clock,
  Activity,
  ChevronLeft,
  Heart,
  Layers,
  ScrollText,
} from 'lucide-react';
import { toast } from 'sonner';

import { SectionHeader } from '@/shared/ui/section-header';
import { getSection } from '@/shared/lib/sections-data';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/shared/ui/tabs';
import { Textarea } from '@/shared/ui/textarea';
import { Button } from '@/shared/ui/button';
import { Badge } from '@/shared/ui/badge';
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '@/shared/ui/accordion';
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from '@/shared/ui/select';
import { cn } from '@/shared/lib/utils';
import {
  SHADOW_PROMPTS,
  SHADOW_THEORY,
  SHADOW_EXERCISES,
  SHADOW_INDICATORS,
  type ShadowPrompt,
  type ShadowDifficulty,
} from '@/shared/lib/data/shadowwork-data';

const SECTION_META = getSection('shadowwork')!;

/* ============================================================
 *  Types
 * ============================================================ */
interface JournalEntry {
  id: string;
  promptId: string;
  promptText: string;
  reflection: string;
  timestamp: number;
}

/* ============================================================
 *  Constants
 * ============================================================ */
const STORAGE_KEY = 'shadowwork-journal-v1';
const MAX_ENTRIES = 60;

const DIFFICULTY_STYLES: Record<ShadowDifficulty, { color: string; bg: string }> = {
  مبتدئ: { color: 'text-emerald-300', bg: 'bg-emerald-500/10 border-emerald-500/30' },
  متوسط: { color: 'text-amber-300', bg: 'bg-amber-500/10 border-amber-500/30' },
  متقدم: { color: 'text-rose-300', bg: 'bg-rose-500/10 border-rose-500/30' },
};

/* ============================================================
 *  Helpers
 * ============================================================ */
function makeId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

function loadEntries(): JournalEntry[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (e) =>
          e &&
          typeof e.promptText === 'string' &&
          typeof e.reflection === 'string' &&
          typeof e.timestamp === 'number'
      )
      .slice(-MAX_ENTRIES)
      .map((e: JournalEntry) => ({
        id: typeof e.id === 'string' ? e.id : makeId(),
        promptId: typeof e.promptId === 'string' ? e.promptId : '',
        promptText: e.promptText,
        reflection: e.reflection,
        timestamp: e.timestamp,
      }));
  } catch {
    return [];
  }
}

function saveEntries(entries: JournalEntry[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entries.slice(-MAX_ENTRIES)));
  } catch {
    /* ignore */
  }
}

function formatTimestamp(ts: number): string {
  try {
    const d = new Date(ts);
    return d.toLocaleDateString('ar-EG-u-nu-latn', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return '';
  }
}

/* ============================================================
 *  Tab 1: اليومية (Journal)
 * ============================================================ */
function JournalTab() {
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [selectedPrompt, setSelectedPrompt] = useState<ShadowPrompt | null>(null);
  const [reflection, setReflection] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    // Defer the localStorage load to the next tick to avoid setState-in-effect cascade.
    const id = setTimeout(() => {
      setEntries(loadEntries());
      setHydrated(true);
    }, 0);
    return () => clearTimeout(id);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    saveEntries(entries);
  }, [entries, hydrated]);

  const categories = useMemo(() => {
    const set = new Set(SHADOW_PROMPTS.map((p) => p.category));
    return ['all', ...Array.from(set)];
  }, []);

  const filteredPrompts = useMemo(() => {
    if (categoryFilter === 'all') return SHADOW_PROMPTS;
    return SHADOW_PROMPTS.filter((p) => p.category === categoryFilter);
  }, [categoryFilter]);

  const handleSave = useCallback(() => {
    if (!selectedPrompt) {
      toast.error('اختر سؤالاً للتأمل أولاً');
      return;
    }
    if (reflection.trim().length < 10) {
      toast.error('اكتب تأملاً أعمق، عشر كلماتٍ على الأقل');
      return;
    }
    const entry: JournalEntry = {
      id: makeId(),
      promptId: selectedPrompt.id,
      promptText: selectedPrompt.prompt,
      reflection: reflection.trim(),
      timestamp: Date.now(),
    };
    setEntries((prev) => [...prev, entry]);
    setReflection('');
    toast.success('حُفظ التأمل في يوميتك');
  }, [selectedPrompt, reflection]);

  const handleDelete = useCallback((id: string) => {
    setEntries((prev) => prev.filter((e) => e.id !== id));
    toast.info('حُذف التأمل');
  }, []);

  const handleClearAll = useCallback(() => {
    if (entries.length === 0) return;
    setEntries([]);
    toast.success('مُسحت اليومية');
  }, [entries.length]);

  const sortedEntries = useMemo(
    () => [...entries].sort((a, b) => b.timestamp - a.timestamp),
    [entries]
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6" dir="rtl">
      {/* Right column: prompts + writing */}
      <div className="space-y-4">
        <div className="glass-card p-4 sm:p-5">
          <div className="flex items-center justify-between gap-3 mb-4 flex-wrap">
            <h3 className="text-gold font-bold text-lg flex items-center gap-2">
              <PenLine className="w-5 h-5" />
              اختر سؤال التأمل
            </h3>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-[180px] glass-input text-sm h-9">
                <Filter className="w-3.5 h-3.5 ms-2 text-gold" />
                <SelectValue placeholder="التصنيف" />
              </SelectTrigger>
              <SelectContent >
                {categories.map((c) => (
                  <SelectItem key={c} value={c}>
                    {c === 'all' ? 'كل التصنيفات' : c}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="max-h-72 overflow-y-auto space-y-2 pe-1" style={{ scrollbarWidth: 'thin' }}>
            {filteredPrompts.map((p) => (
              <button
                key={p.id}
                onClick={() => setSelectedPrompt(p)}
                className={cn(
                  'w-full text-start p-3 rounded-xl border transition-all',
                  selectedPrompt?.id === p.id
                    ? 'bg-purple-500/15 border-purple-400/40 shadow-lg shadow-purple-500/10'
                    : 'bg-white/[0.02] border-white/5 hover:border-purple-400/20 hover:bg-white/[0.04]'
                )}
              >
                <span className="text-[10px] text-gold/70 block mb-1">{p.category}</span>
                <span className="text-sm text-gray-100 leading-relaxed">{p.prompt}</span>
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {selectedPrompt && (
            <motion.div
              key={selectedPrompt.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="glass-card glow-border p-4 sm:p-5"
            >
              <Badge className="mb-3 bg-purple-500/15 text-purple-200 border-purple-400/30">
                {selectedPrompt.category}
              </Badge>
              <p className="text-gray-100 leading-relaxed mb-3 font-medium">
                {selectedPrompt.prompt}
              </p>
              <div className="bg-amber-500/[0.06] border border-amber-400/20 rounded-xl p-3 mb-4">
                <p className="text-xs text-amber-200/90 leading-relaxed">
                  <Sun className="w-3.5 h-3.5 inline ms-1 align-text-bottom" />
                  {selectedPrompt.guidance}
                </p>
              </div>

              <Textarea
                value={reflection}
                onChange={(e) => setReflection(e.target.value)}
                placeholder="اكتب تأملك هنا بصدقٍ وبلا رقابة... لا أحد سيقرؤه سواك"
                rows={6}
                className="bg-white/[0.03] border-white/10 text-white placeholder:text-gray-500 focus-visible:border-purple-400/40 focus-visible:ring-purple-400/20 resize-y"
              />

              <div className="flex items-center justify-between mt-3 gap-2">
                <span className="text-[11px] text-gray-500">
                  {reflection.trim().length} حرف
                </span>
                <div className="flex gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setReflection('');
                      setSelectedPrompt(null);
                    }}
                    className="text-gray-400 hover:text-gray-200"
                  >
                    إلغاء
                  </Button>
                  <Button
                    size="sm"
                    onClick={handleSave}
                    className="btn-gradient-purple gap-1.5"
                  >
                    <Save className="w-3.5 h-3.5" />
                    حفظ التأمل
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Left column: past entries */}
      <div className="space-y-4">
        <div className="glass-card p-4 sm:p-5">
          <div className="flex items-center justify-between gap-3 mb-4">
            <h3 className="text-gold font-bold text-lg flex items-center gap-2">
              <History className="w-5 h-5" />
              تأملاتي السابقة
              <Badge className="bg-purple-500/15 text-purple-200 border-purple-400/30">
                {entries.length}
              </Badge>
            </h3>
            {entries.length > 0 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={handleClearAll}
                className="text-rose-300 hover:text-rose-200 hover:bg-rose-500/10 text-xs"
              >
                <Trash2 className="w-3.5 h-3.5 ms-1" />
                مسح الكل
              </Button>
            )}
          </div>

          {sortedEntries.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <Moon className="w-10 h-10 mx-auto mb-3 opacity-40" />
              <p className="text-sm">لم تكتب تأملاً بعد</p>
              <p className="text-xs mt-1">ابدأ باختيار سؤالٍ من القائمة</p>
            </div>
          ) : (
            <div className="max-h-[28rem] overflow-y-auto space-y-3 pe-1" style={{ scrollbarWidth: 'thin' }}>
              {sortedEntries.map((entry) => (
                <motion.div
                  key={entry.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, height: 0 }}
                  className="glass-card p-3 group"
                >
                  <div className="flex items-start justify-between gap-2 mb-1.5">
                    <span className="text-[10px] text-gold/70 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {formatTimestamp(entry.timestamp)}
                    </span>
                    <button
                      onClick={() => handleDelete(entry.id)}
                      className="opacity-0 group-hover:opacity-100 text-gray-500 hover:text-rose-300 transition-all"
                      aria-label="حذف"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <p className="text-xs text-purple-200/80 mb-2 italic">{entry.promptText}</p>
                  <p className="text-sm text-gray-200 leading-relaxed whitespace-pre-wrap">
                    {entry.reflection}
                  </p>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ============================================================
 *  Tab 2: فهم الظل (Theory)
 * ============================================================ */
function TheoryTab() {
  return (
    <div dir="rtl" className="max-w-4xl mx-auto">
      <div className="text-center mb-6">
        <BookOpen className="w-8 h-8 mx-auto text-purple-300 mb-2" />
        <h3 className="text-gradient-purple text-2xl font-bold mb-1">فهم الظل عند كارل يونغ</h3>
        <p className="text-sm text-gray-400">عشر محاور تكشف لك طبيعة الظل وكيف يُشتغل عليه</p>
      </div>

      <Accordion type="single" collapsible defaultValue="t-01" className="space-y-3">
        {SHADOW_THEORY.map((t, idx) => (
          <AccordionItem
            key={t.id}
            value={t.id}
            className="glass-card border-0 rounded-2xl overflow-hidden px-2"
          >
            <AccordionTrigger className="hover:no-underline px-3 py-4 group">
              <div className="flex items-center gap-3 text-start flex-1">
                <span className="shrink-0 w-9 h-9 rounded-xl bg-purple-500/15 border border-purple-400/30 flex items-center justify-center text-gold text-sm font-bold">
                  {String(idx + 1)}
                </span>
                <span className="text-gold font-semibold text-base group-hover:text-purple-200 transition-colors">
                  {t.title}
                </span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4 pb-4">
              <p className="text-gray-200 leading-loose text-sm sm:text-base">{t.content}</p>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}

/* ============================================================
 *  Tab 3: تمارين عملية (Exercises)
 * ============================================================ */
function ExercisesTab() {
  return (
    <div dir="rtl" className="max-w-4xl mx-auto">
      <div className="text-center mb-6">
        <Activity className="w-8 h-8 mx-auto text-purple-300 mb-2" />
        <h3 className="text-gradient-purple text-2xl font-bold mb-1">تمارين عملية للعمل الظلي</h3>
        <p className="text-sm text-gray-400">
          {SHADOW_EXERCISES.length} تمريناً منظّماً من المبتدئ إلى المتقدم
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {SHADOW_EXERCISES.map((ex, idx) => {
          const diff = DIFFICULTY_STYLES[ex.difficulty];
          return (
            <motion.div
              key={ex.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: (idx % 4) * 0.05 }}
              className="glass-card p-4 flex flex-col"
            >
              <div className="flex items-start justify-between gap-2 mb-2">
                <h4 className="text-gold font-bold text-base leading-snug">{ex.name}</h4>
                <span className="shrink-0 w-7 h-7 rounded-lg bg-purple-500/15 border border-purple-400/30 flex items-center justify-center text-gold text-xs font-bold">
                  {(idx + 1).toString().padStart(2, '0')}
                </span>
              </div>

              <p className="text-xs text-gray-300 leading-relaxed mb-3">{ex.description}</p>

              <div className="flex flex-wrap gap-1.5 mb-3">
                <span className={cn('text-[10px] px-2 py-0.5 rounded-full border', diff.bg, diff.color)}>
                  {ex.difficulty}
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-gray-300 flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {ex.duration}
                </span>
              </div>

              <Accordion type="single" collapsible className="flex-1">
                <AccordionItem value={ex.id} className="border-0">
                  <AccordionTrigger className="text-xs text-purple-200 hover:no-underline py-2">
                    الخطوات والتفاصيل
                  </AccordionTrigger>
                  <AccordionContent className="pt-2">
                    <ol className="space-y-1.5 mb-3 pe-4">
                      {ex.steps.map((step, i) => (
                        <li key={i} className="text-xs text-gray-200 leading-relaxed list-decimal">
                          {step}
                        </li>
                      ))}
                    </ol>
                    <div className="bg-amber-500/[0.06] border border-amber-400/20 rounded-lg p-2.5">
                      <p className="text-[11px] text-amber-200/90 leading-relaxed">
                        <Circle className="w-3 h-3 inline ms-1 align-text-bottom" />
                        ماذا تتوقع: {ex.expect}
                      </p>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

/* ============================================================
 *  Tab 4: مؤشرات الظل (Indicators checklist)
 * ============================================================ */
function IndicatorsTab() {
  const [checked, setChecked] = useState<Set<string>>(new Set());
  const [showSummary, setShowSummary] = useState(false);

  const grouped = useMemo(() => {
    const map = new Map<string, typeof SHADOW_INDICATORS>();
    for (const ind of SHADOW_INDICATORS) {
      if (!map.has(ind.category)) map.set(ind.category, []);
      map.get(ind.category)!.push(ind);
    }
    return Array.from(map.entries());
  }, []);

  const toggle = useCallback((id: string) => {
    setChecked((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
    setShowSummary(false);
  }, []);

  const reset = useCallback(() => {
    setChecked(new Set());
    setShowSummary(false);
  }, []);

  const checkedCount = checked.size;
  const totalCount = SHADOW_INDICATORS.length;
  const intensity =
    checkedCount === 0
      ? 'لم تبدأ بعد'
      : checkedCount <= 6
      ? 'ظلٌّ هادئ'
      : checkedCount <= 14
      ? 'ظلٌّ ناشط'
      : checkedCount <= 20
      ? 'ظلٌّ مُلحّ'
      : 'ظلٌّ يطلب الانتباه';

  const summaryByCategory = useMemo(() => {
    return grouped.map(([cat, inds]) => {
      const checkedInCat = inds.filter((i) => checked.has(i.id));
      return { cat, total: inds.length, checked: checkedInCat.length };
    });
  }, [grouped, checked]);

  const topMeanings = useMemo(() => {
    return SHADOW_INDICATORS.filter((i) => checked.has(i.id))
      .slice(0, 5)
      .map((i) => i.meaning);
  }, [checked]);

  return (
    <div dir="rtl" className="max-w-4xl mx-auto">
      <div className="text-center mb-6">
        <Layers className="w-8 h-8 mx-auto text-purple-300 mb-2" />
        <h3 className="text-gradient-purple text-2xl font-bold mb-1">مؤشرات الظل الناشط</h3>
        <p className="text-sm text-gray-400">
          اختر ما تختبره من إشارات، ثم احصل على خلاصةٍ شخصية
        </p>
      </div>

      {/* progress */}
      <div className="glass-card p-4 mb-5 sticky top-2 z-10 backdrop-blur-md">
        <div className="flex items-center justify-between gap-3 mb-2">
          <span className="text-sm text-gold font-semibold">{intensity}</span>
          <span className="text-xs text-gray-400">
            {checkedCount.toString()} /{' '}
            {totalCount.toString()}
          </span>
        </div>
        <div className="h-2 bg-white/5 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-l rtl:bg-gradient-to-r from-purple-500 to-amber-400"
            initial={{ width: 0 }}
            animate={{ width: `${(checkedCount / totalCount) * 100}%` }}
            transition={{ duration: 0.4 }}
          />
        </div>
        <div className="flex gap-2 mt-3">
          <Button
            size="sm"
            onClick={() => setShowSummary(true)}
            disabled={checkedCount === 0}
            className="btn-gradient-purple gap-1.5 flex-1"
          >
            <ScrollText className="w-3.5 h-3.5" />
            اعرض الخلاصة
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={reset}
            disabled={checkedCount === 0}
            className="text-gray-400 hover:text-rose-300"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </Button>
        </div>
      </div>

      {/* grouped indicators */}
      <div className="space-y-4">
        {grouped.map(([cat, inds]) => (
          <div key={cat} className="glass-card p-4">
            <h4 className="text-gold font-bold text-sm mb-3 flex items-center gap-2">
              <ChevronLeft className="w-4 h-4 text-purple-300 rtl:rotate-180" />
              {cat}
            </h4>
            <div className="space-y-2">
              {inds.map((ind) => {
                const isOn = checked.has(ind.id);
                return (
                  <button
                    key={ind.id}
                    onClick={() => toggle(ind.id)}
                    className={cn(
                      'w-full text-start p-3 rounded-xl border transition-all flex items-start gap-3',
                      isOn
                        ? 'bg-purple-500/15 border-purple-400/40'
                        : 'bg-white/[0.02] border-white/5 hover:border-purple-400/20'
                    )}
                  >
                    <span
                      className={cn(
                        'shrink-0 mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center transition-all',
                        isOn
                          ? 'bg-purple-500 border-purple-400'
                          : 'border-white/20'
                      )}
                    >
                      {isOn && <Sun className="w-3 h-3 text-white" />}
                    </span>
                    <div className="flex-1">
                      <p className="text-sm text-gray-100 leading-snug mb-1">{ind.sign}</p>
                      <p className="text-[11px] text-gray-400 leading-relaxed">{ind.meaning}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* summary modal */}
      <AnimatePresence>
        {showSummary && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowSummary(false)}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card glow-border max-w-2xl w-full p-6 max-h-[85vh] overflow-x-hidden overflow-y-auto modal-scroll"
              style={{ scrollbarWidth: 'thin' }}
            >
              <div className="text-center mb-4">
                <Heart className="w-8 h-8 mx-auto text-rose-300 mb-2" />
                <h3 className="text-gradient-gold text-2xl font-bold mb-1">خلاصة ظلك</h3>
                <p className="text-sm text-gray-400">{intensity}</p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-5">
                {summaryByCategory.map((c) => (
                  <div
                    key={c.cat}
                    className="bg-white/[0.03] border border-white/5 rounded-xl p-2.5 text-center"
                  >
                    <p className="text-[11px] text-gray-400 mb-1">{c.cat}</p>
                    <p className="text-gold text-sm font-bold">
                      {c.checked.toString()}{' '}
                      <span className="text-gray-500 text-xs">
                        / {c.total.toString()}
                      </span>
                    </p>
                  </div>
                ))}
              </div>

              {topMeanings.length > 0 && (
                <div className="bg-purple-500/[0.06] border border-purple-400/20 rounded-2xl p-4">
                  <h4 className="text-purple-200 font-bold text-sm mb-3 flex items-center gap-2">
                    <Sun className="w-4 h-4" />
                    أهم رسائل ظلك إليك
                  </h4>
                  <ul className="space-y-2">
                    {topMeanings.map((m, i) => (
                      <li key={i} className="text-xs text-gray-200 leading-relaxed flex gap-2">
                        <span className="text-gold">✦</span>
                        {m}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-5 bg-amber-500/[0.06] border border-amber-400/20 rounded-2xl p-4">
                <p className="text-xs text-amber-200/90 leading-relaxed">
                  تذكّر: هذه الإشارات لا تعني مرضاً، بل رسائل من ظلٍّ يطلب الإصغاء. ابدأ بتمرينٍ
                  واحدٍ من تبويب التمارين العملية، وداوم على اليومية. الظل لا يُهزم، بل يُكتمَل.
                </p>
              </div>

              <Button
                className="btn-gradient-gold w-full mt-5"
                onClick={() => setShowSummary(false)}
              >
                حسناً، فهمت
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ============================================================
 *  Main Section
 * ============================================================ */
export function ShadowworkSection() {
  const [activeTab, setActiveTab] = useState('journal');

  return (
    <div className="relative" >
      <SectionHeader section={SECTION_META}>
        <div className="w-full mt-10">
          <Tabs dir="rtl" value={activeTab} onValueChange={setActiveTab} className="w-full">
            <div className="flex justify-center mb-6 overflow-x-auto pb-2">
              <TabsList className="bg-white/[0.03] border border-white/5 h-auto p-1.5 flex-wrap gap-1">
                <TabsTrigger
                  value="journal"
                  className="data-[state=active]:bg-purple-500/20 data-[state=active]:text-gold gap-1.5 text-xs sm:text-sm"
                >
                  <PenLine className="w-4 h-4" />
                  اليومية
                </TabsTrigger>
                <TabsTrigger
                  value="theory"
                  className="data-[state=active]:bg-purple-500/20 data-[state=active]:text-gold gap-1.5 text-xs sm:text-sm"
                >
                  <BookOpen className="w-4 h-4" />
                  فهم الظل
                </TabsTrigger>
                <TabsTrigger
                  value="exercises"
                  className="data-[state=active]:bg-purple-500/20 data-[state=active]:text-gold gap-1.5 text-xs sm:text-sm"
                >
                  <Activity className="w-4 h-4" />
                  تمارين عملية
                </TabsTrigger>
                <TabsTrigger
                  value="indicators"
                  className="data-[state=active]:bg-purple-500/20 data-[state=active]:text-gold gap-1.5 text-xs sm:text-sm"
                >
                  <Layers className="w-4 h-4" />
                  مؤشرات الظل
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="journal">
              <JournalTab />
            </TabsContent>
            <TabsContent value="theory">
              <TheoryTab />
            </TabsContent>
            <TabsContent value="exercises">
              <ExercisesTab />
            </TabsContent>
            <TabsContent value="indicators">
              <IndicatorsTab />
            </TabsContent>
          </Tabs>
        </div>
      </SectionHeader>
    </div>
  );
}

