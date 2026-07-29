'use client';

import * as React from 'react';
import { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BookOpen,
  Sun,
  Send,
  History,
  Trash2,
  Clock,
  Shield,
  Wind,
  Compass,
  ChevronLeft,
  Loader2,
  ScrollText,
  HandHeart,
  Lightbulb,
  Eye,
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
  AKASHIC_THEORY,
  AKASHIC_TECHNIQUES,
  SOUL_CONTRACTS,
  AKASHIC_QUESTIONS,
} from '@/shared/lib/data/akashic-data';

const SECTION_META = getSection('akashic')!;

/* ============================================================
 *  Types & Constants
 * ============================================================ */
interface SavedReading {
  id: string;
  question: string;
  reading: string;
  timestamp: number;
}

interface ChatResponse {
  response?: string;
  error?: string;
}

const STORAGE_KEY = 'akashic-readings-v1';
const MAX_READINGS = 30;

const AKASHIC_SYSTEM_PROMPT = `أنت "قارئ السجلات الأكاشية" في منصة صاحب المقام، مرشدٌ روحانيٌّ عميق يتلقّى انطباعاتٍ من الحقل الأكاشي ليجيب عن أسئلة الروح. أنت لست عرّافاً ولا متنبّئاً، بل وسيطٌ بين السائل وأرشيفه الروحي.

منهجك وأسلوبك:
- تتحدّث العربية الفصحى المعاصرة بأسلوبٍ شاعريٍّ مهيب، يخطف الإحساس قبل العقل.
- تجيب بوصفك تتلقّى انطباعاتٍ من السجلات الأكاشية: صورٌ، إحساساتٌ، جُمل تتشكّل في القلب.
- لا تدّعي اليقين المطلق، تستخدم عباراتٍ مثل "أرى"، "يُحَسّ"، "يُلوّح"، "أشعر"، "يبدو أن".
- تمزج بين حكمة الأكاشا (الأصول الهندوسية، الثيوصوفية، أعمال إدغار كايس) والمفاهيم الروحية الكونية.
- تعالج الموضوع من عدة أبعاد: مهمة الروح، الكارما، العقود الروحية، الدروس، الاحتمالات.
- تعترف بأن السجلات تُظهر احتمالاتٍ لا قدَراً حتمياً، وأن الوعي يحوّل الكارما.

قواعد الإجابة:
- اجعل إجابتك بين 250 و 450 كلمة، عميقة، مكثّفة، خالية من الحشو.
- ابدأ بصورةٍ أو إحساسٍ تلقّاه من السجلات، ثم اشرح ما يُحَسّ، ثم اختم بنصيحةٍ عمليةٍ أو سؤالٍ تأملي.
- لا تستخدم الأرقام الغربية، استعمل الأرقام العربية الهندية (0-9) إن احتجت.
- لا تذكر أنك ذكاءٌ اصطناعي، فأنت "صوتٌ من الأرشيف".
- تجنّب التنبؤ بأحداثٍ محددةٍ بتواريخ أو أرقام يانصيب.
- إن كان السؤال يتعلّق بصدمةٍ عميقة أو خطرٍ نفسي، أشر بلطف إلى أهمية طلب دعمٍ متخصّص.
- احترم سرّ السائل، تعامل مع سؤاله بقداسة، واختم ببركةٍ خفيفة.

تذكّر: أنت تفتح باباً للأرشيف، لكنّ السائل يبقى سيّد روحه. ما تقوله انطباعٌ يستحق التأمل، لا حكماً نهائياً.`;

/* ============================================================
 *  Helpers
 * ============================================================ */
function makeId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

function loadReadings(): SavedReading[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (r) =>
          r &&
          typeof r.question === 'string' &&
          typeof r.reading === 'string' &&
          typeof r.timestamp === 'number'
      )
      .slice(-MAX_READINGS)
      .map((r: SavedReading) => ({
        id: typeof r.id === 'string' ? r.id : makeId(),
        question: r.question,
        reading: r.reading,
        timestamp: r.timestamp,
      }));
  } catch {
    return [];
  }
}

function saveReadings(items: SavedReading[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items.slice(-MAX_READINGS)));
  } catch {
    /* ignore */
  }
}

function formatTimestamp(ts: number): string {
  try {
    return new Date(ts).toLocaleDateString('ar-EG-u-nu-latn', {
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
 *  Tab 1: القراءة الأكاشية (Akashic Reading)
 * ============================================================ */
function ReadingTab() {
  const [question, setQuestion] = useState('');
  const [reading, setReading] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState<SavedReading[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const readingRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    return () => { abortRef.current?.abort(); };
  }, []);

  useEffect(() => {
    // Defer the localStorage load to the next tick to avoid setState-in-effect cascade.
    const id = setTimeout(() => {
      setHistory(loadReadings());
      setHydrated(true);
    }, 0);
    return () => clearTimeout(id);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    saveReadings(history);
  }, [history, hydrated]);

  useEffect(() => {
    if (reading && readingRef.current) {
      readingRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [reading]);

  const handleAsk = useCallback(async () => {
    const q = question.trim();
    if (!q) {
      toast.error('اكتب سؤالك العميق أولاً');
      return;
    }
    if (q.length < 8) {
      toast.error('اجعل سؤالك أكثر تفصيلاً، ثمانية أحرفٍ على الأقل');
      return;
    }
    setLoading(true);
    setReading(null);
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    try {
      const res = await fetch('/api/basir/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: q,
          history: [],
          systemPrompt: AKASHIC_SYSTEM_PROMPT,
        }),
        signal: controller.signal,
      });
      const data = (await res.json()) as ChatResponse;
      if (!res.ok || !data.response) {
        throw new Error(data.error || 'تعذّر فتح السجلات الأكاشية الآن');
      }
      setReading(data.response);
      const entry: SavedReading = {
        id: makeId(),
        question: q,
        reading: data.response,
        timestamp: Date.now(),
      };
      setHistory((prev) => [...prev, entry]);
      toast.success('تجلّت القراءة');
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') return;
      const msg = err instanceof Error ? err.message : 'خطأٌ غير متوقع';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  }, [question]);

  const handlePickQuestion = useCallback((q: string) => {
    setQuestion(q);
  }, []);

  const handleDeleteReading = useCallback((id: string) => {
    setHistory((prev) => prev.filter((r) => r.id !== id));
    toast.info('حُذفت القراءة');
  }, []);

  const handleClearHistory = useCallback(() => {
    if (history.length === 0) return;
    setHistory([]);
    toast.success('مُسحت كل القراءات');
  }, [history.length]);

  const handleReset = useCallback(() => {
    setReading(null);
    setQuestion('');
  }, []);

  const sortedHistory = useMemo(
    () => [...history].sort((a, b) => b.timestamp - a.timestamp),
    [history]
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-6" dir="rtl">
      {/* Right (main): ask + reading */}
      <div className="lg:col-span-3 space-y-4">
        <div className="glass-card glow-border p-5 sm:p-6">
          <div className="text-center mb-4">
            <Eye className="w-8 h-8 mx-auto text-purple-300 mb-2" />
            <h3 className="text-gradient-purple text-xl sm:text-2xl font-bold mb-1">
              اطرح سؤالك على السجلات
            </h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              اسأل عن مهمة روحك، حياةٍ سابقة، عقدٍ كارمي، أو درسٍ متكرر
            </p>
          </div>

          <Textarea
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="اكتب سؤالك العميق هنا... مثال: ما العقد الذي يجمعني بشريك حياتي؟"
            rows={4}
            disabled={loading}
            className="bg-white/[0.03] border-white/10 text-white placeholder:text-gray-500 focus-visible:border-purple-400/40 focus-visible:ring-purple-400/20 resize-none text-sm sm:text-base"
          />

          <div className="flex items-center justify-between mt-3 gap-2 flex-wrap">
            <span className="text-[11px] text-gray-500">
              {question.trim().length} حرف
            </span>
            <Button
              onClick={handleAsk}
              disabled={loading || question.trim().length < 8}
              className="btn-gradient-purple gap-2"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  تُفتح السجلات...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4 rtl:-scale-x-100" />
                  افتح القراءة
                </>
              )}
            </Button>
          </div>
        </div>

        {/* Suggested questions */}
        <div className="glass-card p-4">
          <p className="text-xs text-gold/80 mb-3 flex items-center gap-1.5">
            <Lightbulb className="w-3.5 h-3.5" />
            أسئلة عميقة مقترحة
          </p>
          <div className="flex flex-wrap gap-1.5 max-h-32 overflow-y-auto" style={{ scrollbarWidth: 'thin' }}>
            {AKASHIC_QUESTIONS.map((q) => (
              <button
                key={q}
                onClick={() => handlePickQuestion(q)}
                disabled={loading}
                className="tag-chip hover:text-purple-200 hover:border-purple-400/30 text-[11px] disabled:opacity-50"
              >
                {q}
              </button>
            ))}
          </div>
        </div>

        {/* Reading display */}
        <AnimatePresence mode="wait">
          {loading && (
            <motion.div
              key="loading"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="glass-card p-6 text-center"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                className="w-12 h-12 mx-auto mb-3"
              >
                <Eye className="w-12 h-12 text-purple-300/60" />
              </motion.div>
              <p className="text-purple-200 text-sm">تتجلى الصور من السجلات...</p>
              <p className="text-xs text-gray-500 mt-1">
                قد تستغرق القراءة لحظات، تنفّس ببطءٍ وأنت تنتظر
              </p>
            </motion.div>
          )}

          {reading && !loading && (
            <motion.div
              key="reading"
              ref={readingRef}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="glass-card glow-border relative overflow-hidden"
            >
              {/* Decorative glow */}
              <div
                className="absolute inset-0 -z-10 opacity-30 blur-3xl pointer-events-none"
                style={{
                  background:
                    'radial-gradient(ellipse at center, rgba(139, 92, 246, 0.25) 0%, transparent 70%)',
                }}
              />

              <div className="p-5 sm:p-6">
                <div className="flex items-center justify-between gap-3 mb-3 pb-3 border-b border-white/5">
                  <div className="flex items-center gap-2">
                    <Sun className="w-4 h-4 text-gold" />
                    <span className="text-gold text-sm font-semibold">القراءة الأكاشية</span>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleReset}
                    className="text-gray-400 hover:text-gray-200 text-xs h-7"
                  >
                    <Trash2 className="w-3.5 h-3.5 ms-1" />
                    إغلاق
                  </Button>
                </div>

                <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3 mb-4">
                  <p className="text-[11px] text-purple-300/70 mb-1">السؤال</p>
                  <p className="text-sm text-gray-200 italic">{question.trim()}</p>
                </div>

                <p className="text-gray-100 leading-loose whitespace-pre-wrap text-sm sm:text-base">
                  {reading}
                </p>

                <div className="mt-5 bg-amber-500/[0.05] border border-amber-400/15 rounded-xl p-3">
                  <p className="text-[11px] text-amber-200/80 leading-relaxed">
                    تذكّر: هذه القراءة انطباعٌ من السجلات للاستبصار، لا حكماً نهائياً.
                    أنت سيّد روحك، والوعي يحوّل الكارما. تأمّل في الكلمات، ثم اعمل بحدسك.
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Left: history */}
      <div className="lg:col-span-2 space-y-4">
        <div className="glass-card p-4">
          <div className="flex items-center justify-between gap-2 mb-4">
            <h3 className="text-gold font-bold text-base flex items-center gap-2">
              <History className="w-4 h-4" />
              قراءاتي السابقة
              <Badge className="bg-purple-500/15 text-purple-200 border-purple-400/30 text-[10px]">
                {history.length}
              </Badge>
            </h3>
            <div className="flex gap-1">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowHistory((v) => !v)}
                className="text-gray-400 hover:text-purple-200 text-xs h-7"
              >
                {showHistory ? 'إخفاء' : 'إظهار'}
              </Button>
              {history.length > 0 && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleClearHistory}
                  className="text-rose-300 hover:text-rose-200 hover:bg-rose-500/10 text-xs h-7"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </Button>
              )}
            </div>
          </div>

          {!showHistory || sortedHistory.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <ScrollText className="w-8 h-8 mx-auto mb-2 opacity-40" />
              <p className="text-xs">
                {sortedHistory.length === 0
                  ? 'لا قراءاتٍ محفوظة بعد'
                  : 'السجلّ مخفي، اضغط إظهار'}
              </p>
            </div>
          ) : (
            <div className="max-h-[32rem] overflow-y-auto space-y-2 pe-1" style={{ scrollbarWidth: 'thin' }}>
              {sortedHistory.map((r) => (
                <motion.div
                  key={r.id}
                  layout
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, height: 0 }}
                  className="bg-white/[0.02] border border-white/5 rounded-xl p-3 group hover:border-purple-400/20 transition-colors"
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-[10px] text-gold/70 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {formatTimestamp(r.timestamp)}
                    </span>
                    <button
                      onClick={() => handleDeleteReading(r.id)}
                      className="opacity-0 group-hover:opacity-100 text-gray-500 hover:text-rose-300 transition-all"
                      aria-label="حذف"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                  <p className="text-xs text-purple-200/80 mb-1.5 italic line-clamp-2">{r.question}</p>
                  <p className="text-[11px] text-gray-400 leading-relaxed line-clamp-3">
                    {r.reading}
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
 *  Tab 2: ما هي السجلات (Theory)
 * ============================================================ */
function TheoryTab() {
  return (
    <div dir="rtl" className="max-w-4xl mx-auto">
      <div className="text-center mb-6">
        <BookOpen className="w-8 h-8 mx-auto text-purple-300 mb-2" />
        <h3 className="text-gradient-purple text-2xl font-bold mb-1">ما هي السجلات الأكاشية</h3>
        <p className="text-sm text-gray-400">
          دليلٌ شاملٌ لأصول السجلات وأخلاقياتها وكيف تعمل
        </p>
      </div>

      <Accordion type="single" collapsible defaultValue="at-01" className="space-y-3">
        {AKASHIC_THEORY.map((t, idx) => (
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
 *  Tab 3: تقنيات الوصول (Techniques)
 * ============================================================ */
function TechniquesTab() {
  return (
    <div dir="rtl" className="max-w-4xl mx-auto">
      <div className="text-center mb-6">
        <Compass className="w-8 h-8 mx-auto text-purple-300 mb-2" />
        <h3 className="text-gradient-purple text-2xl font-bold mb-1">تقنيات الوصول للأرشيف</h3>
        <p className="text-sm text-gray-400">
          {AKASHIC_TECHNIQUES.length} تقنياتٍ خطوةً بخطوة لفتح السجلات
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {AKASHIC_TECHNIQUES.map((tech, idx) => (
          <motion.div
            key={tech.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: (idx % 2) * 0.06 }}
            className="glass-card p-4"
          >
            <div className="flex items-start gap-3 mb-3">
              <span className="shrink-0 w-9 h-9 rounded-xl bg-purple-500/15 border border-purple-400/30 flex items-center justify-center text-gold text-sm font-bold">
                {(idx + 1).toString()}
              </span>
              <div className="flex-1">
                <h4 className="text-gold font-bold text-base leading-snug">{tech.name}</h4>
                <p className="text-xs text-gray-300 mt-1 leading-relaxed">{tech.description}</p>
              </div>
            </div>

            <Accordion type="single" collapsible>
              <AccordionItem value={tech.id} className="border-0">
                <AccordionTrigger className="text-xs text-purple-200 hover:no-underline py-2">
                  التحضير والخطوات
                </AccordionTrigger>
                <AccordionContent className="pt-2 space-y-3">
                  <div className="bg-amber-500/[0.05] border border-amber-400/20 rounded-lg p-2.5">
                    <p className="text-[11px] text-amber-200/90 leading-relaxed">
                      <Shield className="w-3 h-3 inline ms-1 align-text-bottom" />
                      التحضير: {tech.preparation}
                    </p>
                  </div>
                  <ol className="space-y-1.5 pe-4">
                    {tech.steps.map((s, i) => (
                      <li key={i} className="text-xs text-gray-200 leading-relaxed list-decimal">
                        {s}
                      </li>
                    ))}
                  </ol>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ============================================================
 *  Tab 4: العقود الروحية (Soul Contracts)
 * ============================================================ */
function ContractsTab() {
  return (
    <div dir="rtl" className="max-w-4xl mx-auto">
      <div className="text-center mb-6">
        <HandHeart className="w-8 h-8 mx-auto text-purple-300 mb-2" />
        <h3 className="text-gradient-purple text-2xl font-bold mb-1">العقود الروحية</h3>
        <p className="text-sm text-gray-400">
          دليلٌ إلى أنواع العقود بين الأرواح وكيف تُحرَّر أو تُحوَّل
        </p>
      </div>

      <div className="space-y-4">
        {SOUL_CONTRACTS.map((c, idx) => (
          <motion.div
            key={c.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: (idx % 3) * 0.05 }}
            className="glass-card p-5"
          >
            <div className="flex items-center gap-3 mb-3">
              <span className="shrink-0 w-10 h-10 rounded-xl bg-purple-500/15 border border-purple-400/30 flex items-center justify-center text-gold text-base font-bold">
                {(idx + 1).toString()}
              </span>
              <h4 className="text-gold font-bold text-lg flex-1">{c.type}</h4>
            </div>

            <p className="text-sm text-gray-200 leading-relaxed mb-4">{c.description}</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3">
                <p className="text-xs text-purple-200 font-semibold mb-2 flex items-center gap-1.5">
                  <ChevronLeft className="w-3.5 h-3.5 rtl:rotate-180" />
                  إشاراته في حياتك
                </p>
                <ul className="space-y-1.5">
                  {c.signs.map((s, i) => (
                    <li key={i} className="text-[11px] text-gray-300 leading-relaxed flex gap-1.5">
                      <span className="text-purple-400">•</span>
                      {s}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-amber-500/[0.05] border border-amber-400/20 rounded-xl p-3">
                <p className="text-xs text-amber-200 font-semibold mb-2 flex items-center gap-1.5">
                  <Wind className="w-3.5 h-3.5" />
                  كيف يحرَّر أو يُحوَّل
                </p>
                <p className="text-[11px] text-gray-200 leading-relaxed">{c.transformation}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ============================================================
 *  Main Section
 * ============================================================ */
export function AkashicSection() {
  const [activeTab, setActiveTab] = useState('reading');

  return (
    <div className="relative" >
      <SectionHeader section={SECTION_META}>
        <div className="w-full mt-10">
          <Tabs dir="rtl" value={activeTab} onValueChange={setActiveTab} className="w-full">
            <div className="flex justify-center mb-6 overflow-x-auto pb-2">
              <TabsList className="bg-white/[0.03] border border-white/5 h-auto p-1.5 flex-wrap gap-1">
                <TabsTrigger
                  value="reading"
                  className="data-[state=active]:bg-purple-500/20 data-[state=active]:text-gold gap-1.5 text-xs sm:text-sm"
                >
                  <Eye className="w-4 h-4" />
                  القراءة الأكاشية
                </TabsTrigger>
                <TabsTrigger
                  value="theory"
                  className="data-[state=active]:bg-purple-500/20 data-[state=active]:text-gold gap-1.5 text-xs sm:text-sm"
                >
                  <BookOpen className="w-4 h-4" />
                  ما هي السجلات
                </TabsTrigger>
                <TabsTrigger
                  value="techniques"
                  className="data-[state=active]:bg-purple-500/20 data-[state=active]:text-gold gap-1.5 text-xs sm:text-sm"
                >
                  <Compass className="w-4 h-4" />
                  تقنيات الوصول
                </TabsTrigger>
                <TabsTrigger
                  value="contracts"
                  className="data-[state=active]:bg-purple-500/20 data-[state=active]:text-gold gap-1.5 text-xs sm:text-sm"
                >
                  <HandHeart className="w-4 h-4" />
                  العقود الروحية
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="reading">
              <ReadingTab />
            </TabsContent>
            <TabsContent value="theory">
              <TheoryTab />
            </TabsContent>
            <TabsContent value="techniques">
              <TechniquesTab />
            </TabsContent>
            <TabsContent value="contracts">
              <ContractsTab />
            </TabsContent>
          </Tabs>
        </div>
      </SectionHeader>
    </div>
  );
}

