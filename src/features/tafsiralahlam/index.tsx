'use client';

import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Moon,
  Search,
  Send,
  BookOpen,
  Sun, Circle,
  History,
  X,
  Trash2,
  Eye,
  EyeOff,
  Compass,
  Tag,
  Lightbulb,
  Heart,
  Brain,
  ChevronLeft,
  Loader2,
} from 'lucide-react';
import { toast } from 'sonner';

import { SectionHeader } from '@/shared/ui/section-header';
import { getSection } from '@/shared/lib/sections-data';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/shared/ui/tabs';
import { Textarea } from '@/shared/ui/textarea';
import { Button } from '@/shared/ui/button';
import { Badge } from '@/shared/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/shared/ui/dialog';
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '@/shared/ui/accordion';
import {
  DREAM_SYMBOLS,
  DREAM_CATEGORIES,
  searchSymbols,
  getSymbolById,
  type DreamSymbol,
  type DreamCategory,
} from '@/shared/lib/data/dream-symbols';
import { ShareButton } from '@/shared/ui/share-button';

interface DetectedSymbol {
  name: string;
  meaning: string;
  category: string;
  jungianPerspective: string;
}

interface InterpretationResult {
  interpretation: string;
  symbols: DetectedSymbol[];
  category: string;
  advice: string;
  dream: string;
  timestamp: number;
}

interface CommonDream {
  id: string;
  title: string;
  short: string;
  description: string;
  symbolId: string;
  icon: typeof Moon;
}

const COMMON_DREAMS: CommonDream[] = [
  {
    id: 'falling',
    title: 'السقوط من علو',
    short: 'فقدان السيطرة أو القلق من الفشل',
    description:
      'من أكثر الأحلام شيوعاً، يرتبط بشعور عميق بفقدان السيطرة على جانب من الحياة، أو بخوف من الفشل في مسؤولية جديدة.',
    symbolId: 'falling',
    icon: Compass,
  },
  {
    id: 'flying',
    title: 'الطيران في السماء',
    short: 'التحرر والطموح والارتقاء فوق العقبات',
    description:
      'حلم الطيران يرمز للرغبة في التحرر من القيود والارتقاء فوق الصعاب. هو تعبير عن الطموح والقدرة على تجاوز الحدود المادية.',
    symbolId: 'flying',
    icon: Sun,
  },
  {
    id: 'teeth',
    title: 'سقوط الأسنان',
    short: 'الخوف من الفقد أو الشيخوخة',
    description:
      'حلم متكرر يدل على القلق من الفقد، سواء فقدان قوة، علاقة، أو مكانة. عند يونغ يرمز لأزمة هوية وخوف من العجز.',
    symbolId: 'teeth',
    icon: Eye,
  },
  {
    id: 'chased',
    title: 'المطاردة',
    short: 'الهروب من جزء مكبوت من النفس',
    description:
      'في علم يونغ، من يطاردك هو جزء مكبوت من "الظل" يحاول الظهور. النجاة في الالتفات والمواجهة لا في الهرب.',
    symbolId: 'chased',
    icon: EyeOff,
  },
  {
    id: 'snakes',
    title: 'رؤية الثعابين',
    short: 'العدو الخفي أو الحكمة الباطنة',
    description:
      'الثعبان رمز مزدوج: قد يدل على عدو حاقد أو على الحكمة والشفاء والتجدد. لونه وسلوكه يحددان الدلالة.',
    symbolId: 'snakes',
    icon: Brain,
  },
  {
    id: 'water',
    title: 'رؤية الماء',
    short: 'الحياة والرزق واللاوعي الجمعي',
    description:
      'الماء الصافي الجاري دليل على رزق وعلم، والماء العكر يرمز لفتنة. عند يونغ الماء هو رمز اللاوعي الجمعي.',
    symbolId: 'water',
    icon: Moon,
  },
  {
    id: 'nakedness',
    title: 'الظهور عارياً',
    short: 'الخوف من الفضيحة أو الرغبة في الأصالة',
    description:
      'يدل على خوف من كشف سر أو من حكم الآخرين. عند يونغ يرمز لسقوط "القناع" الاجتماعي والرغبة في الأصالة.',
    symbolId: 'nakedness',
    icon: EyeOff,
  },
  {
    id: 'death',
    title: 'رؤية الموت',
    short: 'تحول وتغيير وحياة جديدة',
    description:
      'الموت في الحلم لا يدل على الموت الحقيقي غالباً، بل على تحول ومرحلة جديدة. عند يونغ هو موت "الأنا" القديمة وولادتها من جديد.',
    symbolId: 'death',
    icon: Moon,
  },
];

const HISTORY_KEY = 'tafsir-history-v1';
const MAX_HISTORY = 10;
const HISTORY_EVENT = 'tafsir-history-changed';

// ============== localStorage history subscription ==============
let cachedHistoryItems: InterpretationResult[] = [];
let cachedHistoryRaw = '';

function subscribeHistory(callback: () => void) {
  if (typeof window === 'undefined') return () => {};
  window.addEventListener('storage', callback);
  window.addEventListener(HISTORY_EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(HISTORY_EVENT, callback);
  };
}

function getHistorySnapshot(): InterpretationResult[] {
  if (typeof window === 'undefined') return cachedHistoryItems;
  try {
    const stored = window.localStorage.getItem(HISTORY_KEY) ?? '';
    if (stored === cachedHistoryRaw) return cachedHistoryItems;
    cachedHistoryRaw = stored;
    cachedHistoryItems = stored ? (JSON.parse(stored) as InterpretationResult[]) : [];
    return cachedHistoryItems;
  } catch {
    cachedHistoryItems = [];
    cachedHistoryRaw = '';
    return cachedHistoryItems;
  }
}

function getServerHistorySnapshot(): InterpretationResult[] {
  return cachedHistoryItems;
}

function notifyHistoryChanged() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(HISTORY_EVENT));
  }
}

function saveHistoryItem(item: InterpretationResult) {
  try {
    const stored = window.localStorage.getItem(HISTORY_KEY);
    const history: InterpretationResult[] = stored ? JSON.parse(stored) : [];
    const newHistory = [item, ...history].slice(0, MAX_HISTORY);
    window.localStorage.setItem(HISTORY_KEY, JSON.stringify(newHistory));
    notifyHistoryChanged();
  } catch {
    // ignore localStorage errors
  }
}

function deleteHistoryItem(timestamp: number) {
  try {
    const stored = window.localStorage.getItem(HISTORY_KEY);
    const history: InterpretationResult[] = stored ? JSON.parse(stored) : [];
    const newHistory = history.filter((i) => i.timestamp !== timestamp);
    window.localStorage.setItem(HISTORY_KEY, JSON.stringify(newHistory));
    notifyHistoryChanged();
  } catch {
    // ignore
  }
}

function clearHistory() {
  try {
    window.localStorage.removeItem(HISTORY_KEY);
    notifyHistoryChanged();
    return true;
  } catch {
    return false;
  }
}

function getCategoryColor(category: string): string {
  const meta = DREAM_CATEGORIES.find((c) => c.id === category);
  return meta?.color ?? '#8b5cf6';
}

function getCategoryIcon(category: string): string {
  const meta = DREAM_CATEGORIES.find((c) => c.id === category);
  return meta?.icon ?? '🔮';
}

// ============== Loading Animation ==============
function DreamLoading() {
  return (
    <div className="flex flex-col items-center justify-center py-16">
      <div className="relative w-32 h-32 mb-6">
        {/* Glow */}
        <div className="absolute inset-0 rounded-full bg-purple-600/30 blur-3xl animate-pulse" />
        {/* Moon */}
        <motion.div
          animate={{ rotate: 360, scale: [1, 1.05, 1] }}
          transition={{
            rotate: { duration: 12, repeat: Infinity, ease: 'linear' },
            scale: { duration: 2, repeat: Infinity },
          }}
          className="relative w-32 h-32 rounded-full bg-gradient-to-br from-purple-400 via-violet-600 to-blue-900 flex items-center justify-center shadow-2xl"
          style={{ boxShadow: '0 0 60px rgba(139, 92, 246, 0.5)' }}
        >
          <Moon className="w-14 h-14 text-white drop-shadow-lg" />
        </motion.div>
      </div>
      <motion.p
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="text-gold font-semibold text-lg mb-2"
      >
        يتأمل المحلل رموز حلمك...
      </motion.p>
      <p className="text-gray-500 text-sm">قد يستغرق هذا بضع ثوانٍ</p>
    </div>
  );
}

// ============== Symbol Detail Modal ==============
function SymbolDetailModal({
  symbol,
  open,
  onOpenChange,
}: {
  symbol: DreamSymbol | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  if (!symbol) return null;
  const color = getCategoryColor(symbol.category);
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="bg-[#0f0f1a] border border-purple-500/30 text-white max-w-2xl max-h-[85vh] overflow-x-hidden overflow-y-auto modal-scroll"
        dir="rtl"
      >
        <DialogHeader>
          <div className="flex items-center gap-3 mb-2">
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shadow-lg"
              style={{
                background: `linear-gradient(135deg, ${color}33, ${color}66)`,
                border: `1px solid ${color}66`,
              }}
            >
              {getCategoryIcon(symbol.category)}
            </div>
            <div>
              <DialogTitle className="text-2xl font-bold text-gold">
                {symbol.name}
              </DialogTitle>
              <DialogDescription className="text-sm mt-1">
                <Badge
                  variant="outline"
                  className="border-purple-500/40 text-purple-300"
                  style={{ color }}
                >
                  {symbol.category}
                </Badge>
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-4">
          <div className="glass-card p-4">
            <div className="flex items-center gap-2 mb-2 text-gold font-bold">
              <Sun className="w-4 h-4" />
              الدلالة العامة
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              {symbol.generalMeaning}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="glass-card p-4 border-e-2 border-emerald-500/40">
              <div className="flex items-center gap-2 mb-2 text-emerald-400 font-bold">
                <Heart className="w-4 h-4" />
                الدلالة الإيجابية
              </div>
              <p className="text-gray-300 text-sm leading-relaxed">
                {symbol.positiveMeaning}
              </p>
            </div>
            <div className="glass-card p-4 border-e-2 border-red-500/40">
              <div className="flex items-center gap-2 mb-2 text-red-400 font-bold">
                <Eye className="w-4 h-4" />
                الدلالة السلبية
              </div>
              <p className="text-gray-300 text-sm leading-relaxed">
                {symbol.negativeMeaning}
              </p>
            </div>
          </div>

          <div className="glass-card glow-border p-4">
            <div className="flex items-center gap-2 mb-2 text-purple-300 font-bold">
              <Brain className="w-4 h-4" />
              منظور كارل يونغ
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              {symbol.jungianPerspective}
            </p>
          </div>

          {symbol.context.length > 0 && (
            <div className="glass-card p-4">
              <div className="flex items-center gap-2 mb-3 text-gold font-bold">
                <Tag className="w-4 h-4" />
                السياقات المحتملة
              </div>
              <div className="flex flex-wrap gap-2">
                {symbol.context.map((ctx, idx) => (
                  <span
                    key={idx}
                    className="text-xs px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-gray-300"
                  >
                    {ctx}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

// ============== Symbol Card ==============
function SymbolCard({
  symbol,
  onClick,
}: {
  symbol: DreamSymbol;
  onClick: () => void;
}) {
  const color = getCategoryColor(symbol.category);
  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3 }}
      onClick={onClick}
      className="glass-card p-5 text-start relative overflow-hidden group cursor-pointer"
    >
      <div
        className="absolute -inset-1 -z-10 opacity-0 group-hover:opacity-30 blur-2xl transition-opacity duration-500"
        style={{
          background: `radial-gradient(circle at center, ${color}, transparent 70%)`,
        }}
      />
      <div className="flex items-start justify-between gap-3 mb-3">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl shadow-lg"
          style={{
            background: `linear-gradient(135deg, ${color}33, ${color}66)`,
            border: `1px solid ${color}55`,
          }}
        >
          {getCategoryIcon(symbol.category)}
        </div>
        <Badge
          variant="outline"
          className="border-white/10 text-gray-400 text-[10px]"
          style={{ color }}
        >
          {symbol.category}
        </Badge>
      </div>
      <h3 className="text-lg font-bold text-gold mb-2 group-hover:text-yellow-300 transition-colors">
        {symbol.name}
      </h3>
      <p className="text-xs text-gray-400 leading-relaxed line-clamp-3">
        {symbol.generalMeaning}
      </p>
      <div className="mt-3 flex items-center gap-1 text-purple-300 text-xs">
        <Eye className="w-3 h-3" />
        <span>اضغط للتفاصيل الكاملة</span>
      </div>
    </motion.button>
  );
}

// ============== Tab 1: Dream Interpretation ==============
function InterpretTab() {
  const [dream, setDream] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<InterpretationResult | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const handleInterpret = useCallback(async () => {
    const trimmed = dream.trim();
    if (trimmed.length < 5) {
      toast.error('اكتب وصفاً مفصلاً للحلم (5 أحرف على الأقل)');
      return;
    }
    setLoading(true);
    setResult(null);
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    try {
      const res = await fetch('/api/tafsiralahlam', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ dream: trimmed }),
        signal: controller.signal,
      });
      const data = await res.json();
      if (!res.ok) {
        const msg = data?.error ?? 'فشل التفسير. حاول مرة أخرى.';
        toast.error(msg);
        return;
      }
      const finalResult: InterpretationResult = {
        interpretation: data.interpretation ?? '',
        symbols: Array.isArray(data.symbols) ? data.symbols : [],
        category: data.category ?? 'أحداث',
        advice: data.advice ?? '',
        dream: trimmed,
        timestamp: Date.now(),
      };
      setResult(finalResult);
      // Save to history
      saveHistoryItem(finalResult);
      toast.success('تم تفسير الحلم بنجاح');
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') return;
      const msg = err instanceof Error ? err.message : 'خطأ غير متوقع';
      toast.error(`حدث خطأ: ${msg}`);
    } finally {
      setLoading(false);
    }
  }, [dream]);

  const handleClear = () => {
    setDream('');
    setResult(null);
  };

  return (
    <div className="space-y-6" >
      <div className="glass-card glow-border p-6 sm:p-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-11 h-11 rounded-xl icon-grad-ahlam flex items-center justify-center shadow-lg">
            <Moon className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-gold">اكتب حلمك بالتفصيل</h3>
            <p className="text-sm text-gray-400">
              صف ما رأيته في منامك بتفصيل دقيق، فكل رمز وكل لون وكل إحساس له
              معنى.
            </p>
          </div>
        </div>

        <Textarea
          value={dream}
          onChange={(e) => setDream(e.target.value)}
          placeholder="اكتب حلمك هنا بتفصيل... مثال: رأيت أنني أمشي في غابة مظلمة، ثم ظهر لي أسد أبيض هادئ ولم يهاجمني..."
          className="min-h-[200px] sm:min-h-[240px] bg-black/30 border-purple-500/30 text-white placeholder:text-gray-500 focus-visible:border-purple-500/60 focus-visible:ring-purple-500/20 text-base leading-relaxed resize-y"
          dir="rtl"
          disabled={loading}
          maxLength={5000}
        />

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 mt-4">
          <div className="text-xs text-gray-500">
            {dream.length}/5000 حرف
          </div>
          <div className="flex items-center gap-2">
            {dream && !loading && (
              <Button
                onClick={handleClear}
                variant="outline"
                className="border-white/10 text-gray-400 hover:bg-white/5 hover:text-white"
              >
                <X className="w-4 h-4 ms-1" />
                مسح
              </Button>
            )}
            <Button
              onClick={handleInterpret}
              disabled={loading || dream.trim().length < 5}
              className="btn-gradient-purple px-6 py-2.5 rounded-xl font-bold text-white border-0 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 ms-2 animate-spin" />
                  جاري التفسير...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4 ms-2 rtl:-scale-x-100" />
                  فسر الحلم
                </>
              )}
            </Button>
          </div>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {loading && (
          <motion.div
            key="loading"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <div className="glass-card p-6">
              <DreamLoading />
            </div>
          </motion.div>
        )}

        {result && !loading && (
          <motion.div
            key="result"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-5"
          >
            {/* Interpretation card */}
            <div className="glass-card glow-border p-6 sm:p-8 relative overflow-hidden">
              <div className="absolute top-0 end-0 w-32 h-32 bg-purple-600/10 rounded-full blur-3xl" />
              <div className="absolute bottom-0 end-0 w-40 h-40 bg-gold/5 rounded-full blur-3xl" />
              <div className="relative">
                <div className="flex items-center justify-between gap-3 mb-4 flex-wrap">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl icon-grad-ahlam flex items-center justify-center">
                      <Sun className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gold">
                      تفسير الحلم
                    </h3>
                  </div>
                  <Badge
                    variant="outline"
                    className="border-purple-500/40 text-purple-300"
                  >
                    {getCategoryIcon(result.category)} {result.category}
                  </Badge>
                </div>
                <p className="text-gray-200 leading-loose text-base sm:text-lg whitespace-pre-wrap">
                  {result.interpretation}
                </p>
              </div>
            </div>

            {/* Detected symbols */}
            {result.symbols.length > 0 && (
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Tag className="w-5 h-5 text-purple-300" />
                  <h3 className="text-lg font-bold text-gold">
                    الرموز المكتشفة في حلمك
                  </h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {result.symbols.map((sym, idx) => {
                    const color = getCategoryColor(sym.category);
                    return (
                      <motion.div
                        key={`${sym.name}-${idx}`}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="glass-card p-5 relative overflow-hidden"
                      >
                        <div
                          className="absolute top-0 end-0 w-24 h-24 rounded-full blur-3xl opacity-30"
                          style={{ background: color }}
                        />
                        <div className="relative">
                          <div className="flex items-start justify-between gap-3 mb-3">
                            <div className="flex items-center gap-2">
                              <span className="text-2xl">
                                {getCategoryIcon(sym.category)}
                              </span>
                              <h4 className="text-lg font-bold text-white">
                                {sym.name}
                              </h4>
                            </div>
                            <Badge
                              variant="outline"
                              className="border-white/10 text-[10px]"
                              style={{ color }}
                            >
                              {sym.category}
                            </Badge>
                          </div>
                          <p className="text-sm text-gray-300 leading-relaxed mb-3">
                            {sym.meaning}
                          </p>
                          {sym.jungianPerspective && (
                            <div className="mt-3 pt-3 border-t border-white/5">
                              <div className="flex items-center gap-1.5 text-purple-300 text-xs font-bold mb-1">
                                <Brain className="w-3.5 h-3.5" />
                                منظور يونغ
                              </div>
                              <p className="text-xs text-gray-400 leading-relaxed">
                                {sym.jungianPerspective}
                              </p>
                            </div>
                          )}
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Advice */}
            {result.advice && (
              <div className="glass-card glow-border-gold p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-lg">
                    <Lightbulb className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-gold">
                    نصيحة لك
                  </h3>
                </div>
                <p className="text-gray-200 leading-relaxed">
                  {result.advice}
                </p>
              </div>
            )}

            {/* Original dream recap */}
            <details className="glass-card p-4 cursor-pointer">
              <summary className="text-sm text-gray-400 hover:text-white transition-colors flex items-center gap-2 list-none">
                <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
                تذكير بنص الحلم الأصلي
              </summary>
              <p className="mt-3 text-sm text-gray-400 leading-relaxed border-e-2 border-purple-500/30 pe-4">
                {result.dream}
              </p>
            </details>

            {/* Share button */}
            <div className="flex justify-center pt-2">
              <ShareButton
                title="تفسير حلم"
                text={[
                  result.interpretation,
                  result.advice ? `نصيحة: ${result.advice}` : '',
                ]
                  .filter(Boolean)
                  .join('\n\n')}
                section="تفسير الأحلام"
                variant="full"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ============== Tab 2: Symbols Database ==============
function SymbolsTab() {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<DreamCategory | 'all'>(
    'all'
  );
  const [selected, setSelected] = useState<DreamSymbol | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const filtered = useMemo(() => {
    let list = searchSymbols(query);
    if (activeCategory !== 'all') {
      list = list.filter((s) => s.category === activeCategory);
    }
    return list;
  }, [query, activeCategory]);

  const handleSelect = (symbol: DreamSymbol) => {
    setSelected(symbol);
    setModalOpen(true);
  };

  return (
    <div className="space-y-5" >
      {/* Search */}
      <div className="glass-card p-4 sm:p-5">
        <div className="relative">
          <Search className="absolute end-4 top-1/2 -translate-y-1/2 w-5 h-5 text-purple-300 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ابحث عن رمز... (مثال: ماء، أسد، سقوط، ثعبان)"
            className="w-full bg-black/30 border border-purple-500/30 rounded-xl py-3 pe-12 ps-4 text-white placeholder:text-gray-500 focus:outline-none focus:border-purple-500/60 focus:ring-2 focus:ring-purple-500/20 transition-all"
            dir="rtl"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="absolute end-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors"
              aria-label="مسح البحث"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Category chips */}
        <div className="flex flex-wrap gap-2 mt-4">
          <button
            onClick={() => setActiveCategory('all')}
            className={`px-4 py-2 rounded-full text-xs font-medium border transition-all ${
              activeCategory === 'all'
                ? 'bg-purple-600/30 border-purple-500/60 text-purple-200'
                : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10 hover:text-white'
            }`}
          >
            الكل ({DREAM_SYMBOLS.length})
          </button>
          {DREAM_CATEGORIES.map((cat) => {
            const count = DREAM_SYMBOLS.filter(
              (s) => s.category === cat.id
            ).length;
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-medium border transition-all flex items-center gap-1.5 ${
                  isActive
                    ? 'border-current'
                    : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10 hover:text-white'
                }`}
                style={
                  isActive
                    ? {
                        background: `${cat.color}22`,
                        color: cat.color,
                        borderColor: `${cat.color}66`,
                      }
                    : undefined
                }
              >
                <span>{cat.icon}</span>
                {cat.name} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Results count */}
      <div className="flex items-center justify-between px-2 text-sm text-gray-400">
        <span>
          عرض <span className="text-gold font-bold">{filtered.length}</span> رمز
        </span>
        {(query || activeCategory !== 'all') && (
          <button
            onClick={() => {
              setQuery('');
              setActiveCategory('all');
            }}
            className="text-purple-300 hover:text-white transition-colors text-xs"
          >
            إعادة التعيين
          </button>
        )}
      </div>

      {/* Symbols grid */}
      {filtered.length === 0 ? (
        <div className="glass-card p-12 text-center">
          <Search className="w-12 h-12 mx-auto text-gray-600 mb-3" />
          <p className="text-gray-400">لا توجد رموز مطابقة لبحثك</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <AnimatePresence>
            {filtered.map((symbol) => (
              <SymbolCard
                key={symbol.id}
                symbol={symbol}
                onClick={() => handleSelect(symbol)}
              />
            ))}
          </AnimatePresence>
        </div>
      )}

      <SymbolDetailModal
        symbol={selected}
        open={modalOpen}
        onOpenChange={setModalOpen}
      />
    </div>
  );
}

// ============== Tab 3: Common Dreams ==============
function CommonDreamsTab() {
  const [selected, setSelected] = useState<DreamSymbol | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const handleOpen = (symbolId: string) => {
    const sym = getSymbolById(symbolId);
    if (sym) {
      setSelected(sym);
      setModalOpen(true);
    } else {
      toast.error('الرمز غير متوفر');
    }
  };

  return (
    <div className="space-y-6" >
      <div className="glass-card glow-border p-6 text-center">
        <Sun className="w-10 h-10 mx-auto mb-3 text-purple-300" />
        <h3 className="text-xl font-bold text-gold mb-2">
          أحلام متكررة وشائعة
        </h3>
        <p className="text-sm text-gray-400 max-w-2xl mx-auto">
          هذه أكثر الأحلام تكراراً عند البشر. اضغط على أي حلم للاطلاع على تفسيره
          الكامل ودلالاته النفسية والتراثية.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {COMMON_DREAMS.map((dream, idx) => {
          const Icon = dream.icon;
          return (
            <motion.div
              key={dream.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
            >
              <button
                onClick={() => handleOpen(dream.symbolId)}
                className="glass-card p-6 text-start w-full h-full group relative overflow-hidden"
              >
                <div className="absolute -inset-1 -z-10 opacity-0 group-hover:opacity-20 blur-2xl transition-opacity duration-500 bg-gradient-to-br from-purple-600 to-blue-900" />
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl icon-grad-ahlam flex items-center justify-center shadow-lg">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-[10px] px-2 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300">
                    حلم شائع
                  </span>
                </div>
                <h4 className="text-lg font-bold text-gold mb-2 group-hover:text-yellow-300 transition-colors">
                  {dream.title}
                </h4>
                <p className="text-xs text-purple-200/70 mb-3">{dream.short}</p>
                <p className="text-sm text-gray-400 leading-relaxed mb-4">
                  {dream.description}
                </p>
                <div className="flex items-center gap-1 text-purple-300 text-xs font-medium">
                  <Eye className="w-3.5 h-3.5" />
                  عرض التفسير الكامل
                </div>
              </button>
            </motion.div>
          );
        })}
      </div>

      {/* Jungian psychology note */}
      <div className="glass-card glow-border p-6 sm:p-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-purple-500 to-blue-900 flex items-center justify-center shadow-lg">
            <Brain className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-lg font-bold text-gold">
            لماذا نحلم بهذه الأحلام؟ - منظور يونغ
          </h3>
        </div>
        <Accordion type="single" collapsible className="space-y-3">
          <AccordionItem
            value="shadow"
            className="glass-card p-4 border-b-0 rounded-xl mb-2"
          >
            <AccordionTrigger className="text-gold font-bold hover:no-underline">
              الظل (Shadow) - الجانب المجهول من نفسك
            </AccordionTrigger>
            <AccordionContent className="text-gray-300 leading-relaxed text-sm mt-2">
              عند يونغ، "الظل" هو الجزء المكبوت من النفس الذي نرفض الاعتراف به.
              الأحلام بالمطاردة أو بالوحوش غالباً ما تكون محاولة من الظل للظهور،
              ودعوة لدمجه بدلاً من الهرب منه.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem
            value="archetype"
            className="glass-card p-4 border-b-0 rounded-xl mb-2"
          >
            <AccordionTrigger className="text-gold font-bold hover:no-underline">
              الأرختبات (Archetypes) - أنماط كلية
            </AccordionTrigger>
            <AccordionContent className="text-gray-300 leading-relaxed text-sm mt-2">
              الأرختبات أنماط رمزية كامنة في اللاوعي الجمعي، كالأم والأب والبطل
              والظل والطفل الإلهي. تظهر في أحلامنا بصور كونية متكررة عبر
              الثقافات.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem
            value="individuation"
            className="glass-card p-4 border-b-0 rounded-xl mb-2"
          >
            <AccordionTrigger className="text-gold font-bold hover:no-underline">
              التفرد (Individuation) - رحلة الكمال النفسي
            </AccordionTrigger>
            <AccordionContent className="text-gray-300 leading-relaxed text-sm mt-2">
              التفرد هو عملية تحول يستمر فيها الإنسان طوال حياته لتحقيق الكمال
              النفسي ودمج كل جوانب نفسه. الأحلام هي رسائل من "الذات" ترشدنا في
              هذه الرحلة.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem
            value="anima"
            className="glass-card p-4 border-b-0 rounded-xl"
          >
            <AccordionTrigger className="text-gold font-bold hover:no-underline">
              الأنيماس والأنيموس (Anima/Animus)
            </AccordionTrigger>
            <AccordionContent className="text-gray-300 leading-relaxed text-sm mt-2">
              الأنيماس هي الجانب الأنثوي في نفس الرجل، والأنيموس هو الجانب الذكوري
              في نفس المرأة. ظهور شخصيات الجنس الآخر في الأحلام غالباً إشارة إلى
              هذه الجوانب الداخلية التي تحتاج للتكامل.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>

      <SymbolDetailModal
        symbol={selected}
        open={modalOpen}
        onOpenChange={setModalOpen}
      />
    </div>
  );
}

// ============== History Panel ==============
function HistoryPanel({
  open,
  onOpenChange,
  onSelect,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSelect: (result: InterpretationResult) => void;
}) {
  const items = useSyncExternalStore(
    subscribeHistory,
    getHistorySnapshot,
    getServerHistorySnapshot
  );

  const handleClear = () => {
    if (clearHistory()) {
      toast.success('تم مسح السجل');
    } else {
      toast.error('تعذر مسح السجل');
    }
  };

  const handleDelete = (timestamp: number) => {
    deleteHistoryItem(timestamp);
    toast.success('تم حذف التفسير');
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="bg-[#0f0f1a] border border-purple-500/30 text-white max-w-2xl max-h-[85vh] overflow-x-hidden overflow-y-auto modal-scroll"
        dir="rtl"
      >
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-gold flex items-center gap-2">
            <History className="w-5 h-5" />
            سجل التفسيرات السابقة
          </DialogTitle>
          <DialogDescription className="text-sm text-gray-400">
            آخر {MAX_HISTORY} تفسيرات. تُحفظ محلياً على جهازك فقط.
          </DialogDescription>
        </DialogHeader>

        {items.length === 0 ? (
          <div className="text-center py-10">
            <History className="w-12 h-12 mx-auto text-gray-600 mb-3" />
            <p className="text-gray-400">لا توجد تفسيرات محفوظة بعد</p>
          </div>
        ) : (
          <div className="space-y-3 max-h-[55vh] overflow-y-auto ps-1">
            {items.map((item) => (
              <div
                key={item.timestamp}
                className="glass-card p-4 hover:border-purple-500/40 transition-colors cursor-pointer group"
                onClick={() => {
                  onSelect(item);
                  onOpenChange(false);
                }}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <Badge
                        variant="outline"
                        className="border-purple-500/40 text-purple-300 text-[10px]"
                      >
                        {getCategoryIcon(item.category)} {item.category}
                      </Badge>
                      <span className="text-[10px] text-gray-500">
                        {new Date(item.timestamp).toLocaleString('ar-EG-u-nu-latn', {
                          dateStyle: 'medium',
                          timeStyle: 'short',
                        })}
                      </span>
                    </div>
                    <p className="text-sm text-gray-300 line-clamp-2 mb-2">
                      {item.dream}
                    </p>
                    <p className="text-xs text-gold/80 line-clamp-2">
                      {item.interpretation}
                    </p>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDelete(item.timestamp);
                    }}
                    className="opacity-0 group-hover:opacity-100 transition-opacity text-gray-500 hover:text-red-400 p-1"
                    aria-label="حذف"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {items.length > 0 && (
          <div className="flex justify-between items-center pt-4 border-t border-white/5">
            <span className="text-xs text-gray-500">
              {items.length} تفسير
            </span>
            <Button
              onClick={handleClear}
              variant="outline"
              size="sm"
              className="border-red-500/30 text-red-300 hover:bg-red-500/10"
            >
              <Trash2 className="w-4 h-4 ms-1" />
              مسح الكل
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

// ============== Main Section ==============
export function TafsirAlahlamSection() {
  const section = getSection('tafsiralahlam');
  const [activeTab, setActiveTab] = useState('interpret');
  const [historyOpen, setHistoryOpen] = useState(false);
  const [historyResult, setHistoryResult] = useState<InterpretationResult | null>(null);

  // Allow viewing a history item - we display it via a special state on the interpret tab
  const handleHistorySelect = (result: InterpretationResult) => {
    setHistoryResult(result);
    setActiveTab('interpret');
  };

  if (!section) return null;

  return (
    <div className="min-h-screen relative" >
      {/* Floating history button */}
      <button
        onClick={() => setHistoryOpen(true)}
        className="fixed bottom-6 end-6 z-40 w-14 h-14 rounded-full btn-gradient-purple shadow-2xl flex items-center justify-center group hover:scale-110 transition-transform"
        aria-label="سجل التفسيرات"
        style={{ boxShadow: '0 0 30px rgba(139, 92, 246, 0.5)' }}
      >
        <History className="w-6 h-6 text-white" />
        <span className="absolute -top-1 -end-1 bg-gold text-black text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
          {getHistorySnapshot().length}
        </span>
      </button>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <SectionHeader section={section}>
          <div className="flex justify-center mt-4">
            <Button
              onClick={() => setHistoryOpen(true)}
              variant="outline"
              className="border-purple-500/30 text-purple-300 hover:bg-purple-500/10 hover:text-white"
            >
              <History className="w-4 h-4 ms-2" />
              سجل التفسيرات
            </Button>
          </div>
        </SectionHeader>

        <Tabs
          value={activeTab}
          onValueChange={setActiveTab}
          className="w-full"
          dir="rtl"
        >
          <TabsList className="bg-white/5 border border-white/10 p-1.5 h-auto grid grid-cols-3 w-full max-w-xl mx-auto mb-8">
            <TabsTrigger
              value="interpret"
              className="data-[state=active]:bg-purple-600/30 data-[state=active]:text-purple-200 text-gray-400 py-2.5 rounded-lg flex items-center gap-1.5"
            >
              <Moon className="w-4 h-4" />
              <span className="text-xs sm:text-sm">فسر حلمك</span>
            </TabsTrigger>
            <TabsTrigger
              value="symbols"
              className="data-[state=active]:bg-purple-600/30 data-[state=active]:text-purple-200 text-gray-400 py-2.5 rounded-lg flex items-center gap-1.5"
            >
              <BookOpen className="w-4 h-4" />
              <span className="text-xs sm:text-sm">قاعدة الرموز</span>
            </TabsTrigger>
            <TabsTrigger
              value="common"
              className="data-[state=active]:bg-purple-600/30 data-[state=active]:text-purple-200 text-gray-400 py-2.5 rounded-lg flex items-center gap-1.5"
            >
              <Circle className="w-4 h-4" />
              <span className="text-xs sm:text-sm">أحلام شائعة</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="interpret" className="mt-0 focus-visible:outline-none">
            {/* If user picked a history item, show it directly */}
            {historyResult ? (
              <HistoryResultView
                result={historyResult}
                onClear={() => setHistoryResult(null)}
              />
            ) : (
              <InterpretTab />
            )}
          </TabsContent>

          <TabsContent value="symbols" className="mt-0 focus-visible:outline-none">
            <SymbolsTab />
          </TabsContent>

          <TabsContent value="common" className="mt-0 focus-visible:outline-none">
            <CommonDreamsTab />
          </TabsContent>
        </Tabs>
      </div>

      <HistoryPanel
        open={historyOpen}
        onOpenChange={setHistoryOpen}
        onSelect={handleHistorySelect}
      />
    </div>
  );
}

// ============== History Result View ==============
function HistoryResultView({
  result,
  onClear,
}: {
  result: InterpretationResult;
  onClear: () => void;
}) {
  return (
    <div className="space-y-5" >
      <div className="glass-card p-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-purple-300">
          <History className="w-5 h-5" />
          <span className="text-sm">
            عرض تفسير من السجل -{' '}
            {new Date(result.timestamp).toLocaleString('ar-EG-u-nu-latn', {
              dateStyle: 'medium',
              timeStyle: 'short',
            })}
          </span>
        </div>
        <Button
          onClick={onClear}
          variant="outline"
          size="sm"
          className="border-purple-500/30 text-purple-300 hover:bg-purple-500/10"
        >
          <X className="w-4 h-4 ms-1" />
          إغلاق
        </Button>
      </div>

      <div className="glass-card glow-border p-6 sm:p-8 relative overflow-hidden">
        <div className="absolute top-0 end-0 w-32 h-32 bg-purple-600/10 rounded-full blur-3xl" />
        <div className="relative">
          <div className="flex items-center justify-between gap-3 mb-4 flex-wrap">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl icon-grad-ahlam flex items-center justify-center">
                <Moon className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gold">تفسير الحلم</h3>
            </div>
            <Badge
              variant="outline"
              className="border-purple-500/40 text-purple-300"
            >
              {getCategoryIcon(result.category)} {result.category}
            </Badge>
          </div>
          <p className="text-gray-200 leading-loose text-base sm:text-lg whitespace-pre-wrap">
            {result.interpretation}
          </p>
        </div>
      </div>

      {result.symbols.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Tag className="w-5 h-5 text-purple-300" />
            <h3 className="text-lg font-bold text-gold">الرموز المكتشفة</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {result.symbols.map((sym, idx) => {
              const color = getCategoryColor(sym.category);
              return (
                <div key={`${sym.name}-${idx}`} className="glass-card p-5">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">
                        {getCategoryIcon(sym.category)}
                      </span>
                      <h4 className="text-lg font-bold text-white">{sym.name}</h4>
                    </div>
                    <Badge
                      variant="outline"
                      className="border-white/10 text-[10px]"
                      style={{ color }}
                    >
                      {sym.category}
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    {sym.meaning}
                  </p>
                  {sym.jungianPerspective && (
                    <div className="mt-3 pt-3 border-t border-white/5">
                      <div className="flex items-center gap-1.5 text-purple-300 text-xs font-bold mb-1">
                        <Brain className="w-3.5 h-3.5" />
                        منظور يونغ
                      </div>
                      <p className="text-xs text-gray-400 leading-relaxed">
                        {sym.jungianPerspective}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {result.advice && (
        <div className="glass-card glow-border-gold p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-lg">
              <Lightbulb className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-lg font-bold text-gold">نصيحة لك</h3>
          </div>
          <p className="text-gray-200 leading-relaxed">{result.advice}</p>
        </div>
      )}

      <details className="glass-card p-4 cursor-pointer">
        <summary className="text-sm text-gray-400 hover:text-white transition-colors flex items-center gap-2 list-none">
          <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
          تذكير بنص الحلم الأصلي
        </summary>
        <p className="mt-3 text-sm text-gray-400 leading-relaxed border-e-2 border-purple-500/30 pe-4">
          {result.dream}
        </p>
      </details>
    </div>
  );
}
