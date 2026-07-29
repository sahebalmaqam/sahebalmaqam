'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calculator,
  Hash,
  Type,
  Sun, Circle,
  RefreshCw,
  Heart,
  Zap,
  Compass,
  Activity,
} from 'lucide-react';
import { SectionHeader } from '@/shared/ui/section-header';
import { getSection } from '@/shared/lib/sections-data';
import {
  LIFE_PATH_NUMBERS,
  MASTER_NUMBERS,
  ARABIC_ABJAD,
  REPEATING_NUMBERS,
  ARABIC_MONTHS,
  getDaysInMonth,
  calculateLifePathNumber,
  calculateNameValue,
  getNumberMeta,
  getNameNumberMeaning,
  toArabicNumeral,
  type LifePathNumber,
} from '@/shared/lib/data/numerology-data';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/shared/ui/tabs';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/ui/select';
import { Button } from '@/shared/ui/button';

import { Input } from '@/shared/ui/input';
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

const sectionMeta = getSection('numerology')!;

/* ============================================================
   Number Display Circle (large circular number)
   ============================================================ */
function NumberCircle({
  number: _number,
  arabicNumeral,
  isMaster = false,
  size = 'lg',
}: {
  number: number;
  arabicNumeral: string;
  isMaster?: boolean;
  size?: 'lg' | 'md';
}) {
  const dim = size === 'lg' ? 'w-48 h-48' : 'w-32 h-32';
  const text = size === 'lg' ? 'text-7xl' : 'text-5xl';
  return (
    <motion.div
      initial={{ scale: 0, rotate: -180, opacity: 0 }}
      animate={{ scale: 1, rotate: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 160, damping: 14 }}
      className={cn('relative', dim)}
    >
      {/* Outer static glow ring */}
      <div
        className="absolute inset-0 rounded-full opacity-70"
        style={{
          background: isMaster
            ? 'conic-gradient(from 0deg, #f0c040, #8b5cf6, #ec4899, #f0c040)'
            : 'conic-gradient(from 0deg, #8b5cf6, #06b6d4, #8b5cf6)',
          filter: 'blur(8px)',
        }}
      />
      {/* Inner solid circle */}
      <div
        className={cn(
          'absolute inset-2 rounded-full flex items-center justify-center backdrop-blur-md',
          isMaster
            ? 'bg-gradient-to-br from-yellow-500/20 to-purple-600/20'
            : 'bg-gradient-to-br from-purple-600/20 to-cyan-500/20'
        )}
        style={{
          boxShadow: isMaster
            ? '0 0 60px rgba(240,192,64,0.4), inset 0 0 30px rgba(240,192,64,0.15)'
            : '0 0 50px rgba(139,92,246,0.4), inset 0 0 25px rgba(6,182,212,0.15)',
        }}
      >
        <div className="text-center">
          <div
            className={cn(
              'font-bold text-white',
              text,
              isMaster ? 'text-gradient-gold' : 'text-gradient-purple'
            )}
            style={{
              textShadow: isMaster
                ? '0 0 30px rgba(240,192,64,0.6)'
                : '0 0 30px rgba(139,92,246,0.6)',
            }}
          >
            {arabicNumeral}
          </div>
          {isMaster && (
            <div className="text-[10px] text-yellow-300/80 mt-1 tracking-widest">
              رقم رئيس
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

/* ============================================================
   Number Meaning Card (for Tab 2 grid)
   ============================================================ */
function NumberCard({
  data,
  index,
  onClick,
}: {
  data: LifePathNumber;
  index: number;
  onClick: () => void;
}) {
  const isMaster = data.number > 9;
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
      {/* Hover glow */}
      <div
        className="absolute -inset-1 -z-10 opacity-0 group-hover:opacity-30 blur-2xl transition-opacity duration-500"
        style={{
          background: isMaster
            ? 'radial-gradient(circle at center, #f0c040, transparent 70%)'
            : 'radial-gradient(circle at center, #8b5cf6, transparent 70%)',
        }}
      />
      {/* Number + name header */}
      <div className="flex items-start justify-between mb-3">
        <div
          className={cn(
            'w-14 h-14 rounded-2xl flex items-center justify-center font-bold text-2xl',
            isMaster
              ? 'bg-gradient-to-br from-yellow-500/30 to-purple-600/30 text-gold'
              : 'bg-gradient-to-br from-purple-600/30 to-cyan-500/30 text-white'
          )}
          style={{
            boxShadow: isMaster
              ? '0 0 20px rgba(240,192,64,0.3)'
              : '0 0 20px rgba(139,92,246,0.3)',
          }}
        >
          {data.arabicNumeral}
        </div>
        {isMaster && (
          <Badge className="bg-yellow-500/20 text-yellow-300 border-yellow-500/30 text-[10px]">
            رئيس
          </Badge>
        )}
      </div>
      <h3 className="text-xl font-bold text-gold mb-1 group-hover:text-yellow-300 transition-colors">
        {data.name}
      </h3>
      {/* Traits chips */}
      <div className="flex flex-wrap gap-1 mt-2">
        {data.traits.slice(0, 3).map((t) => (
          <span key={t} className="tag-chip text-[10px] py-0.5 px-2">
            {t}
          </span>
        ))}
      </div>
      {/* Preview description */}
      <p className="text-xs text-gray-400 mt-3 line-clamp-2 leading-relaxed">
        {data.description}
      </p>
    </motion.button>
  );
}

/* ============================================================
   Number Detail Dialog
   ============================================================ */
function NumberDetailDialog({
  data,
  open,
  onOpenChange,
}: {
  data: LifePathNumber | null;
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  if (!data) return null;
  const isMaster = data.number > 9;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl bg-[#0f0f1a] border-purple-500/30 text-white modal-scroll max-h-[90vh] overflow-x-hidden overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center gap-4 mb-2">
            <div
              className={cn(
                'w-16 h-16 rounded-2xl flex items-center justify-center font-bold text-3xl',
                isMaster
                  ? 'bg-gradient-to-br from-yellow-500/30 to-purple-600/30 text-gold'
                  : 'bg-gradient-to-br from-purple-600/30 to-cyan-500/30 text-white'
              )}
            >
              {data.arabicNumeral}
            </div>
            <div>
              <DialogTitle className="text-2xl text-gold">
                {data.name}
              </DialogTitle>
              <DialogDescription className="text-gray-400 text-sm">
                رقم المسار {data.arabicNumeral}
                {isMaster ? ' - رقم رئيس' : ''}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-4" >
          {/* Description */}
          <div className="glass-card p-4">
            <p className="text-gray-300 leading-relaxed text-sm">
              {data.description}
            </p>
          </div>

          {/* Traits */}
          <div>
            <h4 className="text-gold font-semibold mb-2 text-sm">السمات</h4>
            <div className="flex flex-wrap gap-2">
              {data.traits.map((t) => (
                <span key={t} className="tag-chip text-xs">
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Strengths & Challenges grid */}
          <div className="grid md:grid-cols-2 gap-3">
            <div className="glass-card p-4 border-emerald-500/20">
              <h4 className="text-emerald-400 font-semibold mb-2 text-sm flex items-center gap-2">
                <Zap className="w-4 h-4" /> نقاط القوة
              </h4>
              <ul className="space-y-2">
                {data.strengths.map((s, i) => (
                  <li
                    key={i}
                    className="text-xs text-gray-300 flex items-start gap-2"
                  >
                    <span className="text-emerald-400 mt-0.5">◆</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="glass-card p-4 border-rose-500/20">
              <h4 className="text-rose-400 font-semibold mb-2 text-sm flex items-center gap-2">
                <Activity className="w-4 h-4" /> التحديات
              </h4>
              <ul className="space-y-2">
                {data.challenges.map((c, i) => (
                  <li
                    key={i}
                    className="text-xs text-gray-300 flex items-start gap-2"
                  >
                    <span className="text-rose-400 mt-0.5">◆</span>
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Compatible numbers */}
          <div>
            <h4 className="text-gold font-semibold mb-2 text-sm flex items-center gap-2">
              <Heart className="w-4 h-4" /> الأرقام المتوافقة
            </h4>
            <div className="flex flex-wrap gap-2">
              {data.compatibleNumbers.map((n) => (
                <span
                  key={n}
                  className="px-3 py-1 rounded-lg bg-purple-500/20 border border-purple-500/30 text-purple-200 text-sm font-semibold"
                >
                  {n}
                </span>
              ))}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

/* ============================================================
   TAB 1: Life Path Calculator
   ============================================================ */
function LifePathTab() {
  const [day, setDay] = React.useState<string>('');
  const [month, setMonth] = React.useState<string>('');
  const [year, setYear] = React.useState<string>('');
  const [result, setResult] = React.useState<{
    num: number;
    meta: LifePathNumber;
  } | null>(null);
  const [calculating, setCalculating] = React.useState(false);
  const calcTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useEffect(() => {
    return () => { if (calcTimerRef.current) clearTimeout(calcTimerRef.current); };
  }, []);

  const handleCalculate = () => {
    if (!day || !month || !year) {
      toast.error('يرجى إدخال تاريخ الميلاد كاملا');
      return;
    }
    const d = Number(day);
    const m = Number(month);
    const y = Number(year);
    if (d < 1 || d > 31 || m < 1 || m > 12 || y < 1900 || y > 2100) {
      toast.error('تاريخ الميلاد غير صحيح');
      return;
    }
    if (calcTimerRef.current) clearTimeout(calcTimerRef.current);
    setCalculating(true);
    calcTimerRef.current = setTimeout(() => {
      const num = calculateLifePathNumber(d, m, y);
      const meta = getNumberMeta(num);
      if (meta) {
        setResult({ num, meta });
      }
      setCalculating(false);
    }, 600);
  };

  const handleReset = () => {
    setDay('');
    setMonth('');
    setYear('');
    setResult(null);
  };

  const daysInSelectedMonth = month
    ? getDaysInMonth(Number(month), year ? Number(year) : 1990)
    : 31;

  return (
    <div className="space-y-6" >
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gold mb-2">
          حاسبة رقم المسار
        </h2>
        <p className="text-gray-400 text-sm">
          رقم المسار هو خلاصة طاقة تاريخ ميلادك، يكشف مهمتك الكونية ودرسك في هذه الحياة
        </p>
      </div>

      {/* Input row */}
      <div className="glass-card glow-border p-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm text-gray-300 mb-2">اليوم</label>
            <Select value={day} onValueChange={setDay}>
              <SelectTrigger className="glass-input h-12">
                <SelectValue placeholder="اليوم" />
              </SelectTrigger>
              <SelectContent className="bg-[#0f0f1a] border-purple-500/30 max-h-72" >
                {Array.from({ length: daysInSelectedMonth }, (_, i) => (
                  <SelectItem key={i + 1} value={String(i + 1)}>
                    {toArabicNumeral(i + 1)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <label className="block text-sm text-gray-300 mb-2">الشهر</label>
            <Select value={month} onValueChange={setMonth}>
              <SelectTrigger className="glass-input h-12">
                <SelectValue placeholder="الشهر" />
              </SelectTrigger>
              <SelectContent className="bg-[#0f0f1a] border-purple-500/30 max-h-72" >
                {ARABIC_MONTHS.map((m, i) => (
                  <SelectItem key={i + 1} value={String(i + 1)}>
                    {m}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <label className="block text-sm text-gray-300 mb-2">السنة</label>
            <Select value={year} onValueChange={setYear}>
              <SelectTrigger className="glass-input h-12">
                <SelectValue placeholder="السنة" />
              </SelectTrigger>
              <SelectContent className="bg-[#0f0f1a] border-purple-500/30 max-h-72" >
                {Array.from({ length: 120 }, (_, i) => {
                  const y = new Date().getFullYear() - i;
                  return (
                    <SelectItem key={y} value={String(y)}>
                      {toArabicNumeral(y)}
                    </SelectItem>
                  );
                })}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 mt-5 justify-center">
          <Button
            onClick={handleCalculate}
            disabled={calculating}
            className="btn-gradient-gold h-12 px-6 font-semibold"
          >
            {calculating ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin ms-2" />
                يحسب الكون رقمك...
              </>
            ) : (
              <>
                <Calculator className="w-4 h-4 ms-2" />
                احسب رقم المسار
              </>
            )}
          </Button>
          {result && (
            <Button
              onClick={handleReset}
              variant="outline"
              className="h-12 px-6 border-purple-500/40 hover:bg-purple-500/10"
            >
              <RefreshCw className="w-4 h-4 ms-2" />
              حساب جديد
            </Button>
          )}
        </div>
      </div>

      {/* Result */}
      <AnimatePresence mode="wait">
        {result && (
          <motion.div
            key={result.num}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="glass-card glow-border p-8"
          >
            <div className="flex flex-col items-center text-center">
              <p className="text-gray-400 text-sm mb-4">رقم مسار حياتك هو</p>
              <NumberCircle
                number={result.num}
                arabicNumeral={result.meta.arabicNumeral}
                isMaster={result.num > 9}
              />
              <h3 className="text-3xl font-bold text-gradient-gold mt-6 mb-2">
                {result.meta.name}
              </h3>
              <p className="text-gray-300 leading-relaxed max-w-xl text-sm">
                {result.meta.description}
              </p>

              {/* Traits */}
              <div className="flex flex-wrap gap-2 justify-center mt-5">
                {result.meta.traits.map((t) => (
                  <span key={t} className="tag-chip text-xs">
                    {t}
                  </span>
                ))}
              </div>

              {/* Strengths & Challenges */}
              <div className="grid md:grid-cols-2 gap-4 w-full mt-6 text-start">
                <div className="glass-card p-4 border-emerald-500/20">
                  <h4 className="text-emerald-400 font-semibold mb-2 text-sm flex items-center gap-2">
                    <Zap className="w-4 h-4" /> نقاط القوة
                  </h4>
                  <ul className="space-y-1.5">
                    {result.meta.strengths.map((s, i) => (
                      <li
                        key={i}
                        className="text-xs text-gray-300 flex items-start gap-2"
                      >
                        <span className="text-emerald-400 mt-0.5">◆</span>
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="glass-card p-4 border-rose-500/20">
                  <h4 className="text-rose-400 font-semibold mb-2 text-sm flex items-center gap-2">
                    <Activity className="w-4 h-4" /> التحديات
                  </h4>
                  <ul className="space-y-1.5">
                    {result.meta.challenges.map((c, i) => (
                      <li
                        key={i}
                        className="text-xs text-gray-300 flex items-start gap-2"
                      >
                        <span className="text-rose-400 mt-0.5">◆</span>
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Compatible numbers */}
              <div className="mt-5 text-start w-full">
                <h4 className="text-gold font-semibold mb-2 text-sm flex items-center gap-2">
                  <Heart className="w-4 h-4" /> الأرقام المتوافقة معك
                </h4>
                <div className="flex flex-wrap gap-2">
                  {result.meta.compatibleNumbers.map((n) => (
                    <span
                      key={n}
                      className="px-3 py-1 rounded-lg bg-purple-500/20 border border-purple-500/30 text-purple-200 text-sm font-semibold"
                    >
                      {n}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ============================================================
   TAB 2: Number Meanings Grid
   ============================================================ */
function MeaningsTab() {
  const [selected, setSelected] = React.useState<LifePathNumber | null>(null);
  const [filter, setFilter] = React.useState<'all' | 'basic' | 'master'>(
    'all'
  );

  const numbers = React.useMemo(
    () =>
      filter === 'basic'
        ? LIFE_PATH_NUMBERS
        : filter === 'master'
        ? MASTER_NUMBERS
        : [...LIFE_PATH_NUMBERS, ...MASTER_NUMBERS],
    [filter]
  );

  return (
    <div className="space-y-6" >
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gold mb-2">معاني الأرقام</h2>
        <p className="text-gray-400 text-sm">
          تعرف على طاقة كل رقم من 1 إلى 9 والأرقام الرئيسية 11 و22 و33
        </p>
      </div>

      {/* Filter */}
      <div className="flex flex-wrap gap-2 justify-center">
        {[
          { id: 'all', label: 'الكل' },
          { id: 'basic', label: 'الأرقام الأساسية 1-9' },
          { id: 'master', label: 'الأرقام الرئيسية' },
        ].map((f) => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id as typeof filter)}
            className={cn(
              'px-4 py-2 rounded-full text-sm transition-all',
              filter === f.id
                ? 'btn-gradient-purple text-white'
                : 'glass-card text-gray-300 hover:text-white'
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
      >
        <AnimatePresence mode="popLayout">
          {numbers.map((n, i) => (
            <NumberCard
              key={n.number}
              data={n}
              index={i}
              onClick={() => setSelected(n)}
            />
          ))}
        </AnimatePresence>
      </motion.div>

      <NumberDetailDialog
        data={selected}
        open={!!selected}
        onOpenChange={(v) => !v && setSelected(null)}
      />
    </div>
  );
}

/* ============================================================
   TAB 3: Name Analysis
   ============================================================ */
function NameAnalysisTab() {
  const [name, setName] = React.useState('');
  const [result, setResult] = React.useState<{
    total: number;
    reduced: number;
    arabicReduced: string;
    meta?: LifePathNumber;
  } | null>(null);
  const [analyzing, setAnalyzing] = React.useState(false);
  const analyzeTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useEffect(() => {
    return () => { if (analyzeTimerRef.current) clearTimeout(analyzeTimerRef.current); };
  }, []);

  const handleAnalyze = () => {
    if (name.trim().length < 2) {
      toast.error('يرجى إدخال اسم صحيح');
      return;
    }
    if (analyzeTimerRef.current) clearTimeout(analyzeTimerRef.current);
    setAnalyzing(true);
    analyzeTimerRef.current = setTimeout(() => {
      const total = calculateNameValue(name);
      const { reduced, arabicReduced, meta } = getNameNumberMeaning(total);
      setResult({ total, reduced, arabicReduced, meta });
      setAnalyzing(false);
    }, 600);
  };

  const handleReset = () => {
    setName('');
    setResult(null);
  };

  // Letter-by-letter breakdown
  const breakdown = React.useMemo(() => {
    if (!result) return [];
    const cleaned = name.replace(/[\s\u064B-\u065F\u0670\u0640.,!?؟-]/g, '');
    const seen = new Map<string, number>();
    for (const ch of cleaned) {
      const v = ARABIC_ABJAD[ch] ?? 0;
      seen.set(ch, (seen.get(ch) ?? 0) + v);
    }
    // Return per-letter sequential breakdown
    return Array.from(cleaned).map((ch) => ({
      letter: ch,
      value: ARABIC_ABJAD[ch] ?? 0,
    }));
  }, [name, result]);

  return (
    <div className="space-y-6" >
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gold mb-2">تحليل الاسم</h2>
        <p className="text-gray-400 text-sm">
          احسب القيمة العددية لاسمك وفق نظام الجمل العربي واكتشف طاقته الروحية
        </p>
      </div>

      <div className="glass-card glow-border p-6">
        <label className="block text-sm text-gray-300 mb-2">
          اكتب اسمك الكامل (بالعربية)
        </label>
        <Input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="مثال: محمد أحمد"
          className="glass-input h-12 text-lg"
          
        />
        <div className="flex flex-wrap gap-3 mt-4 justify-center">
          <Button
            onClick={handleAnalyze}
            disabled={analyzing}
            className="btn-gradient-gold h-12 px-6 font-semibold"
          >
            {analyzing ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin ms-2" />
                يحلل الطاقة...
              </>
            ) : (
              <>
                <Type className="w-4 h-4 ms-2" />
                حلل الاسم
              </>
            )}
          </Button>
          {result && (
            <Button
              onClick={handleReset}
              variant="outline"
              className="h-12 px-6 border-purple-500/40 hover:bg-purple-500/10"
            >
              <RefreshCw className="w-4 h-4 ms-2" />
              اسم جديد
            </Button>
          )}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {result && (
          <motion.div
            key={result.reduced}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            {/* Big result */}
            <div className="glass-card glow-border p-8">
              <div className="flex flex-col items-center text-center">
                <p className="text-gray-400 text-sm mb-4">
                  القيمة العددية الكلية لاسمك
                </p>
                <div
                  className="text-6xl font-bold text-gradient-gold mb-2"
                  style={{ textShadow: '0 0 30px rgba(240,192,64,0.4)' }}
                >
                  {toArabicNumeral(result.total)}
                </div>
                <p className="text-gray-400 text-sm mb-4">
                  وعند اختزالها إلى رقمٍ واحد
                </p>
                <NumberCircle
                  number={result.reduced}
                  arabicNumeral={result.arabicReduced}
                  isMaster={result.reduced > 9}
                  size="md"
                />
                {result.meta && (
                  <>
                    <h3 className="text-2xl font-bold text-gradient-gold mt-5 mb-2">
                      {result.meta.name}
                    </h3>
                    <p className="text-gray-300 leading-relaxed max-w-xl text-sm">
                      {result.meta.description}
                    </p>
                  </>
                )}
              </div>
            </div>

            {/* Letter breakdown */}
            <div className="glass-card p-5">
              <h4 className="text-gold font-semibold mb-3 text-sm flex items-center gap-2">
                <Hash className="w-4 h-4" /> تفصيل حروف الاسم
              </h4>
              <div className="flex flex-wrap gap-2 max-h-60 overflow-y-auto">
                {breakdown.map((b, i) => (
                  <div
                    key={i}
                    className="flex flex-col items-center gap-1 px-3 py-2 rounded-lg bg-purple-500/10 border border-purple-500/20 min-w-[3rem]"
                  >
                    <span className="text-2xl font-bold text-white">
                      {b.letter}
                    </span>
                    <span className="text-xs text-purple-300">
                      {b.value > 0 ? toArabicNumeral(b.value) : '—'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ============================================================
   TAB 4: Repeating Numbers Messages
   ============================================================ */
function RepeatingNumbersTab() {
  const [selected, setSelected] = React.useState<
    (typeof REPEATING_NUMBERS)[number] | null
  >(null);

  return (
    <div className="space-y-6" >
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gold mb-2">رسائل الأرقام</h2>
        <p className="text-gray-400 text-sm">
          عندما تتكرر الأرقام أمامك مراراً فإن الكون يهمس لك برسالة، تعلم قراءتها
        </p>
      </div>

      {/* Grid of repeating numbers */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {REPEATING_NUMBERS.map((rn, i) => (
          <motion.button
            key={rn.number}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: '-30px' }}
            transition={{ duration: 0.4, delay: i * 0.04 }}
            whileHover={{ y: -6, scale: 1.03 }}
            onClick={() => setSelected(rn)}
            className="group glass-card p-6 text-center relative overflow-hidden"
          >
            <div className="absolute -inset-1 -z-10 opacity-0 group-hover:opacity-30 blur-2xl transition-opacity duration-500 bg-radial-gradient"
              style={{
                background:
                  'radial-gradient(circle at center, #f0c040, transparent 70%)',
              }}
            />
            <div
              className="text-4xl font-bold text-gradient-gold mb-2 group-hover:scale-110 transition-transform"
              style={{ textShadow: '0 0 20px rgba(240,192,64,0.4)' }}
            >
              {rn.arabicNumeral}
            </div>
            <p className="text-[11px] text-gray-400 line-clamp-2 leading-relaxed">
              {rn.meaning.split('،')[0]}
            </p>
          </motion.button>
        ))}
      </div>

      {/* Detail dialog */}
      <Dialog
        open={!!selected}
        onOpenChange={(v) => !v && setSelected(null)}
      >
        <DialogContent className="max-w-xl bg-[#0f0f1a] border-yellow-500/30 text-white modal-scroll max-h-[85vh] overflow-x-hidden overflow-y-auto">
          <DialogHeader>
            <div className="text-center">
              <div
                className="text-7xl font-bold text-gradient-gold mb-3"
                style={{ textShadow: '0 0 40px rgba(240,192,64,0.5)' }}
              >
                {selected?.arabicNumeral}
              </div>
              <DialogTitle className="text-xl text-gold">
                رسالة كونية
              </DialogTitle>
            </div>
          </DialogHeader>
          {selected && (
            <div
              className="space-y-4 mt-4"
              
            >
              <div className="glass-card p-4 border-yellow-500/20">
                <h4 className="text-yellow-300 font-semibold mb-2 text-sm flex items-center gap-2">
                  <Sun className="w-4 h-4" /> المعنى
                </h4>
                <p className="text-gray-300 leading-relaxed text-sm">
                  {selected.meaning}
                </p>
              </div>
              <div className="glass-card p-4 border-purple-500/20">
                <h4 className="text-purple-300 font-semibold mb-2 text-sm flex items-center gap-2">
                  <Compass className="w-4 h-4" /> ماذا تفعل
                </h4>
                <p className="text-gray-300 leading-relaxed text-sm">
                  {selected.action}
                </p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

/* ============================================================
   MAIN: NumerologySection
   ============================================================ */
export function NumerologySection() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8" >
      <SectionHeader section={sectionMeta}>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs">
          <span className="tag-chip flex items-center gap-1">
            <Calculator className="w-3 h-3 text-purple-300" /> حاسبة رقم المسار
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Hash className="w-3 h-3 text-yellow-300" /> نظام الجمل العربي
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Circle className="w-3 h-3 text-pink-300" /> رسائل الأرقام المكررة
          </span>
        </div>
      </SectionHeader>

      <Tabs dir="rtl" defaultValue="lifepath" className="w-full">
        <TabsList className="glass-card p-1.5 h-auto flex flex-wrap gap-1 w-full justify-center">
          <TabsTrigger
            value="lifepath"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Calculator className="w-4 h-4" />
            <span className="hidden sm:inline">حاسبة رقم المسار</span>
            <span className="sm:hidden">المسار</span>
          </TabsTrigger>
          <TabsTrigger
            value="meanings"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Hash className="w-4 h-4" />
            <span className="hidden sm:inline">معاني الأرقام</span>
            <span className="sm:hidden">المعاني</span>
          </TabsTrigger>
          <TabsTrigger
            value="name"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Type className="w-4 h-4" />
            <span className="hidden sm:inline">تحليل الاسم</span>
            <span className="sm:hidden">الاسم</span>
          </TabsTrigger>
          <TabsTrigger
            value="messages"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Sun className="w-4 h-4" />
            <span className="hidden sm:inline">رسائل الأرقام</span>
            <span className="sm:hidden">الرسائل</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="lifepath" className="mt-6">
          <LifePathTab />
        </TabsContent>
        <TabsContent value="meanings" className="mt-6">
          <MeaningsTab />
        </TabsContent>
        <TabsContent value="name" className="mt-6">
          <NameAnalysisTab />
        </TabsContent>
        <TabsContent value="messages" className="mt-6">
          <RepeatingNumbersTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}
