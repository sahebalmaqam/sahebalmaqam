'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calculator,
  Type,
  Layers,
  Heart,
  Hash,
  Sun,
  Moon,
  Flame,
  Droplets,
  Wind,
  Mountain,
  ArrowLeftRight,
  Circle,
} from 'lucide-react';
import { SectionHeader } from '@/shared/ui/section-header';
import { getSection } from '@/shared/lib/sections-data';
import {
  ARABIC_LETTERS,
  LETTER_DIVISIONS,
  calculateAbjad,
  calculateNameCompatibility,
  type ArabicLetter,
  type LetterDivision,
} from '@/shared/lib/data/abjad-data';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/shared/ui/tabs';
import { Button } from '@/shared/ui/button';
import { Input } from '@/shared/ui/input';
import { Badge } from '@/shared/ui/badge';
import { toast } from 'sonner';
import { cn } from '@/shared/lib/utils';

const sectionMeta = getSection('abjad')!;

// ============================================================
// Element / Planet Icon Resolver
// ============================================================
function PlanetIcon({ planet, className }: { planet: string; className?: string }) {
  const p = planet.trim();
  if (p.includes('الشمس')) return <Sun className={className} />;
  if (p.includes('القمر')) return <Moon className={className} />;
  if (p.includes('المريخ') || p.includes('المشتري') || p.includes('زحل') || p.includes('عطارد') || p.includes('الزهرة'))
    return <Circle className={className} />;
  return <Circle className={className} />;
}

function ElementIcon({ element, className }: { element: string; className?: string }) {
  const e = element.trim();
  if (e.includes('النار')) return <Flame className={className} />;
  if (e.includes('الماء')) return <Droplets className={className} />;
  if (e.includes('الهواء')) return <Wind className={className} />;
  if (e.includes('التراب')) return <Mountain className={className} />;
  return <Sun className={className} />;
}

// ============================================================
// Abjad Calculator Tab (Tab 1)
// ============================================================
function AbjadCalculatorTab() {
  const [text, setText] = React.useState('');
  const [result, setResult] = React.useState<ReturnType<typeof calculateAbjad> | null>(null);

  const handleCalc = () => {
    const trimmed = text.trim();
    if (!trimmed) {
      toast.error('أدخل نصا عربيا لتحسب قيمته');
      return;
    }
    const r = calculateAbjad(trimmed);
    if (r.letters.length === 0) {
      toast.error('لم يتم العثور على حروف عربية صالحة');
      return;
    }
    setResult(r);
  };

  return (
    <div className="max-w-4xl mx-auto" dir="rtl">
      <div className="glass-card glow-border p-6 mb-6">
        <div className="flex items-center gap-2 mb-4">
          <Type className="w-5 h-5 text-gold" />
          <h3 className="text-xl font-bold text-gold">حاسبة الجمل</h3>
        </div>
        <p className="text-sm text-gray-400 mb-4 leading-relaxed">
          أدخل أي كلمة أو اسم أو نص عربي ليحسب النظام قيمته بحروف الجمل الكبرى.
          تتعرض الحروف المشكلة (الهمزات والتاء المربوطة والألف المقصورة) إلى
          أصولها قبل الحساب.
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          <Input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="اكتب كلمة أو اسما عربيا هنا..."
            className="glass-input flex-1 text-lg"
            dir="rtl"
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleCalc();
            }}
          />
          <Button
            onClick={handleCalc}
            className="btn-gradient-purple px-6 font-semibold"
          >
            <Calculator className="w-5 h-5 ms-2" />
            احسب
          </Button>
        </div>
      </div>

      <AnimatePresence>
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-4"
          >
            {/* Letters breakdown */}
            {result.letters.length > 0 && (
              <div className="glass-card p-6">
                <div className="text-sm text-gold/80 mb-3">تفصيل الحروف</div>
                <div className="flex flex-wrap gap-2 justify-center">
                  {result.letters.map((l, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0.7 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.04 }}
                      className="w-16 h-20 rounded-xl bg-gradient-to-br from-purple-600/15 to-pink-500/15 border border-purple-400/20 flex flex-col items-center justify-center"
                    >
                      <div className="text-2xl font-bold text-gold">
                        {l.letter}
                      </div>
                      <div className="text-xs text-gray-400 mt-1" dir="ltr">
                        {l.arabicValue}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {/* Summary cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="glass-card glow-border p-5 text-center">
                <div className="text-xs text-gold/80 mb-2">المجموع الكلي</div>
                <div className="text-4xl font-bold text-gradient-purple">
                  {result.arabicTotal}
                </div>
                <div className="text-xs text-gray-500 mt-1">
                  مجموع قيم الحروف
                </div>
              </div>
              <div className="glass-card glow-border p-5 text-center">
                <div className="text-xs text-gold/80 mb-2">الجذر الرقمي</div>
                <div className="text-4xl font-bold text-gradient-purple">
                  {result.arabicRoot}
                </div>
                <div className="text-xs text-gray-500 mt-1">
                  التبسيط حتى رقم واحد
                </div>
              </div>
              <div className="glass-card glow-border p-5 text-center">
                <div className="text-xs text-gold/80 mb-2">عدد الحروف</div>
                <div className="text-4xl font-bold text-gradient-purple">
                  {String(result.letters.length)}
                </div>
                <div className="text-xs text-gray-500 mt-1">
                  حروف عربية صالحة
                </div>
              </div>
            </div>

            {/* Root meaning */}
            {result.rootMeaning && (
              <div className="glass-card p-6">
                <div className="flex items-center gap-2 mb-3">
                  <Sun className="w-4 h-4 text-gold" />
                  <div className="text-sm text-gold/80">دلالة الجذر الرقمي</div>
                </div>
                <p className="text-gray-300 leading-relaxed">
                  {result.rootMeaning}
                </p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ============================================================
// Letter Energy Card (Tab 2)
// ============================================================
function LetterCard({ letter, index }: { letter: ArabicLetter; index: number }) {
  const [expanded, setExpanded] = React.useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '-20px' }}
      transition={{ duration: 0.3, delay: (index % 8) * 0.03 }}
      whileHover={{ y: -4 }}
      className="glass-card glow-border p-5 text-center cursor-pointer"
      onClick={() => setExpanded((v) => !v)}
      
    >
      <div className="flex items-center justify-between mb-3">
        <Badge
          variant="outline"
          className="border-purple-400/30 text-purple-200 text-xs"
        >
          {String(letter.order)}
        </Badge>
        <div className="flex items-center gap-1.5">
          <span className="text-xs text-gray-500">
            {letter.arabicValue}
          </span>
          <Hash className="w-3 h-3 text-gray-600" />
        </div>
      </div>

      <div className="text-6xl font-bold text-gradient-gold mb-3 leading-none">
        {letter.letter}
      </div>

      <div className="text-sm text-gray-300 mb-3 leading-snug">
        {letter.energeticMeaning}
      </div>

      <div className="flex items-center justify-center gap-3 text-xs text-gray-500 mb-2">
        <span className="flex items-center gap-1">
          <PlanetIcon planet={letter.planet} className="w-3 h-3 text-amber-300" />
          {letter.planet}
        </span>
        <span className="text-gray-700">|</span>
        <span className="flex items-center gap-1">
          <ElementIcon element={letter.element} className="w-3 h-3 text-cyan-300" />
          {letter.element}
        </span>
      </div>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden text-start"
          >
            <div className="pt-3 border-t border-white/5 space-y-2 text-xs">
              <div>
                <div className="text-gold/80 mb-1">الدلالة الروحية</div>
                <p className="text-gray-400 leading-relaxed">
                  {letter.spiritualSignificance}
                </p>
              </div>
              <div>
                <div className="text-gold/80 mb-1">فائدة الاسم</div>
                <p className="text-gray-400 leading-relaxed">
                  {letter.benefitForNames}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        className="mt-3 text-xs text-purple-300 hover:text-purple-200 transition-colors"
        onClick={(e) => {
          e.stopPropagation();
          setExpanded((v) => !v);
        }}
      >
        {expanded ? 'إخفاء التفاصيل' : 'عرض التفاصيل'}
      </button>
    </motion.div>
  );
}

// ============================================================
// Division Card (Tab 3)
// ============================================================
function DivisionCard({
  div,
  index,
}: {
  div: LetterDivision;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.4, delay: (index % 3) * 0.05 }}
      className="glass-card glow-border p-6 text-start"
      
    >
      <div className="flex items-start gap-3 mb-4">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center shrink-0">
          <Layers className="w-6 h-6 text-purple-300" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-gold">{div.name}</h3>
          <p className="text-sm text-gray-400 mt-1">{div.purpose}</p>
        </div>
      </div>

      <div className="mb-4">
        <div className="text-xs text-gold/80 mb-2">الحروف المشمولة</div>
        <div className="flex flex-wrap gap-2">
          {div.letters.map((l, i) => (
            <span
              key={i}
              className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-600/15 to-pink-500/15 border border-purple-400/20 flex items-center justify-center text-xl font-bold text-gold"
            >
              {l}
            </span>
          ))}
        </div>
      </div>

      <div className="space-y-3 text-sm">
        <div>
          <div className="text-xs text-gold/80 mb-1">الوصف</div>
          <p className="text-gray-400 leading-relaxed">{div.description}</p>
        </div>
        <div>
          <div className="text-xs text-gold/80 mb-1">طريقة الاستعمال</div>
          <p className="text-gray-400 leading-relaxed">{div.usage}</p>
        </div>
      </div>
    </motion.div>
  );
}

// ============================================================
// Compatibility Tab (Tab 4)
// ============================================================
function CompatibilityTab() {
  const [name1, setName1] = React.useState('');
  const [name2, setName2] = React.useState('');
  const [result, setResult] = React.useState<ReturnType<typeof calculateNameCompatibility> | null>(null);

  const handleCalc = () => {
    if (!name1.trim() || !name2.trim()) {
      toast.error('أدخل اسمين للمقارنة');
      return;
    }
    const r = calculateNameCompatibility(name1, name2);
    if (r.calc1.total === 0 || r.calc2.total === 0) {
      toast.error('لم يتم العثور على حروف عربية صالحة في أحد الاسمين');
      return;
    }
    setResult(r);
  };

  const compatibilityColor =
    result && result.compatibility >= 70
      ? 'from-emerald-500 to-teal-500'
      : result && result.compatibility >= 50
      ? 'from-amber-500 to-orange-500'
      : 'from-rose-500 to-pink-500';

  return (
    <div className="max-w-4xl mx-auto" dir="rtl">
      <div className="glass-card glow-border p-6 mb-6">
        <div className="flex items-center gap-2 mb-4">
          <Heart className="w-5 h-5 text-gold" />
          <h3 className="text-xl font-bold text-gold">حاسبة توافق الأسماء</h3>
        </div>
        <p className="text-sm text-gray-400 mb-4 leading-relaxed">
          أدخل اسمين عربيين لنحسب توافقهما الطاقي بحروف الجمل. يجمع النظام قيم
          حروف كل اسم ثم يقارن بين جذريهما الرقميين ونسبة قيمتيهما ليستنتج نسبة
          الانسجام وتفسيره.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Input
            value={name1}
            onChange={(e) => setName1(e.target.value)}
            placeholder="الاسم الأول"
            className="glass-input text-lg"
            dir="rtl"
          />
          <Input
            value={name2}
            onChange={(e) => setName2(e.target.value)}
            placeholder="الاسم الثاني"
            className="glass-input text-lg"
            dir="rtl"
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleCalc();
            }}
          />
        </div>
        <div className="flex justify-center mt-4">
          <Button
            onClick={handleCalc}
            className="btn-gradient-purple px-8 font-semibold"
          >
            <ArrowLeftRight className="w-5 h-5 ms-2" />
            احسب التوافق
          </Button>
        </div>
      </div>

      <AnimatePresence>
        {result && result.calc1.total > 0 && result.calc2.total > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-4"
          >
            {/* Big compatibility circle */}
            <div className="glass-card glow-border p-8 text-center">
              <div className="text-xs text-gold/80 mb-4">نسبة التوافق</div>
              <div className="relative w-40 h-40 mx-auto mb-4">
                  <svg
                    className="w-full h-full -rotate-90"
                    viewBox="0 0 160 160"
                    style={{ direction: 'ltr' }}
                  >
                  <circle
                    cx="80"
                    cy="80"
                    r="70"
                    fill="none"
                    stroke="rgba(255,255,255,0.05)"
                    strokeWidth="8"
                  />
                  <circle
                    cx="80"
                    cy="80"
                    r="70"
                    fill="none"
                    stroke="url(#compGrad)"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray={2 * Math.PI * 70}
                    strokeDashoffset={
                      2 * Math.PI * 70 * (1 - result.compatibility / 100)
                    }
                    style={{ transition: 'stroke-dashoffset 1s ease' }}
                  />
                  <defs>
                    <linearGradient
                      id="compGrad"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="100%"
                    >
                      <stop
                        offset="0%"
                        stopColor={
                          result.compatibility >= 70
                            ? '#10b981'
                            : result.compatibility >= 50
                            ? '#f59e0b'
                            : '#f43f5e'
                        }
                      />
                      <stop offset="100%" stopColor="#8b5cf6" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div
                    className={cn(
                      'text-4xl font-bold bg-gradient-to-br bg-clip-text text-transparent',
                      compatibilityColor
                    )}
                  >
                    {result.arabicCompatibility}٪
                  </div>
                </div>
              </div>
              <div className="text-xl font-bold text-gold mb-2">
                {result.interpretation}
              </div>
              <p className="text-sm text-gray-400 leading-relaxed max-w-md mx-auto">
                {result.details}
              </p>
            </div>

            {/* Two-name breakdown */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { name: name1, calc: result.calc1, label: 'الاسم الأول' },
                { name: name2, calc: result.calc2, label: 'الاسم الثاني' },
              ].map((item, i) => (
                <div key={i} className="glass-card p-5">
                  <div className="text-xs text-gold/80 mb-1">{item.label}</div>
                  <div className="text-lg font-bold text-purple-200 mb-3">
                    {item.name.trim() || '—'}
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <div>
                      <div className="text-xs text-gray-500">المجموع</div>
                      <div className="text-xl font-bold text-gold">
                        {item.calc.arabicTotal}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500">الجذر الرقمي</div>
                      <div className="text-xl font-bold text-gold">
                        {item.calc.arabicRoot}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500">عدد الحروف</div>
                      <div className="text-xl font-bold text-gold">
                        {String(item.calc.letters.length)}
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1.5 mt-3 pt-3 border-t border-white/5">
                    {item.calc.letters.map((l, j) => (
                      <span
                        key={j}
                        className="text-sm bg-purple-500/10 text-purple-200 rounded px-2 py-0.5"
                      >
                        {l.letter}
                        <span className="text-gray-500 me-1" dir="ltr">
                          {l.arabicValue}
                        </span>
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ============================================================
// Main Section
// ============================================================
export function AbjadSection() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl" dir="rtl">
      <SectionHeader
        section={sectionMeta}
      />

      <Tabs dir="rtl" defaultValue="calc" className="w-full">
        <TabsList className="glass-card p-1.5 grid grid-cols-2 md:grid-cols-4 gap-1 mb-8">
          <TabsTrigger value="calc" className="flex items-center gap-2">
            <Calculator className="w-4 h-4" />
            <span className="hidden sm:inline">حاسبة الجمل</span>
            <span className="sm:hidden">الحاسبة</span>
          </TabsTrigger>
          <TabsTrigger value="energy" className="flex items-center gap-2">
            <Sun className="w-4 h-4" />
            <span className="hidden sm:inline">طاقة الحروف</span>
            <span className="sm:hidden">الطاقة</span>
          </TabsTrigger>
          <TabsTrigger value="divisions" className="flex items-center gap-2">
            <Layers className="w-4 h-4" />
            <span className="hidden sm:inline">الأقسام الحرفية</span>
            <span className="sm:hidden">الأقسام</span>
          </TabsTrigger>
          <TabsTrigger value="compat" className="flex items-center gap-2">
            <Heart className="w-4 h-4" />
            <span className="hidden sm:inline">توافق الأسماء</span>
            <span className="sm:hidden">التوافق</span>
          </TabsTrigger>
        </TabsList>

        {/* Tab 1 — Calculator */}
        <TabsContent value="calc">
          <div className="mb-6 text-center">
            <p className="text-gray-400 max-w-3xl mx-auto leading-relaxed">
              حاسبة الجمل الكبرى تحسب القيمة العددية لأي نص عربي بحسب نظام
              الجمل التقليدي. كل حرف يحمل قيمة محددة من الواحد إلى الألف. يكشف
              المجموع عن سر الطاقة الرقمية للكلمة.
            </p>
          </div>
          <AbjadCalculatorTab />
        </TabsContent>

        {/* Tab 2 — Letter Energy */}
        <TabsContent value="energy">
          <div className="mb-6 text-center">
            <p className="text-gray-400 max-w-3xl mx-auto leading-relaxed">
              كل حرف من حروف الأبجدية الثماني والعشرين يحمل طاقة كونية خاصة
              ويرتبط بكوكب وعنصر وله دلالة روحية. اضغط أي حرف لرؤية تفاصيله
              الكاملة وفائدته للأسماء.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-7 gap-3">
            {ARABIC_LETTERS.map((l, i) => (
              <LetterCard key={l.letter} letter={l} index={i} />
            ))}
          </div>
        </TabsContent>

        {/* Tab 3 — Divisions */}
        <TabsContent value="divisions">
          <div className="mb-6 text-center">
            <p className="text-gray-400 max-w-3xl mx-auto leading-relaxed">
              الأقسام الحرفية تجمعات سرية للحروف في التراث الروحاني الإسلامي.
              لكل قسم وظيفته الطاقية في علم الحروف وأعماله. تعرف على الأقسام
              السبعة وحروفها واستعمالاتها.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {LETTER_DIVISIONS.map((d, i) => (
              <DivisionCard key={d.id} div={d} index={i} />
            ))}
          </div>
        </TabsContent>

        {/* Tab 4 — Compatibility */}
        <TabsContent value="compat">
          <div className="mb-6 text-center">
            <p className="text-gray-400 max-w-3xl mx-auto leading-relaxed">
              حاسبة توافق الأسماء تقارن بين قيمتي اسمين بحروف الجمل لتستنتج
              نسبة الانسجام بينهما. تستعمل هذه الحاسبة لاستكشاف التوافق الطاقي
              بين شريكين أو صديقين أو اسمين تجاريين.
            </p>
          </div>
          <CompatibilityTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}
