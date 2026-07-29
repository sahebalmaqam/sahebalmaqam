'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import {
  Type,
  Sun,
  PenLine,
  Heart,
  Sword,
  Feather,
  Coins,
  Calculator,
  CheckCircle2,
  Lightbulb,
  BookOpen,
  Circle,
} from 'lucide-react';
import { SectionHeader } from '@/shared/ui/section-header';
import { getSection } from '@/shared/lib/sections-data';
import {
  LETTER_ENERGIES,
  SUGGESTED_NAMES,
  analyzeName,
  calculateCompatibility,
  NAME_SELECTION_FACTS,
  type SuggestedName,
} from '@/shared/lib/data/name-selection-data';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/shared/ui/tabs';
import { Badge } from '@/shared/ui/badge';
import { toast } from 'sonner';
import { cn } from '@/shared/lib/utils';

const sectionMeta = getSection('nameselection')!;

const CATEGORY_ICONS: Record<SuggestedName['category'], React.ReactNode> = {
  spiritual: <Sun className="w-5 h-5" />,
  strong: <Sword className="w-5 h-5" />,
  gentle: <Feather className="w-5 h-5" />,
  abundant: <Coins className="w-5 h-5" />,
};

const CATEGORY_LABELS: Record<SuggestedName['category'], string> = {
  spiritual: 'روحانية',
  strong: 'قوة',
  gentle: 'لطافة',
  abundant: 'وفرة',
};

const CATEGORY_COLORS: Record<SuggestedName['category'], string> = {
  spiritual: '#a855f7',
  strong: '#dc2626',
  gentle: '#f472b6',
  abundant: '#22c55e',
};

/* ============================================================
   Tab 1: Name Analysis Tool
   ============================================================ */
function NameAnalysisTab() {
  const [name, setName] = React.useState('');
  const [analysis, setAnalysis] = React.useState<ReturnType<typeof analyzeName> | null>(null);

  const handleAnalyze = () => {
    if (!name.trim()) {
      toast.error('الرجاء إدخال اسم');
      return;
    }
    const result = analyzeName(name);
    if (!result) {
      toast.error('الاسم يجب أن يحوي حروفا عربية');
      return;
    }
    setAnalysis(result);
    toast.success('تم تحليل الاسم');
  };

  return (
    <div className="space-y-6">
      <div className="glass-card p-4 text-sm text-gray-300 flex items-center gap-2" >
        <Type className="w-5 h-5 text-purple-300 flex-shrink-0" />
        <p>أداة تحليل الاسم. أدخل أي اسم عربي واحصل على قيمته العددية وجذره الرقمي ومعناه الطاقي وصفاته وتحدياته وتأكيده.</p>
      </div>

      <div className="glass-card p-6" >
        <label className="block text-sm text-gold font-bold mb-2">اكتب اسما بالعربية</label>
        <div className="flex gap-2">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="مثال: أحمد، نور، ياقين"
            className="glass-input flex-1 px-4 py-3 text-white"
            
          />
          <button
            onClick={handleAnalyze}
            className="btn-gradient-purple px-6 py-3 rounded-lg text-white font-bold flex items-center gap-2 whitespace-nowrap"
          >
            <Calculator className="w-4 h-4" /> حلل
          </button>
        </div>
      </div>

      {analysis && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-6 relative overflow-hidden"
          
        >
          <div className="absolute -inset-1 -z-10 opacity-20 blur-3xl" style={{ background: 'radial-gradient(circle at center, #fbbf24, transparent 70%)' }} />
          <div className="grid md:grid-cols-3 gap-4 mb-6">
            <div className="glass-card p-4 bg-white/5 text-center">
              <p className="text-xs text-gray-400 mb-1">القيمة الإجمالية</p>
              <p className="text-3xl font-bold text-gold">{analysis.arabicTotal}</p>
            </div>
            <div className="glass-card p-4 bg-white/5 text-center">
              <p className="text-xs text-gray-400 mb-1">الجذر الرقمي</p>
              <p className="text-3xl font-bold text-purple-300">{analysis.arabicRoot}</p>
            </div>
            <div className="glass-card p-4 bg-white/5 text-center">
              <p className="text-xs text-gray-400 mb-1">الاسم</p>
              <p className="text-2xl font-bold text-gold">{name}</p>
            </div>
          </div>

          <div className="glass-card p-4 mb-4 border-e-2 border-purple-500">
            <h4 className="text-gold mb-2 text-sm font-bold flex items-center gap-2">
              <BookOpen className="w-4 h-4" /> المعنى الطاقي
            </h4>
            <p className="text-sm text-gray-200 leading-relaxed">{analysis.meaning}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-4 mb-4">
            <div className="glass-card p-4">
              <h4 className="text-gold mb-3 text-sm font-bold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> الصفات
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {analysis.traits.map((t, i) => (
                  <span key={i} className="text-[11px] py-1 px-2 rounded-lg bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <div className="glass-card p-4">
              <h4 className="text-gold mb-3 text-sm font-bold flex items-center gap-2">
                <Lightbulb className="w-4 h-4 text-rose-400" /> التحدي
              </h4>
              <p className="text-xs text-gray-300 leading-relaxed">{analysis.challenge}</p>
            </div>
          </div>

          <div className="glass-card p-4 bg-purple-500/10 border-e-2 border-gold">
            <h4 className="text-gold mb-2 text-sm font-bold flex items-center gap-2">
              <Sun className="w-4 h-4 text-yellow-400" /> تأكيد الاسم
            </h4>
            <p className="text-base text-gold italic text-center">«{analysis.affirmation}»</p>
          </div>
        </motion.div>
      )}

      {/* Facts */}
      <div className="grid sm:grid-cols-2 gap-3">
        {NAME_SELECTION_FACTS.map((f, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            className="glass-card p-4"
            
          >
            <h4 className="text-gold font-bold text-sm mb-2 flex items-center gap-2">
              <Circle className="w-4 h-4 text-yellow-400" />
              {f.fact}
            </h4>
            <p className="text-xs text-gray-400 leading-relaxed">{f.explanation}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ============================================================
   Tab 2: Letter Energies
   ============================================================ */
function LetterEnergiesTab() {
  return (
    <div className="space-y-6">
      <div className="glass-card p-4 text-sm text-gray-300 flex items-center gap-2" >
        <Type className="w-5 h-5 text-purple-300 flex-shrink-0" />
        <p>ثمانية وعشرون حرفا عربيا، كل حرف له قيمة عددية وكوكب وعنصر وطاقة. تأمل حروف اسمك لتفهم تأثيرها فيك.</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3" >
        {LETTER_ENERGIES.map((l, i) => (
          <motion.div
            key={l.letter}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: i * 0.02 }}
            whileHover={{ y: -4 }}
            className="glass-card p-4 relative overflow-hidden"
          >
            <div className="absolute -inset-1 -z-10 opacity-10 blur-2xl" style={{ background: `radial-gradient(circle at center, ${l.color}, transparent 70%)` }} />
            <div className="flex items-center gap-3 mb-3">
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl font-bold flex-shrink-0"
                style={{
                  background: `linear-gradient(135deg, ${l.color}40, ${l.color}20)`,
                  border: `1px solid ${l.color}50`,
                  color: l.color,
                }}
              >
                {l.letter}
              </div>
              <div className="flex-1">
                <h3 className="text-base font-bold text-gold">{l.arabicName}</h3>
                <p className="text-xs text-gray-400">القيمة: {l.arabicValue}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-1.5 mb-2 text-[10px]">
              <span className="py-1 px-2 rounded-lg bg-white/5 text-gray-300">الكوكب: {l.planet}</span>
              <span className="py-1 px-2 rounded-lg bg-white/5 text-gray-300">العنصر: {l.element}</span>
            </div>
            <p className="text-xs text-purple-200 font-bold mb-2">{l.energy}</p>
            <p className="text-xs text-gray-400 leading-relaxed">{l.influence}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ============================================================
   Tab 3: Suggested Names
   ============================================================ */
function SuggestedNamesTab() {
  const [filter, setFilter] = React.useState<SuggestedName['category'] | 'all'>('all');

  const filtered = filter === 'all' ? SUGGESTED_NAMES : SUGGESTED_NAMES.filter(n => n.category === filter);

  return (
    <div className="space-y-6">
      <div className="glass-card p-4 text-sm text-gray-300 flex items-center gap-2" >
        <PenLine className="w-5 h-5 text-purple-300 flex-shrink-0" />
        <p>أربعة وعشرون اسما مقترحا في أربع فئات. اختر الفئة التي تناسب ما تبحث عنه لطفلك أو لمشروعك أو لنفسك.</p>
      </div>

      {/* Filter */}
      <div className="glass-card p-3 flex flex-wrap gap-2 justify-center" >
        <button
          onClick={() => setFilter('all')}
          className={cn('px-4 py-2 rounded-lg text-xs font-bold transition-all', filter === 'all' ? 'btn-gradient-purple text-white' : 'bg-white/5 text-gray-300 hover:bg-white/10')}
        >
          الكل
        </button>
        {(Object.keys(CATEGORY_LABELS) as SuggestedName['category'][]).map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={cn('px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5', filter === cat ? 'text-white' : 'bg-white/5 text-gray-300 hover:bg-white/10')}
            style={filter === cat ? { background: `${CATEGORY_COLORS[cat]}30`, border: `1px solid ${CATEGORY_COLORS[cat]}` } : undefined}
          >
            {CATEGORY_ICONS[cat]} {CATEGORY_LABELS[cat]}
          </button>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4" >
        {filtered.map((n, i) => (
          <motion.div
            key={n.id}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            whileHover={{ y: -6 }}
            className="glass-card p-5 relative overflow-hidden"
          >
            <div className="absolute -inset-1 -z-10 opacity-10 blur-2xl" style={{ background: `radial-gradient(circle at center, ${n.color}, transparent 70%)` }} />
            <div className="flex items-center justify-between mb-3">
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl font-bold"
                style={{
                  background: `linear-gradient(135deg, ${n.color}40, ${n.color}20)`,
                  border: `1px solid ${n.color}50`,
                  color: n.color,
                }}
              >
                {n.name.charAt(0)}
              </div>
              <Badge className="text-[10px]" style={{ background: `${n.color}20`, color: n.color, border: `1px solid ${n.color}40` }}>
                {CATEGORY_LABELS[n.category]}
              </Badge>
            </div>
            <h3 className="text-2xl font-bold text-gold mb-1">{n.name}</h3>
            <p className="text-xs text-purple-200 mb-2">{n.energy}</p>
            <p className="text-xs text-gray-300 leading-relaxed mb-3">{n.meaning}</p>
            <div className="glass-card p-2 bg-white/5 flex items-center justify-between">
              <span className="text-[10px] text-gray-400">القيمة العددية</span>
              <span className="text-sm font-bold text-gold">{n.arabicValue}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ============================================================
   Tab 4: Name-Birth Compatibility
   ============================================================ */
function CompatibilityTab() {
  const [name, setName] = React.useState('');
  const [birthDate, setBirthDate] = React.useState('');
  const [result, setResult] = React.useState<ReturnType<typeof calculateCompatibility> | null>(null);

  const handleCheck = () => {
    if (!name.trim() || !birthDate.trim()) {
      toast.error('الرجاء إدخال الاسم وتاريخ الميلاد');
      return;
    }
    const r = calculateCompatibility(name, birthDate);
    if (!r) {
      toast.error('تأكد من إدخال الاسم العربي وتاريخ ميلاد صحيح');
      return;
    }
    setResult(r);
    toast.success('تم حساب التوافق');
  };

  const levelLabels = {
    excellent: 'ممتاز',
    good: 'جيد',
    moderate: 'متوسط',
    challenging: 'تحد',
  };

  return (
    <div className="space-y-6">
      <div className="glass-card p-4 text-sm text-gray-300 flex items-center gap-2" >
        <Heart className="w-5 h-5 text-pink-300 flex-shrink-0" />
        <p>أداة توافق الاسم مع الميلاد. أدخل اسما عربيا وتاريخ ميلاد لترى مدى انسجام طاقة الاسم مع رقم المسار.</p>
      </div>

      <div className="glass-card p-6" >
        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm text-gold font-bold mb-2">الاسم</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="اكتب اسما بالعربية"
              className="glass-input w-full px-4 py-3 text-white"
              
            />
          </div>
          <div>
            <label className="block text-sm text-gold font-bold mb-2">تاريخ الميلاد</label>
            <input
              type="date"
              value={birthDate}
              onChange={(e) => setBirthDate(e.target.value)}
              className="glass-input w-full px-4 py-3 text-white"
              
            />
          </div>
        </div>
        <button
          onClick={handleCheck}
          className="btn-gradient-purple px-6 py-3 rounded-lg text-white font-bold flex items-center gap-2 mx-auto"
        >
          <Calculator className="w-4 h-4" /> احسب التوافق
        </button>
      </div>

      {result && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-6 relative overflow-hidden"
          
        >
          <div className="absolute -inset-1 -z-10 opacity-20 blur-3xl" style={{ background: `radial-gradient(circle at center, ${result.color}, transparent 70%)` }} />
          <div className="grid md:grid-cols-3 gap-4 mb-6">
            <div className="glass-card p-4 bg-white/5 text-center">
              <p className="text-xs text-gray-400 mb-1">جذر الاسم</p>
              <p className="text-3xl font-bold text-gold">{result.nameValue}</p>
            </div>
            <div className="glass-card p-4 bg-white/5 text-center">
              <p className="text-xs text-gray-400 mb-1">رقم المسار</p>
              <p className="text-3xl font-bold text-purple-300">{result.birthValue}</p>
            </div>
            <div className="glass-card p-4 text-center" style={{ background: `${result.color}20`, border: `1px solid ${result.color}50` }}>
              <p className="text-xs text-gray-300 mb-1">نسبة التوافق</p>
              <p className="text-3xl font-bold" style={{ color: result.color }}>{result.arabicScore}٪</p>
              <p className="text-xs font-bold mt-1" style={{ color: result.color }}>{levelLabels[result.level]}</p>
            </div>
          </div>

          <div className="glass-card p-4 mb-4 border-e-2" style={{ borderColor: result.color }}>
            <h4 className="text-gold mb-2 text-sm font-bold">التحليل</h4>
            <p className="text-sm text-gray-200 leading-relaxed">{result.analysis}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-4 mb-4">
            <div className="glass-card p-4">
              <h4 className="text-gold mb-3 text-sm font-bold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> نقاط القوة
              </h4>
              <ul className="space-y-2">
                {result.strengths.map((s, i) => (
                  <li key={i} className="text-xs text-gray-300 flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 flex-shrink-0 text-emerald-400" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="glass-card p-4">
              <h4 className="text-gold mb-3 text-sm font-bold flex items-center gap-2">
                <Lightbulb className="w-4 h-4 text-amber-400" /> التحديات
              </h4>
              <ul className="space-y-2">
                {result.challenges.map((c, i) => (
                  <li key={i} className="text-xs text-gray-300 flex items-start gap-2">
                    <span className="text-amber-400 mt-0.5">◆</span>
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="glass-card p-4" style={{ background: `${result.color}15`, borderInlineEnd: `2px solid ${result.color}` }}>
            <h4 className="text-gold mb-2 text-sm font-bold flex items-center gap-2">
              <Sun className="w-4 h-4" /> نصيحة
            </h4>
            <p className="text-sm text-gray-200 leading-relaxed">{result.advice}</p>
          </div>
        </motion.div>
      )}
    </div>
  );
}

/* ============================================================
   MAIN: NameSelectionSection
   ============================================================ */
export function NameSelectionSection() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8" >
      <SectionHeader section={sectionMeta}>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs">
          <span className="tag-chip flex items-center gap-1">
            <Calculator className="w-3 h-3 text-purple-300" /> تحليل الاسم
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Type className="w-3 h-3 text-yellow-300" /> طاقة الحروف
          </span>
          <span className="tag-chip flex items-center gap-1">
            <PenLine className="w-3 h-3 text-emerald-300" /> أسماء مقترحة
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Heart className="w-3 h-3 text-pink-300" /> توافق الميلاد
          </span>
        </div>
      </SectionHeader>

      <Tabs dir="rtl" defaultValue="analyze" className="w-full">
        <TabsList className="glass-card p-1.5 h-auto flex flex-wrap gap-1 w-full justify-center">
          <TabsTrigger value="analyze" className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple">
            <Calculator className="w-4 h-4" />
            <span className="hidden sm:inline">تحليل الاسم</span>
            <span className="sm:hidden">تحليل</span>
          </TabsTrigger>
          <TabsTrigger value="letters" className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple">
            <Type className="w-4 h-4" />
            <span className="hidden sm:inline">طاقة الحروف</span>
            <span className="sm:hidden">الحروف</span>
          </TabsTrigger>
          <TabsTrigger value="suggested" className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple">
            <PenLine className="w-4 h-4" />
            <span className="hidden sm:inline">أسماء مقترحة</span>
            <span className="sm:hidden">المقترحة</span>
          </TabsTrigger>
          <TabsTrigger value="compat" className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple">
            <Heart className="w-4 h-4" />
            <span className="hidden sm:inline">توافق الميلاد</span>
            <span className="sm:hidden">التوافق</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="analyze" className="mt-6"><NameAnalysisTab /></TabsContent>
        <TabsContent value="letters" className="mt-6"><LetterEnergiesTab /></TabsContent>
        <TabsContent value="suggested" className="mt-6"><SuggestedNamesTab /></TabsContent>
        <TabsContent value="compat" className="mt-6"><CompatibilityTab /></TabsContent>
      </Tabs>
    </div>
  );
}
