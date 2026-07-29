'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Heart,
  Coins,
  HeartPulse,
  Briefcase,
  Sun, Circle,
  Wand2,
  Calendar,
  RefreshCw,
  ChevronRight,
  ChevronLeft,
  BookOpen,
  Lightbulb,
  Quote,
  Trash2,
  Plus,
  Send,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import { SectionHeader } from '@/shared/ui/section-header';
import { getSection } from '@/shared/lib/sections-data';
import {
  INTENTION_CATEGORIES,
  DAILY_AFFIRMATIONS,
  LOA_PRINCIPLES,
  LOA_TECHNIQUES,
  LOA_MISTAKES,
  SUCCESS_STORIES,
  getCategoryById,
  getAffirmationsByCategory,
  getRandomAffirmation,
} from '@/shared/lib/data/intentions-data';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/shared/ui/tabs';
import { Button } from '@/shared/ui/button';
import { Textarea } from '@/shared/ui/textarea';
import { Badge } from '@/shared/ui/badge';
import { toast } from 'sonner';
import { cn } from '@/shared/lib/utils';

const sectionMeta = getSection('intentions')!;

/* Icon mapping for categories */
const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  love: <Heart className="w-4 h-4" />,
  money: <Coins className="w-4 h-4" />,
  health: <HeartPulse className="w-4 h-4" />,
  work: <Briefcase className="w-4 h-4" />,
  spiritual: <Sun className="w-4 h-4" />,
};

const CATEGORY_ICON_LARGE: Record<string, React.ReactNode> = {
  love: <Heart className="w-5 h-5" />,
  money: <Coins className="w-5 h-5" />,
  health: <HeartPulse className="w-5 h-5" />,
  work: <Briefcase className="w-5 h-5" />,
  spiritual: <Sun className="w-5 h-5" />,
};

/* ============================================================
   TAB 1: Intention Crafter
   ============================================================ */
function IntentionCrafterTab() {
  const [selectedCategory, setSelectedCategory] = React.useState<string>('love');
  const [intention, setIntention] = React.useState('');
  const [enhanced, setEnhanced] = React.useState('');
  const [loading] = React.useState(false);
  const [hasResult, setHasResult] = React.useState(false);

  const category = getCategoryById(selectedCategory);

  const handleEnhance = async () => {
    if (intention.trim().length < 10) {
      toast.error('اكتب نيتك بتفصيلٍ أكبر قبل أن نحسّنها');
      return;
    }

    try {
      toast.error('هذه الميزة غير متاحة حالياً');
    } catch {
      toast.error('تعذّر الاتصال ببصير، حاول مرة أخرى');
      setEnhanced('');
    }
  };

  const handleSave = () => {
    if (!enhanced) return;
    try {
      const saved = JSON.parse(
        localStorage.getItem('intentions-saved') || '[]'
      );
      saved.unshift({
        id: Date.now(),
        category: selectedCategory,
        text: enhanced,
        date: new Date().toISOString(),
      });
      localStorage.setItem('intentions-saved', JSON.stringify(saved.slice(0, 50)));
      toast.success('تم حفظ النية في يومياتك');
    } catch {
      toast.error('تعذّر حفظ النية');
    }
  };

  const handleReset = () => {
    setIntention('');
    setEnhanced('');
    setHasResult(false);
  };

  return (
    <div className="space-y-6" >
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gold mb-2">صياغة النية</h2>
        <p className="text-gray-400 text-sm">
          اختر فئةً، اكتب نيتك، ودع بصير يحوّلها إلى صياغةٍ كونيةٍ قوية
        </p>
      </div>

      {/* Category selector */}
      <div className="glass-card glow-border p-5">
        <h3 className="text-sm text-gold font-semibold mb-3">
          اختر فئة النية
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
          {INTENTION_CATEGORIES.map((c) => (
            <button
              key={c.id}
              onClick={() => setSelectedCategory(c.id)}
              className={cn(
                'p-3 rounded-xl border text-center transition-all',
                selectedCategory === c.id
                  ? 'border-2 text-white'
                  : 'border-white/10 bg-white/[0.02] text-gray-300 hover:bg-white/[0.05]'
              )}
              style={
                selectedCategory === c.id
                  ? {
                      background: `${c.color}20`,
                      borderColor: c.color,
                      boxShadow: `0 0 20px ${c.color}40`,
                    }
                  : undefined
              }
            >
              <div
                className="w-10 h-10 rounded-full mx-auto flex items-center justify-center mb-2 text-white"
                style={{ background: c.color }}
              >
                {CATEGORY_ICONS[c.id]}
              </div>
              <div className="text-xs font-semibold">{c.name}</div>
            </button>
          ))}
        </div>
        {category && (
          <p className="text-xs text-gray-400 mt-3 italic leading-relaxed">
            {category.description}
          </p>
        )}
      </div>

      {/* Intention input */}
      <div className="glass-card glow-border p-5">
        <label className="block text-sm text-gold font-semibold mb-2">
          اكتب نيتك الخام
        </label>
        <Textarea
          value={intention}
          onChange={(e) => setIntention(e.target.value)}
          placeholder="مثال: أريد أن أجد شريكاً يحبني ويقدرني ويشاركني حياتي بصدق"
          className="glass-input min-h-[100px] resize-none"
          
        />
        <div className="flex flex-wrap gap-2 mt-3 justify-end">
          <Button
            onClick={handleEnhance}
            disabled={loading}
            className="btn-gradient-gold h-11 px-5"
          >
            {loading ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin ms-2" />
                بصير يحوّل نيتك...
              </>
            ) : (
              <>
                <Wand2 className="w-4 h-4 ms-2" />
                عزّز النية ببصير
              </>
            )}
          </Button>
          {hasResult && (
            <Button
              onClick={handleReset}
              variant="outline"
              className="h-11 px-5 border-purple-500/40 hover:bg-purple-500/10"
            >
              <RefreshCw className="w-4 h-4 ms-2" />
              نية جديدة
            </Button>
          )}
        </div>
      </div>

      {/* Result */}
      <AnimatePresence mode="wait">
        {(loading || hasResult) && (
          <motion.div
            key={enhanced || 'loading'}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="glass-card glow-border p-6 border-yellow-500/30"
          >
            <div className="flex items-center gap-2 mb-3">
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center"
                style={{ background: category?.color }}
              >
                {category && CATEGORY_ICON_LARGE[category.id]}
              </div>
              <h3 className="text-sm font-semibold text-gold">
                نيتك المعزّزة كونياً
              </h3>
            </div>

            {loading ? (
              <div className="space-y-2">
                <div className="h-4 skeleton rounded w-full" />
                <div className="h-4 skeleton rounded w-11/12" />
                <div className="h-4 skeleton rounded w-9/12" />
              </div>
            ) : (
              <>
                <div className="p-4 rounded-lg bg-yellow-500/5 border border-yellow-500/15 text-gray-200 leading-relaxed text-sm italic">
                  «{enhanced}»
                </div>
                <div className="flex flex-wrap gap-2 mt-4 justify-end">
                  <Button
                    onClick={handleSave}
                    className="btn-gradient-purple h-10 px-4 text-sm"
                  >
                    <Circle className="w-3.5 h-3.5 ms-2" />
                    احفظ في يومياتي
                  </Button>
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ============================================================
   TAB 2: Daily Affirmations
   ============================================================ */
function DailyAffirmationsTab() {
  const [category, setCategory] = React.useState<string>('all');
  const [current, setCurrent] = React.useState(() =>
    getRandomAffirmation()
  );
  const [favorites, setFavorites] = React.useState<string[]>([]);
  const [showFavorites, setShowFavorites] = React.useState(false);

  // Hydrate favorites from localStorage
  React.useEffect(() => {
    const t = setTimeout(() => {
      try {
        const f = JSON.parse(
          localStorage.getItem('intentions-affirmations-fav') || '[]'
        );
        if (Array.isArray(f)) setFavorites(f);
      } catch {
        // ignore
      }
    }, 0);
    return () => clearTimeout(t);
  }, []);

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => {
      const next = prev.includes(id)
        ? prev.filter((x) => x !== id)
        : [...prev, id];
      try {
        localStorage.setItem(
          'intentions-affirmations-fav',
          JSON.stringify(next)
        );
      } catch {
        // ignore
      }
      return next;
    });
  };

  const handleNew = () => {
    const pool =
      category === 'all'
        ? DAILY_AFFIRMATIONS
        : getAffirmationsByCategory(category);
    const next = pool[Math.floor(Math.random() * pool.length)] ?? pool[0]!;
    setCurrent(next);
  };

  const handleCopy = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(current.text).then(() => {
        toast.success('تم نسخ التأكيد');
      });
    }
  };

  // Display either random pick or favorites list
  const displayAffirmations = showFavorites
    ? DAILY_AFFIRMATIONS.filter((a) => favorites.includes(a.id))
    : [current];

  return (
    <div className="space-y-6" >
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gold mb-2">التأكيدات اليومية</h2>
        <p className="text-gray-400 text-sm">
          تأكيدٌ جديد كل لحظة، احفظ مفضلتك وكررها صباحاً ومساءً
        </p>
      </div>

      {/* Filter + toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setCategory('all')}
            className={cn(
              'px-3 py-1.5 rounded-full text-xs transition-all',
              category === 'all'
                ? 'btn-gradient-purple text-white'
                : 'glass-card text-gray-300 hover:text-white'
            )}
          >
            الكل
          </button>
          {INTENTION_CATEGORIES.map((c) => (
            <button
              key={c.id}
              onClick={() => setCategory(c.id)}
              className={cn(
                'px-3 py-1.5 rounded-full text-xs flex items-center gap-1.5 transition-all',
                category === c.id ? 'text-white' : 'glass-card text-gray-300 hover:text-white'
              )}
              style={
                category === c.id
                  ? {
                      background: `${c.color}25`,
                      border: `1px solid ${c.color}`,
                      color: c.color,
                    }
                  : undefined
              }
            >
              {CATEGORY_ICONS[c.id]} {c.name}
            </button>
          ))}
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setShowFavorites((v) => !v)}
          className="border-yellow-500/40 text-yellow-300 hover:bg-yellow-500/10"
        >
          <Heart className="w-3.5 h-3.5 ms-1.5" />
          مفضلتي ({favorites.length})
        </Button>
      </div>

      {/* Cards */}
      <div className="space-y-4">
        {displayAffirmations.length === 0 ? (
          <div className="glass-card p-8 text-center">
            <Heart className="w-10 h-10 text-gray-500 mx-auto mb-3" />
            <p className="text-gray-400 text-sm">
              لا توجد تأكيدات في مفضلتك بعد. اضغط على النجمة بجانب أي تأكيدٍ لإضافته.
            </p>
          </div>
        ) : (
          displayAffirmations.map((aff) => {
            const cat = getCategoryById(aff.category);
            const isFav = favorites.includes(aff.id);
            return (
              <motion.div
                key={aff.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card glow-border p-6 relative overflow-hidden"
              >
                <div
                  className="absolute -top-12 -end-12 w-40 h-40 rounded-full blur-3xl opacity-20"
                  style={{ background: cat?.color }}
                />
                <div className="relative">
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className="flex items-center gap-2 px-3 py-1 rounded-full text-xs"
                      style={{
                        background: `${cat?.color}20`,
                        color: cat?.color,
                      }}
                    >
                      {cat && CATEGORY_ICONS[cat.id]} {cat?.name}
                    </div>
                    <button
                      onClick={() => toggleFavorite(aff.id)}
                      className="p-1.5 rounded-full hover:bg-white/5 transition"
                      aria-label="إضافة للمفضلة"
                    >
                      <Heart
                        className={cn(
                          'w-5 h-5 transition',
                          isFav
                            ? 'fill-red-400 text-red-400'
                            : 'text-gray-500 hover:text-red-300'
                        )}
                      />
                    </button>
                  </div>
                  <div className="flex items-start gap-3">
                    <Quote className="w-6 h-6 text-purple-400/50 shrink-0 mt-1" />
                    <p className="text-lg leading-relaxed text-white font-medium">
                      {aff.text}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })
        )}
      </div>

      {/* Action buttons */}
      {!showFavorites && (
        <div className="flex flex-wrap gap-3 justify-center">
          <Button
            onClick={handleNew}
            className="btn-gradient-gold h-12 px-6 font-semibold"
          >
            <RefreshCw className="w-4 h-4 ms-2" />
            تأكيد جديد
          </Button>
          <Button
            onClick={handleCopy}
            variant="outline"
            className="h-12 px-6 border-purple-500/40 hover:bg-purple-500/10"
          >
            <Sun className="w-4 h-4 ms-2" />
            انسخ التأكيد
          </Button>
        </div>
      )}
    </div>
  );
}

/* ============================================================
   TAB 3: Law of Attraction Guide
   ============================================================ */
function LoaGuideTab() {
  const [activeView, setActiveView] = React.useState<
    'principles' | 'techniques' | 'mistakes' | 'stories'
  >('principles');

  const views = [
    { id: 'principles' as const, label: 'المبادئ', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'techniques' as const, label: 'التقنيات', icon: <Lightbulb className="w-4 h-4" /> },
    { id: 'mistakes' as const, label: 'الأخطاء الشائعة', icon: <AlertCircle className="w-4 h-4" /> },
    { id: 'stories' as const, label: 'قصص نجاح', icon: <Sun className="w-4 h-4" /> },
  ];

  return (
    <div className="space-y-6" >
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gold mb-2">قانون الجذب</h2>
        <p className="text-gray-400 text-sm">
          دليلك الكامل لقوانين الكون وفنون التجلي العملي
        </p>
      </div>

      {/* View selector */}
      <div className="flex flex-wrap gap-2 justify-center">
        {views.map((v) => (
          <button
            key={v.id}
            onClick={() => setActiveView(v.id)}
            className={cn(
              'px-4 py-2 rounded-full text-sm flex items-center gap-2 transition-all',
              activeView === v.id
                ? 'btn-gradient-purple text-white'
                : 'glass-card text-gray-300 hover:text-white'
            )}
          >
            {v.icon}
            {v.label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeView}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="space-y-4"
        >
          {activeView === 'principles' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {LOA_PRINCIPLES.map((p, i) => (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.05 }}
                  className="glass-card p-5 relative overflow-hidden"
                >
                  <div className="absolute -top-8 -end-8 w-24 h-24 rounded-full blur-3xl opacity-20 bg-purple-500" />
                  <div className="relative">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="w-8 h-8 rounded-full bg-purple-500/20 text-purple-300 flex items-center justify-center text-xs font-bold">
                        {i + 1}
                      </span>
                      <h3 className="text-base font-bold text-gold">
                        {p.title}
                      </h3>
                    </div>
                    <p className="text-xs text-gray-300 leading-relaxed">
                      {p.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {activeView === 'techniques' && (
            <div className="space-y-3">
              {LOA_TECHNIQUES.map((t, i) => (
                <motion.div
                  key={t.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="glass-card p-5"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-9 h-9 rounded-xl bg-yellow-500/20 text-yellow-300 flex items-center justify-center">
                      <Lightbulb className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-gold">
                        {t.name}
                      </h3>
                    </div>
                  </div>
                  <p className="text-xs text-gray-300 leading-relaxed mb-3">
                    {t.description}
                  </p>
                  <ol className="space-y-1.5">
                    {t.steps.map((s, si) => (
                      <li
                        key={si}
                        className="text-xs text-gray-300 flex items-start gap-2"
                      >
                        <span className="shrink-0 w-5 h-5 rounded-full bg-yellow-500/20 text-yellow-300 flex items-center justify-center text-[10px] font-bold">
                          {si + 1}
                        </span>
                        <span className="pt-0.5">{s}</span>
                      </li>
                    ))}
                  </ol>
                </motion.div>
              ))}
            </div>
          )}

          {activeView === 'mistakes' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {LOA_MISTAKES.map((m, i) => (
                <motion.div
                  key={m.id}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.05 }}
                  className="glass-card p-5 border-rose-500/20"
                >
                  <div className="flex items-start gap-2 mb-2">
                    <AlertCircle className="w-4 h-4 text-rose-400 mt-0.5 shrink-0" />
                    <h3 className="text-sm font-bold text-rose-200">
                      {m.mistake}
                    </h3>
                  </div>
                  <div className="flex items-start gap-2 pt-2 border-t border-white/5 mt-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                    <p className="text-xs text-gray-300 leading-relaxed">
                      {m.fix}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {activeView === 'stories' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {SUCCESS_STORIES.map((s, i) => {
                const cat = getCategoryById(s.category);
                return (
                  <motion.div
                    key={s.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="glass-card p-5 relative overflow-hidden"
                    style={{
                      borderInlineStartWidth: '4px',
                      borderInlineStartStyle: 'solid',
                      borderInlineStartColor: cat?.color,
                    }}
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <Sun className="w-4 h-4 text-yellow-400" />
                      <h3 className="text-sm font-bold text-gold">{s.title}</h3>
                      <Badge
                        className="text-[10px]"
                        style={{
                          background: `${cat?.color}20`,
                          color: cat?.color,
                        }}
                      >
                        {cat?.name}
                      </Badge>
                    </div>
                    <p className="text-xs text-gray-300 leading-relaxed italic">
                      «{s.story}»
                    </p>
                  </motion.div>
                );
              })}
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* ============================================================
   TAB 4: Manifestation Journal
   ============================================================ */
interface JournalEntry {
  id: string;
  date: string; // ISO
  text: string;
  category?: string;
}

function JournalTab() {
  const [entries, setEntries] = React.useState<JournalEntry[]>([]);
  const [text, setText] = React.useState('');
  const [category, setCategory] = React.useState<string>('spiritual');
  const [hydrated, setHydrated] = React.useState(false);
  const [viewMonth, setViewMonth] = React.useState(() => new Date());
  const [selectedDate, setSelectedDate] = React.useState<string | null>(null);

  // Hydrate from localStorage
  React.useEffect(() => {
    const t = setTimeout(() => {
      try {
        const stored = JSON.parse(
          localStorage.getItem('intentions-journal') || '[]'
        );
        if (Array.isArray(stored)) setEntries(stored);
      } catch {
        // ignore
      }
      setHydrated(true);
    }, 0);
    return () => clearTimeout(t);
  }, []);

  // Persist
  const persist = (next: JournalEntry[]) => {
    setEntries(next);
    try {
      localStorage.setItem('intentions-journal', JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const handleAdd = () => {
    if (text.trim().length < 5) {
      toast.error('اكتب أكثر من بضعة كلمات في يوميتك');
      return;
    }
    const entry: JournalEntry = {
      id: String(Date.now()),
      date: new Date().toISOString(),
      text: text.trim(),
      category,
    };
    persist([entry, ...entries]);
    setText('');
    toast.success('تم حفظ المدخل في يومياتك');
  };

  const handleDelete = (id: string) => {
    persist(entries.filter((e) => e.id !== id));
    toast.success('تم حذف المدخل');
  };

  // Format today's date key (yyyy-mm-dd)
  const dateKey = (iso: string) => iso.slice(0, 10);
  const entriesByDate = React.useMemo(() => {
    const map: Record<string, JournalEntry[]> = {};
    for (const e of entries) {
      const k = dateKey(e.date);
      if (!map[k]) map[k] = [];
      map[k].push(e);
    }
    return map;
  }, [entries]);

  // Build simple month calendar
  const year = viewMonth.getFullYear();
  const month = viewMonth.getMonth();
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const startWeekday = firstDay.getDay(); // 0=sun
  const totalDays = lastDay.getDate();
  const todayKey = dateKey(new Date().toISOString());
  const monthNames = [
    'يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو',
    'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر',
  ];
  const weekdaysShort = ['أحد', 'إثن', 'ثلا', 'أرب', 'خمي', 'جمع', 'سبت'];

  // Build calendar cells: startWeekday blanks then days
  const cells: (number | null)[] = [];
  for (let i = 0; i < startWeekday; i++) cells.push(null);
  for (let d = 1; d <= totalDays; d++) cells.push(d);
  while (cells.length % 7 !== 0) cells.push(null);

  const prevMonth = () => setViewMonth(new Date(year, month - 1, 1));
  const nextMonth = () => setViewMonth(new Date(year, month + 1, 1));

  // Selected date entries
  const selectedEntries = selectedDate ? entriesByDate[selectedDate] || [] : [];

  return (
    <div className="space-y-6" >
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gold mb-2">يوميات التجلي</h2>
        <p className="text-gray-400 text-sm">
          سجل تجاربك اليومية مع قانون الجذب، وراجع مسارك على التقويم
        </p>
      </div>

      {/* Entry form */}
      <div className="glass-card glow-border p-5">
        <div className="flex items-center gap-2 mb-3">
          <Plus className="w-4 h-4 text-yellow-300" />
          <h3 className="text-sm font-semibold text-gold">مدخلٌ جديد</h3>
        </div>
        <div className="flex flex-wrap gap-2 mb-3">
          {INTENTION_CATEGORIES.map((c) => (
            <button
              key={c.id}
              onClick={() => setCategory(c.id)}
              className={cn(
                'px-3 py-1 rounded-full text-xs flex items-center gap-1 transition-all',
                category === c.id ? 'text-white' : 'glass-card text-gray-300'
              )}
              style={
                category === c.id
                  ? {
                      background: `${c.color}25`,
                      border: `1px solid ${c.color}`,
                      color: c.color,
                    }
                  : undefined
              }
            >
              {CATEGORY_ICONS[c.id]} {c.name}
            </button>
          ))}
        </div>
        <Textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="اكتب اليوم ما تجلّى لك، ما أنت ممتنٌ له، أو ما تطلب تجليه..."
          className="glass-input min-h-[100px] resize-none"
          
        />
        <div className="flex justify-end mt-3">
          <Button
            onClick={handleAdd}
            className="btn-gradient-gold h-11 px-5"
          >
            <Send className="w-4 h-4 ms-2 rtl:-scale-x-100" />
            احفظ المدخل
          </Button>
        </div>
      </div>

      {/* Calendar */}
      <div className="glass-card p-5">
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={prevMonth}
            className="p-2 rounded-lg hover:bg-white/5"
            aria-label="الشهر السابق"
          >
            <ChevronRight className="w-5 h-5 text-gray-400 rtl:rotate-180" />
          </button>
          <h3 className="text-base font-bold text-gold">
            {monthNames[month]} {year}
          </h3>
          <button
            onClick={nextMonth}
            className="p-2 rounded-lg hover:bg-white/5"
            aria-label="الشهر التالي"
          >
            <ChevronLeft className="w-5 h-5 text-gray-400 rtl:rotate-180" />
          </button>
        </div>
        <div className="grid grid-cols-7 gap-1 text-center mb-2">
          {weekdaysShort.map((d) => (
            <div key={d} className="text-[11px] text-gray-400 py-1">
              {d}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1">
          {cells.map((day, i) => {
            if (day === null) return <div key={i} />;
            const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
            const hasEntries = !!entriesByDate[dateStr]?.length;
            const isToday = dateStr === todayKey;
            const isSelected = dateStr === selectedDate;
            return (
              <button
                key={i}
                onClick={() => setSelectedDate(dateStr)}
                className={cn(
                  'aspect-square rounded-lg text-xs flex flex-col items-center justify-center relative transition-all',
                  isSelected
                    ? 'bg-purple-500/30 border border-purple-500/50 text-white'
                    : isToday
                    ? 'bg-yellow-500/10 border border-yellow-500/30 text-yellow-200'
                    : 'hover:bg-white/5 text-gray-300',
                  !hasEntries && 'opacity-60'
                )}
              >
                <span>{day}</span>
                {hasEntries && (
                  <span className="absolute bottom-1 w-1 h-1 rounded-full bg-emerald-400" />
                )}
              </button>
            );
          })}
        </div>
        <p className="text-[11px] text-gray-500 mt-3 text-center">
          الأيام ذات النقطة الخضراء تحتوي على مدخلات يومية
        </p>
      </div>

      {/* Selected date entries */}
      <AnimatePresence>
        {selectedDate && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="glass-card p-5"
          >
            <h3 className="text-sm font-semibold text-gold mb-3">
              مدخلات يوم {selectedDate}
            </h3>
            {selectedEntries.length === 0 ? (
              <p className="text-xs text-gray-500 text-center py-4">
                لا توجد مدخلات في هذا اليوم
              </p>
            ) : (
              <div className="space-y-3">
                {selectedEntries.map((e) => {
                  const cat = getCategoryById(e.category || '');
                  return (
                    <div
                      key={e.id}
                      className="bg-white/[0.02] rounded-lg p-3 border border-white/5"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center gap-2">
                          {cat && (
                            <span
                              className="text-[10px] px-2 py-0.5 rounded-full flex items-center gap-1"
                              style={{
                                background: `${cat.color}20`,
                                color: cat.color,
                              }}
                            >
                              {CATEGORY_ICONS[cat.id]} {cat.name}
                            </span>
                          )}
                          <span className="text-[10px] text-gray-500">
                            {new Date(e.date).toLocaleTimeString('ar-EG-u-nu-latn', {
                              hour: '2-digit',
                              minute: '2-digit',
                            })}
                          </span>
                        </div>
                        <button
                          onClick={() => handleDelete(e.id)}
                          className="text-rose-400/60 hover:text-rose-400 p-1"
                          aria-label="حذف"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-xs text-gray-200 leading-relaxed whitespace-pre-wrap">
                        {e.text}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Recent entries list */}
      <div className="glass-card p-5">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-gold">آخر المدخلات</h3>
          <span className="text-[11px] text-gray-400">
            {hydrated ? `${entries.length} مدخل` : ''}
          </span>
        </div>
        {hydrated && entries.length === 0 ? (
          <div className="text-center py-8">
            <Calendar className="w-10 h-10 text-gray-600 mx-auto mb-2" />
            <p className="text-xs text-gray-500">
              يومياتك فارغة، ابدأ بأول مدخلٍ اليوم
            </p>
          </div>
        ) : (
          <div className="space-y-2 max-h-72 overflow-y-auto">
            {entries.slice(0, 8).map((e) => {
              const cat = getCategoryById(e.category || '');
              return (
                <div
                  key={e.id}
                  className="bg-white/[0.02] rounded-lg p-2.5 border border-white/5"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] text-gray-400">
                      {new Date(e.date).toLocaleDateString('ar-EG-u-nu-latn')}
                    </span>
                    {cat && (
                      <span
                        className="text-[10px] px-2 py-0.5 rounded-full"
                        style={{
                          background: `${cat.color}20`,
                          color: cat.color,
                        }}
                      >
                        {cat.name}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-gray-300 line-clamp-2">
                    {e.text}
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

/* ============================================================
   MAIN: IntentionsSection
   ============================================================ */
export function IntentionsSection() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8" >
      <SectionHeader
        section={sectionMeta}
      >
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs">
          <span className="tag-chip flex items-center gap-1">
            <Wand2 className="w-3 h-3 text-yellow-300" /> صياغة كونية بالذكاء الاصطناعي
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Heart className="w-3 h-3 text-pink-300" /> 66+ تأكيداً يومياً
          </span>
          <span className="tag-chip flex items-center gap-1">
            <BookOpen className="w-3 h-3 text-purple-300" /> 8 قوانين كونية
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Calendar className="w-3 h-3 text-emerald-300" /> يوميات تجلي
          </span>
        </div>
      </SectionHeader>

      <Tabs dir="rtl" defaultValue="crafter" className="w-full">
        <TabsList className="glass-card p-1.5 h-auto flex flex-wrap gap-1 w-full justify-center">
          <TabsTrigger
            value="crafter"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Wand2 className="w-4 h-4" />
            <span className="hidden sm:inline">صياغة النية</span>
            <span className="sm:hidden">النية</span>
          </TabsTrigger>
          <TabsTrigger
            value="affirmations"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Sun className="w-4 h-4" />
            <span className="hidden sm:inline">التأكيدات اليومية</span>
            <span className="sm:hidden">التأكيدات</span>
          </TabsTrigger>
          <TabsTrigger
            value="loa"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <BookOpen className="w-4 h-4" />
            <span className="hidden sm:inline">قانون الجذب</span>
            <span className="sm:hidden">الجذب</span>
          </TabsTrigger>
          <TabsTrigger
            value="journal"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Calendar className="w-4 h-4" />
            <span className="hidden sm:inline">يوميات التجلي</span>
            <span className="sm:hidden">اليوميات</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="crafter" className="mt-6">
          <IntentionCrafterTab />
        </TabsContent>
        <TabsContent value="affirmations" className="mt-6">
          <DailyAffirmationsTab />
        </TabsContent>
        <TabsContent value="loa" className="mt-6">
          <LoaGuideTab />
        </TabsContent>
        <TabsContent value="journal" className="mt-6">
          <JournalTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}
