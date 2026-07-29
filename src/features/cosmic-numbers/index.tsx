'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sun, Circle,
  Hash,
  Infinity as InfinityIcon,
  RefreshCw,
  Calculator,
  Compass,
  Hexagon,
  Triangle,
  Search,
  Calendar,
  Eye,
} from 'lucide-react';
import { SectionHeader } from '@/shared/ui/section-header';
import { getSection } from '@/shared/lib/sections-data';
import {
  SACRED_NUMBERS,
  COSMIC_PATTERNS,
  REPEATING_NUMBER_MEANINGS,
  generateCosmicReport,
  type SacredNumber,
  type CosmicPattern,
  type RepeatingNumberMeaning,
} from '@/shared/lib/data/cosmic-numbers-data';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/shared/ui/tabs';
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

const sectionMeta = getSection('cosmicnumbers')!;

/* ============================================================
   Sacred Number Card (Tab 1)
   ============================================================ */
function SacredNumberCard({
  num,
  onClick,
}: {
  num: SacredNumber;
  onClick: () => void;
}) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.4 }}
      whileHover={{ y: -6, scale: 1.02 }}
      onClick={onClick}
      className="group glass-card p-5 text-center relative overflow-hidden w-full"
      
    >
      <div
        className="absolute -inset-1 -z-10 opacity-0 group-hover:opacity-30 blur-2xl transition-opacity duration-500"
        style={{
          background: 'radial-gradient(circle at center, #f0c040, transparent 70%)',
        }}
      />
      <div
        className="text-5xl font-bold text-gradient-gold mb-2 group-hover:scale-110 transition-transform"
        style={{ textShadow: '0 0 20px rgba(240,192,64,0.4)' }}
      >
        {num.arabicNumeral}
      </div>
      <h3 className="text-base font-bold text-gold mb-1">{num.arabicName}</h3>
      <p className="text-[11px] text-gray-400 line-clamp-2 leading-relaxed">
        {num.cosmicSignificance}
      </p>
    </motion.button>
  );
}

function SacredNumberDialog({
  num,
  open,
  onOpenChange,
}: {
  num: SacredNumber | null;
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  if (!num) return null;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl bg-[#0f0f1a] border-purple-500/30 text-white modal-scroll max-h-[90vh] overflow-x-hidden overflow-y-auto">
        <DialogHeader>
          <div className="text-center">
            <div
              className="text-7xl font-bold text-gradient-gold mb-2"
              style={{ textShadow: '0 0 30px rgba(240,192,64,0.5)' }}
            >
              {num.arabicNumeral}
            </div>
            <DialogTitle className="text-2xl text-gold">
              {num.arabicName}
            </DialogTitle>
            <DialogDescription className="text-gray-400 text-sm">
              {num.cosmicSignificance}
            </DialogDescription>
          </div>
        </DialogHeader>
        <div className="space-y-4" >
          <p className="text-gray-300 leading-relaxed text-sm">{num.description}</p>

          <div className="glass-card p-4 border-amber-500/20">
            <h4 className="text-amber-300 font-semibold mb-2 text-sm">المعنى الروحي</h4>
            <p className="text-xs text-gray-300 leading-relaxed">{num.spiritualMeaning}</p>
          </div>

          <div className="glass-card p-4 border-purple-500/20">
            <h4 className="text-purple-300 font-semibold mb-2 text-sm">الخصائص الرياضية</h4>
            <ul className="space-y-1.5">
              {num.mathProperties.map((p, i) => (
                <li key={i} className="text-xs text-gray-300 flex items-start gap-2">
                  <span className="text-purple-400 mt-0.5">●</span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-card p-4 border-emerald-500/20">
            <h4 className="text-emerald-300 font-semibold mb-2 text-sm">ظهوره في الطبيعة والتراث</h4>
            <div className="flex flex-wrap gap-2">
              {num.appearances.map((a) => (
                <span key={a} className="text-[11px] text-gray-200 px-2 py-1 rounded bg-emerald-500/10 border border-emerald-500/20">
                  {a}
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
   TAB 1: Sacred Numbers
   ============================================================ */
function SacredNumbersTab() {
  const [selected, setSelected] = React.useState<SacredNumber | null>(null);

  return (
    <div className="space-y-6" >
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gold mb-2">الأرقام المقدسة</h2>
        <p className="text-gray-400 text-sm max-w-2xl mx-auto">
          خمسة عشر رقما تحمل سر الكون، تتكرر في الأديان والطبيعة والرياضيات كشفرة إلهية
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {SACRED_NUMBERS.map((n) => (
          <SacredNumberCard key={n.number} num={n} onClick={() => setSelected(n)} />
        ))}
      </div>

      <SacredNumberDialog
        num={selected}
        open={!!selected}
        onOpenChange={(v) => !v && setSelected(null)}
      />
    </div>
  );
}

/* ============================================================
   TAB 2: Cosmic Patterns
   ============================================================ */
function CosmicPatternsTab() {
  const [selected, setSelected] = React.useState<CosmicPattern | null>(null);

  const patternIcons: Record<string, React.ReactNode> = React.useMemo(() => ({
    fibonacci: <InfinityIcon className="w-5 h-5" />,
    goldenratio: <Sun className="w-5 h-5" />,
    floweroflife: <Hexagon className="w-5 h-5" />,
    platonic: <Triangle className="w-5 h-5" />,
    fractal: <Hexagon className="w-5 h-5" />,
    torus: <Compass className="w-5 h-5" />,
    vesica: <Eye className="w-5 h-5" />,
    metatron: <Hexagon className="w-5 h-5" />,
  }), []);

  return (
    <div className="space-y-6" >
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gold mb-2">الأنماط الكونية</h2>
        <p className="text-gray-400 text-sm max-w-2xl mx-auto">
          ثمانية أنماط تحكم بنية الكون، من تسلسل فيبوناتشي إلى زهرة الحياة، تكشف أن الوجود رياضيات مقدسة
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {COSMIC_PATTERNS.map((p) => (
          <motion.button
            key={p.id}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: '-30px' }}
            transition={{ duration: 0.4 }}
            whileHover={{ y: -6, scale: 1.02 }}
            onClick={() => setSelected(p)}
            className="group glass-card p-5 text-start relative overflow-hidden w-full"
            
          >
            <div
              className="absolute -inset-1 -z-10 opacity-0 group-hover:opacity-30 blur-2xl transition-opacity duration-500"
              style={{
                background: 'radial-gradient(circle at center, #8b5cf6, transparent 70%)',
              }}
            />
            <div className="flex items-start gap-3 mb-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500/30 to-amber-500/20 flex items-center justify-center text-gold">
                {patternIcons[p.id] || <Hexagon className="w-5 h-5" />}
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-gold">{p.arabicName}</h3>
                <p className="text-[10px] text-gray-400">{p.arabicFormula}</p>
              </div>
            </div>
            <p className="text-xs text-gray-400 line-clamp-3 leading-relaxed mb-2">
              {p.description}
            </p>
            <div className="flex items-center gap-2 text-[10px] text-amber-300">
              <span className="font-mono">{p.arabicValue}</span>
            </div>
          </motion.button>
        ))}
      </div>

      <Dialog open={!!selected} onOpenChange={(v) => !v && setSelected(null)}>
        <DialogContent className="max-w-2xl bg-[#0f0f1a] border-purple-500/30 text-white modal-scroll max-h-[90vh] overflow-x-hidden overflow-y-auto">
          {selected && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl text-gold flex items-center gap-2">
                  {patternIcons[selected.id] || <Hexagon className="w-6 h-6" />}
                  {selected.arabicName}
                </DialogTitle>
                <DialogDescription className="text-gray-400 text-sm">
                  {selected.name}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4" >
                <div className="glass-card p-4 border-purple-500/20">
                  <h4 className="text-purple-300 font-semibold mb-2 text-sm">الصيغة الرياضية</h4>
                  <p className="text-xs text-gold font-mono mb-1">{selected.arabicFormula}</p>
                  <p className="text-xs text-gray-400">{selected.arabicValue}</p>
                </div>

                <p className="text-gray-300 leading-relaxed text-sm">{selected.description}</p>

                <div className="glass-card p-4 border-emerald-500/20">
                  <h4 className="text-emerald-300 font-semibold mb-2 text-sm">ظهوره في الطبيعة</h4>
                  <ul className="space-y-1.5">
                    {selected.occurrences.map((o, i) => (
                      <li key={i} className="text-xs text-gray-300 flex items-start gap-2">
                        <span className="text-emerald-400 mt-0.5">●</span>
                        <span>{o}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="glass-card p-4 border-amber-500/20">
                  <h4 className="text-amber-300 font-semibold mb-2 text-sm">المعنى الكوني</h4>
                  <p className="text-xs text-gray-300 leading-relaxed">{selected.meaning}</p>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

/* ============================================================
   TAB 3: Repeating Numbers
   ============================================================ */
function RepeatingNumbersTab() {
  const [query, setQuery] = React.useState('');
  const [result, setResult] = React.useState<RepeatingNumberMeaning | null>(null);
  const [searched, setSearched] = React.useState(false);

  const handleSearch = () => {
    const q = query.trim();
    if (!q) {
      toast.error('أدخل الرقم الذي تراه متكررا');
      return;
    }
    // Normalize - remove any non-digit characters for matching
    const cleaned = q.replace(/[^\d]/g, '');
    const found = REPEATING_NUMBER_MEANINGS.find(
      (r) => r.number === cleaned || r.number === q
    );
    if (found) {
      setResult(found);
      setSearched(true);
      toast.success('تم العثور على رسالة الكون');
    } else {
      // Try reverse Arabic numerals
      const arabicToLatin: Record<string, string> = {
        '0': '0', '1': '1', '2': '2', '3': '3', '4': '4',
        '5': '5', '6': '6', '7': '7', '8': '8', '9': '9',
      };
      const reverseCleaned = q.split('').map((c) => arabicToLatin[c] || c).join('').replace(/[^\d]/g, '');
      const reverseFound = REPEATING_NUMBER_MEANINGS.find(
        (r) => r.number === reverseCleaned
      );
      if (reverseFound) {
        setResult(reverseFound);
        setSearched(true);
        toast.success('تم العثور على رسالة الكون');
      } else {
        setResult(null);
        setSearched(true);
        toast.error('لم نجد هذا الرقم في قاعدة بياناتنا، جرب رقما آخر');
      }
    }
  };

  return (
    <div className="space-y-6" >
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gold mb-2">التزامن الرقمي</h2>
        <p className="text-gray-400 text-sm max-w-2xl mx-auto">
          هل ترى رقما يتكرر أمامك مرارا؟ الكون يرسل لك رسالة، اكتب الرقم لتفهم معناه
        </p>
      </div>

      <div className="glass-card glow-border p-6">
        <label className="text-sm text-gray-300 mb-2 block">
          أدخل الرقم المتكرر (مثل 111 أو 12:12 أو 777)
        </label>
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="111"
          className="glass-input h-14 text-2xl text-center font-mono"
          style={{ direction: 'ltr' }}
          onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
        />
        <div className="flex gap-3 mt-4 justify-center">
          <Button
            onClick={handleSearch}
            className="btn-gradient-gold h-12 px-6 font-semibold"
          >
            <Search className="w-4 h-4 ms-2" />
            ابحث عن الرسالة
          </Button>
          {result && (
            <Button
              onClick={() => {
                setQuery('');
                setResult(null);
                setSearched(false);
              }}
              variant="outline"
              className="h-12 px-6 border-purple-500/40 hover:bg-purple-500/10"
            >
              <RefreshCw className="w-4 h-4 ms-2" />
              بحث جديد
            </Button>
          )}
        </div>
        <p className="text-[11px] text-gray-500 mt-3 text-center">
          يمكنك إدخال الرقم بالعربية أو الإنجليزية
        </p>
      </div>

      <AnimatePresence mode="wait">
        {result && (
          <motion.div
            key={result.number}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="glass-card glow-border p-6 text-center"
          >
            <div
              className="text-7xl font-bold text-gradient-gold mb-3"
              style={{ textShadow: '0 0 40px rgba(240,192,64,0.5)' }}
            >
              {result.arabicNumeral}
            </div>
            <Badge className="bg-purple-500/20 text-purple-200 border-purple-500/40 mb-4">
              {result.arabicCategory}
            </Badge>
            <h3 className="text-xl font-bold text-gold mb-3">
              {result.message}
            </h3>
            <p className="text-gray-300 leading-relaxed mb-5 max-w-2xl mx-auto">
              {result.description}
            </p>
            <div className="glass-card p-4 border-emerald-500/20 max-w-2xl mx-auto">
              <h4 className="text-emerald-300 font-semibold mb-2 text-sm flex items-center justify-center gap-2">
                <Compass className="w-4 h-4" /> ماذا تفعل
              </h4>
              <p className="text-sm text-gray-300 leading-relaxed">
                {result.action}
              </p>
            </div>
          </motion.div>
        )}

        {searched && !result && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="glass-card p-6 text-center"
          >
            <p className="text-gray-400 text-sm">
              لم نعثر على هذا الرقم، جرب رقما آخر أو اطّلع على الأرقام المتاحة بالأسفل
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Quick access grid */}
      {!result && (
        <div>
          <h3 className="text-sm text-gray-400 mb-3 text-center">
            أو اختر من الأرقام الكونية الشائعة
          </h3>
          <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-2">
            {REPEATING_NUMBER_MEANINGS.map((rn) => (
              <motion.button
                key={rn.number}
                whileHover={{ y: -3, scale: 1.05 }}
                onClick={() => {
                  setQuery(rn.number);
                  setResult(rn);
                  setSearched(true);
                }}
                className="glass-card p-3 text-center hover:border-gold/40"
              >
                <div className="text-2xl font-bold text-gradient-gold">
                  {rn.arabicNumeral}
                </div>
                <p className="text-[9px] text-gray-400 mt-1 line-clamp-1">
                  {rn.arabicCategory}
                </p>
              </motion.button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================================================
   TAB 4: Cosmic Calculator
   ============================================================ */
function CosmicCalculatorTab() {
  const [day, setDay] = React.useState('');
  const [month, setMonth] = React.useState('');
  const [year, setYear] = React.useState('');
  const [name, setName] = React.useState('');
  const [report, setReport] = React.useState<ReturnType<typeof generateCosmicReport> | null>(null);

  const handleCalculate = () => {
    const d = parseInt(day, 10);
    const m = parseInt(month, 10);
    const y = parseInt(year, 10);

    if (!d || !m || !y) {
      toast.error('أدخل تاريخ ميلاد كامل');
      return;
    }
    if (d < 1 || d > 31) {
      toast.error('أدخل يوما صحيحا بين 1 و 31');
      return;
    }
    if (m < 1 || m > 12) {
      toast.error('أدخل شهرا صحيحا بين 1 و 12');
      return;
    }
    if (y < 1900 || y > 2100) {
      toast.error('أدخل سنة صحيحة بين 1900 و 2100');
      return;
    }
    if (!name.trim()) {
      toast.error('أدخل اسمك الكامل');
      return;
    }
    const r = generateCosmicReport(d, m, y, name.trim());
    setReport(r);
    toast.success('تم حساب أرقامك الكونية');
  };

  const handleReset = () => {
    setDay('');
    setMonth('');
    setYear('');
    setName('');
    setReport(null);
  };

  return (
    <div className="space-y-6" >
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gold mb-2">حاسبة الرقم الكوني</h2>
        <p className="text-gray-400 text-sm max-w-2xl mx-auto">
          احسب خمسة أرقام كونية من تاريخ ميلادك واسمك، كل واحد يكشف بعدا مختلفا من شخصيتك
        </p>
      </div>

      <div className="glass-card glow-border p-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
          <div>
            <label className="text-sm text-gray-300 mb-2 block">اليوم</label>
            <Input
              value={day}
              onChange={(e) => setDay(e.target.value)}
              type="number"
              placeholder="1"
              className="glass-input h-12 text-center text-lg"
              style={{ direction: 'ltr' }}
            />
          </div>
          <div>
            <label className="text-sm text-gray-300 mb-2 block">الشهر</label>
            <Input
              value={month}
              onChange={(e) => setMonth(e.target.value)}
              type="number"
              placeholder="1"
              className="glass-input h-12 text-center text-lg"
              style={{ direction: 'ltr' }}
            />
          </div>
          <div>
            <label className="text-sm text-gray-300 mb-2 block">السنة</label>
            <Input
              value={year}
              onChange={(e) => setYear(e.target.value)}
              type="number"
              placeholder="1990"
              className="glass-input h-12 text-center text-lg"
              style={{ direction: 'ltr' }}
            />
          </div>
        </div>
        <div className="mb-4">
          <label className="text-sm text-gray-300 mb-2 block">الاسم الكامل</label>
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="مثال: محمد أحمد علي"
            className="glass-input h-12 text-lg"
            
          />
        </div>
        <div className="flex flex-wrap gap-3 justify-center">
          <Button
            onClick={handleCalculate}
            className="btn-gradient-gold h-12 px-6 font-semibold"
          >
            <Calculator className="w-4 h-4 ms-2" />
            احسب الأرقام الكونية
          </Button>
          {report && (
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

      <AnimatePresence mode="wait">
        {report && (
          <motion.div
            key={`${report.lifePath}-${report.destiny}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-4"
          >
            {/* Five Numbers Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              <CosmicNumberCard
                title="رقم المسار"
                icon={<Compass className="w-4 h-4" />}
                value={report.arabicLifePath}
                description={report.interpretations.lifePath}
                color="purple"
              />
              <CosmicNumberCard
                title="رقم القدر"
                icon={<Sun className="w-4 h-4" />}
                value={report.arabicDestiny}
                description={report.interpretations.destiny}
                color="gold"
              />
              <CosmicNumberCard
                title="رقم الروح"
                icon={<Heart className="w-4 h-4" />}
                value={report.arabicSoulUrge}
                description={report.interpretations.soulUrge}
                color="pink"
              />
              <CosmicNumberCard
                title="رقم الشخصية"
                icon={<Eye className="w-4 h-4" />}
                value={report.arabicPersonality}
                description={report.interpretations.personality}
                color="emerald"
              />
              <CosmicNumberCard
                title="رقم الميلاد"
                icon={<Calendar className="w-4 h-4" />}
                value={report.arabicBirthDay}
                description={report.interpretations.birthDay}
                color="sky"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!report && (
        <div className="glass-card p-6">
          <h3 className="text-gold font-semibold mb-4 text-sm text-center">ما هي الأرقام الكونية الخمسة؟</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            <div className="glass-card p-4">
              <div className="flex items-center gap-2 mb-2">
                <Compass className="w-4 h-4 text-purple-300" />
                <h4 className="text-sm font-bold text-gold">رقم المسار</h4>
              </div>
              <p className="text-[11px] text-gray-400 leading-relaxed">
                أهم رقم في حياتك، يحسب من تاريخ ميلادك ويكشف دربك الكوني ومهمتك في الحياة
              </p>
            </div>
            <div className="glass-card p-4">
              <div className="flex items-center gap-2 mb-2">
                <Sun className="w-4 h-4 text-amber-300" />
                <h4 className="text-sm font-bold text-gold">رقم القدر</h4>
              </div>
              <p className="text-[11px] text-gray-400 leading-relaxed">
                يحسب من اسمك الكامل ويكشف ما قدرت لك أن تحققه في هذه الحياة من إنجازات
              </p>
            </div>
            <div className="glass-card p-4">
              <div className="flex items-center gap-2 mb-2">
                <Heart className="w-4 h-4 text-pink-300" />
                <h4 className="text-sm font-bold text-gold">رقم الروح</h4>
              </div>
              <p className="text-[11px] text-gray-400 leading-relaxed">
                يحسب من حروف العلة في اسمك ويكشف رغبات روحك الأعمق ودوافعك الداخلية
              </p>
            </div>
            <div className="glass-card p-4">
              <div className="flex items-center gap-2 mb-2">
                <Eye className="w-4 h-4 text-emerald-300" />
                <h4 className="text-sm font-bold text-gold">رقم الشخصية</h4>
              </div>
              <p className="text-[11px] text-gray-400 leading-relaxed">
                يحسب من الحروف الساكنة في اسمك ويكشف كيف يراك الآخرون من الخارج
              </p>
            </div>
            <div className="glass-card p-4">
              <div className="flex items-center gap-2 mb-2">
                <Calendar className="w-4 h-4 text-sky-300" />
                <h4 className="text-sm font-bold text-gold">رقم الميلاد</h4>
              </div>
              <p className="text-[11px] text-gray-400 leading-relaxed">
                يحسب من يوم ميلادك فقط ويكشف موهبتك الطبيعية الفطرية التي وُلدت بها
              </p>
            </div>
            <div className="glass-card p-4 border-amber-500/20">
              <div className="flex items-center gap-2 mb-2">
                <Hash className="w-4 h-4 text-amber-300" />
                <h4 className="text-sm font-bold text-gold">ملاحظة</h4>
              </div>
              <p className="text-[11px] text-gray-400 leading-relaxed">
                الأرقام 11 و 22 و 33 أرقام رئيسية لا تُختزل، تحمل طاقة كونية مضاعفة
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Heart({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" width="1em" height="1em">
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  );
}

function CosmicNumberCard({
  title,
  icon,
  value,
  description,
  color,
}: {
  title: string;
  icon: React.ReactNode;
  value: string;
  description: string;
  color: 'purple' | 'gold' | 'pink' | 'emerald' | 'sky';
}) {
  const colorMap: Record<typeof color, string> = {
    purple: 'from-purple-500/30 to-purple-700/20 text-purple-200',
    gold: 'from-amber-500/30 to-yellow-600/20 text-amber-200',
    pink: 'from-pink-500/30 to-rose-700/20 text-pink-200',
    emerald: 'from-emerald-500/30 to-teal-700/20 text-emerald-200',
    sky: 'from-sky-500/30 to-blue-700/20 text-sky-200',
  };
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass-card p-4 text-center"
    >
      <div className={cn('w-10 h-10 rounded-xl bg-gradient-to-br flex items-center justify-center mx-auto mb-2', colorMap[color])}>
        {icon}
      </div>
      <p className="text-[11px] text-gray-400 mb-1">{title}</p>
      <div
        className="text-4xl font-bold text-gradient-gold mb-2"
        style={{ textShadow: '0 0 20px rgba(240,192,64,0.4)' }}
      >
        {value}
      </div>
      <p className="text-[10px] text-gray-300 leading-relaxed line-clamp-4">
        {description}
      </p>
    </motion.div>
  );
}

/* ============================================================
   MAIN: CosmicNumbersSection
   ============================================================ */
export function CosmicNumbersSection() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8" >
      <SectionHeader section={sectionMeta}>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs">
          <span className="tag-chip flex items-center gap-1">
            <Circle className="w-3 h-3 text-purple-300" /> الأرقام المقدسة
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Hexagon className="w-3 h-3 text-amber-300" /> الأنماط الكونية
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Eye className="w-3 h-3 text-pink-300" /> التزامن الرقمي
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Calculator className="w-3 h-3 text-emerald-300" /> حاسبة الرقم الكوني
          </span>
        </div>
      </SectionHeader>

      <Tabs dir="rtl" defaultValue="sacred" className="w-full">
        <TabsList className="glass-card p-1.5 h-auto flex flex-wrap gap-1 w-full justify-center">
          <TabsTrigger
            value="sacred"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Sun className="w-4 h-4" />
            <span className="hidden sm:inline">الأرقام المقدسة</span>
            <span className="sm:hidden">المقدسة</span>
          </TabsTrigger>
          <TabsTrigger
            value="patterns"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Hexagon className="w-4 h-4" />
            <span className="hidden sm:inline">الأنماط الكونية</span>
            <span className="sm:hidden">الأنماط</span>
          </TabsTrigger>
          <TabsTrigger
            value="sync"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Eye className="w-4 h-4" />
            <span className="hidden sm:inline">التزامن الرقمي</span>
            <span className="sm:hidden">التزامن</span>
          </TabsTrigger>
          <TabsTrigger
            value="calculator"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Calculator className="w-4 h-4" />
            <span className="hidden sm:inline">حاسبة الرقم الكوني</span>
            <span className="sm:hidden">الحاسبة</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="sacred" className="mt-6">
          <SacredNumbersTab />
        </TabsContent>
        <TabsContent value="patterns" className="mt-6">
          <CosmicPatternsTab />
        </TabsContent>
        <TabsContent value="sync" className="mt-6">
          <RepeatingNumbersTab />
        </TabsContent>
        <TabsContent value="calculator" className="mt-6">
          <CosmicCalculatorTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}
