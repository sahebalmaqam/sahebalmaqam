'use client';

import * as React from 'react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  User,
  Hexagon,
  GitBranch,
  Calculator,
  ChevronLeft,
  Sun, Circle,
  Info,
  Compass,
} from 'lucide-react';
import { toast } from 'sonner';

import { SectionHeader } from '@/shared/ui/section-header';
import { getSection } from '@/shared/lib/sections-data';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/shared/ui/tabs';
import { Input } from '@/shared/ui/input';
import { Button } from '@/shared/ui/button';
import { Badge } from '@/shared/ui/badge';
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '@/shared/ui/accordion';
import { cn, toArabicNumeral } from '@/shared/lib/utils';
import {
  HD_TYPES,
  HD_CENTERS,
  HD_AUTHORITIES,
  HD_PROFILES,
  calculateHDProfile,
  formatProfile,
  type HDProfileResult,
} from '@/shared/lib/data/humandesign-data';

const SECTION_META = getSection('humandesign')!;

/* ============================================================
 *  Tab 1: حاسبة التصميم (Calculator)
 * ============================================================ */
function BodyGraph({ type }: { type: HDProfileResult['type'] }) {
  // Simplified stylized body graph: 9 centers as a vertical layout
  // We "color" centers based on type's typical definition pattern.
  const definedMap: Record<string, boolean> = {
    generator: {
      sacral: true, root: true, spleen: true, 'solar-plexus': false, throat: false,
      g: false, heart: false, ajna: false, head: false,
    },
    'manifesting-generator': {
      sacral: true, root: true, throat: true, spleen: true, 'solar-plexus': false,
      g: false, heart: false, ajna: false, head: false,
    },
    manifestor: {
      throat: true, heart: true, 'solar-plexus': false, sacral: false, root: false,
      spleen: false, g: false, ajna: false, head: false,
    },
    projector: {
      g: true, ajna: false, throat: false, heart: false, spleen: false,
      'solar-plexus': false, sacral: false, root: false, head: false,
    },
    reflector: {
      head: false, ajna: false, throat: false, g: false, heart: false,
      'solar-plexus': false, sacral: false, spleen: false, root: false,
    },
  }[type.id] ?? {};

  const renderCenter = (centerId: string, label: string, positionClass: string) => {
    const center = HD_CENTERS.find((c) => c.id === centerId);
    if (!center) return null;
    const isDefined = definedMap[centerId];
    return (
      <div
        className={cn('absolute flex items-center justify-center', positionClass)}
        title={`${center.nameAr}: ${isDefined ? 'مُعرَّف' : 'مفتوح'}`}
      >
        <div
          className="relative rounded-2xl border-2 flex items-center justify-center text-center"
          style={{
            width: 64,
            height: 56,
            borderColor: center.color,
            background: isDefined ? center.color : 'rgba(255,255,255,0.04)',
            opacity: isDefined ? 0.95 : 0.45,
            boxShadow: isDefined ? `0 0 16px ${center.color}40` : 'none',
          }}
        >
          <span
            className={cn(
              'text-[10px] font-bold leading-tight px-1',
              isDefined ? 'text-black' : 'text-gray-200'
            )}
          >
            {label}
          </span>
        </div>
      </div>
    );
  };

  return (
    <div className="relative mx-auto" style={{ width: 220, height: 360 }}>
      {/* Triangle connectors (decorative) */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 220 360"
        fill="none"
      >
        <polygon points="110,40 50,140 170,140" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
        <polygon points="50,140 170,140 110,220" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
        <polygon points="110,220 50,300 170,300" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
      </svg>

      {/* Centers positioned in a stylized body graph */}
      {renderCenter('head', 'الرأس', 'top-0 start-1/2 -translate-x-1/2 rtl:translate-x-1/2')}
      {renderCenter('ajna', 'العقل', 'top-[88px] start-1/2 -translate-x-1/2 rtl:translate-x-1/2')}
      {renderCenter('throat', 'الحلق', 'top-[170px] start-1/2 -translate-x-1/2 rtl:translate-x-1/2')}
      {renderCenter('g', 'الذات', 'top-[225px] start-1/2 -translate-x-1/2 rtl:translate-x-1/2')}
      {renderCenter('heart', 'القلب', 'top-[225px] end-0')}
      {renderCenter('solar-plexus', 'الشمسية', 'top-[225px] start-0')}
      {renderCenter('sacral', 'العصب', 'top-[290px] start-1/2 -translate-x-1/2 rtl:translate-x-1/2')}
      {renderCenter('spleen', 'الطحال', 'top-[290px] end-0')}
      {renderCenter('root', 'الجذر', 'bottom-0 start-1/2 -translate-x-1/2 rtl:translate-x-1/2')}
    </div>
  );
}

function CalculatorTab() {
  const [birthDate, setBirthDate] = useState('');
  const [birthTime, setBirthTime] = useState('');
  const [result, setResult] = useState<HDProfileResult | null>(null);

  const handleCalculate = () => {
    if (!birthDate || !birthTime) {
      toast.error('أدخل تاريخ ووقت الميلاد');
      return;
    }
    const calc = calculateHDProfile(birthDate, birthTime);
    if (!calc) {
      toast.error('التاريخ أو الوقت غير صالح');
      return;
    }
    setResult(calc);
    toast.success('تجلّى تصميمك');
  };

  const handleReset = () => {
    setResult(null);
    setBirthDate('');
    setBirthTime('');
  };

  return (
    <div dir="rtl" className="max-w-5xl mx-auto">
      <div className="text-center mb-6">
        <Calculator className="w-8 h-8 mx-auto text-teal-300 mb-2" />
        <h3 className="text-gradient-purple text-2xl font-bold mb-1">حاسبة التصميم البشري</h3>
        <p className="text-sm text-gray-400">
          أدخل بيانات ميلادك لاستكشاف نمطك المحتمل
        </p>
      </div>

      <div className="glass-card glow-border p-5 sm:p-6 mb-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs text-gold/80 mb-1.5">تاريخ الميلاد</label>
            <Input
              type="date"
              value={birthDate}
              onChange={(e) => setBirthDate(e.target.value)}
              className="glass-input h-11 text-white"
              max={new Date().toISOString().split('T')[0]}
            />
          </div>
          <div>
            <label className="block text-xs text-gold/80 mb-1.5">وقت الميلاد (24 ساعة)</label>
            <Input
              type="time"
              value={birthTime}
              onChange={(e) => setBirthTime(e.target.value)}
              className="glass-input h-11 text-white"
            />
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 mt-4">
          <p className="text-[11px] text-gray-500 flex items-center gap-1.5 max-w-md">
            <Info className="w-3.5 h-3.5 shrink-0" />
            حاسبة مبسّطة لأغراض الاستكشاف. الحساب الحقيقي يتطلب إحداثيات مكان الميلاد.
          </p>
          <div className="flex gap-2 shrink-0">
            {result && (
              <Button
                variant="ghost"
                size="sm"
                onClick={handleReset}
                className="text-gray-400 hover:text-gray-200"
              >
                إعادة
              </Button>
            )}
            <Button onClick={handleCalculate} className="btn-gradient-purple gap-2">
              <Sun className="w-4 h-4" />
              احسب التصميم
            </Button>
          </div>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {result && (
          <motion.div
            key="result"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-6"
          >
            {/* Right: body graph */}
            <div className="glass-card p-6 flex flex-col items-center justify-center">
              <h4 className="text-gold font-bold mb-4 text-center">مخطط الجسد</h4>
              <BodyGraph type={result.type} />
              <div className="mt-4 grid grid-cols-2 gap-2 w-full max-w-xs">
                <div className="flex items-center gap-2 text-[10px] text-gray-300">
                  <span className="w-3 h-3 rounded bg-teal-400" /> مُعرَّف
                </div>
                <div className="flex items-center gap-2 text-[10px] text-gray-300">
                  <span className="w-3 h-3 rounded border-2 border-gray-500 bg-transparent" /> مفتوح
                </div>
              </div>
            </div>

            {/* Left: results */}
            <div className="space-y-3">
              <div className="glass-card glow-border p-5">
                <p className="text-xs text-purple-300/70 mb-1">نوعك</p>
                <div className="flex items-center justify-between gap-3 mb-3">
                  <h3 className="text-gradient-gold text-2xl font-bold">{result.type.nameAr}</h3>
                  <Badge className="bg-teal-500/15 text-teal-200 border-teal-400/30">
                    {result.type.name}
                  </Badge>
                </div>
                <p className="text-sm text-gray-200 leading-relaxed mb-4">
                  {result.type.description}
                </p>

                <div className="grid grid-cols-3 gap-2">
                  <div className="bg-white/[0.03] border border-white/5 rounded-lg p-2 text-center">
                    <p className="text-[10px] text-gray-400 mb-0.5">الاستراتيجية</p>
                    <p className="text-xs text-gold font-semibold">{result.strategy}</p>
                  </div>
                  <div className="bg-emerald-500/[0.08] border border-emerald-400/20 rounded-lg p-2 text-center">
                    <p className="text-[10px] text-gray-400 mb-0.5">التوقيع</p>
                    <p className="text-xs text-emerald-200 font-semibold">{result.type.signature}</p>
                  </div>
                  <div className="bg-rose-500/[0.08] border border-rose-400/20 rounded-lg p-2 text-center">
                    <p className="text-[10px] text-gray-400 mb-0.5">الثيم المضاد</p>
                    <p className="text-xs text-rose-200 font-semibold">{result.type.notSelfTheme}</p>
                  </div>
                </div>
              </div>

              <div className="glass-card p-4">
                <p className="text-xs text-purple-300/70 mb-1">سلطتك في القرار</p>
                <div className="flex items-center justify-between gap-3 mb-2">
                  <h4 className="text-gold font-bold text-lg">{result.authority.nameAr}</h4>
                  <Badge variant="outline" className="border-purple-400/30 text-purple-200">
                    {result.authority.name}
                  </Badge>
                </div>
                <p className="text-xs text-gray-300 leading-relaxed mb-3">
                  {result.authority.description}
                </p>
                <div className="bg-amber-500/[0.05] border border-amber-400/20 rounded-lg p-2.5">
                  <p className="text-[11px] text-amber-200/90 leading-relaxed">
                    <Sun className="w-3 h-3 inline ms-1 align-text-bottom" />
                    كيف تقرر: {result.authority.howToDecide}
                  </p>
                </div>
              </div>

              <div className="glass-card p-4">
                <p className="text-xs text-purple-300/70 mb-1">نمطك الشخصي</p>
                <div className="flex items-center justify-between gap-3 mb-2">
                  <h4 className="text-gold font-bold text-lg">{result.profile.nameAr}</h4>
                  <Badge variant="outline" className="border-teal-400/30 text-teal-200">
                    {formatProfile(result.profile)}
                  </Badge>
                </div>
                <p className="text-xs text-gray-300 leading-relaxed">
                  {result.profile.description}
                </p>
              </div>

              <div className="bg-teal-500/[0.05] border border-teal-400/20 rounded-xl p-3">
                <p className="text-[11px] text-teal-200/80 leading-relaxed">
                  <Info className="w-3 h-3 inline ms-1 align-text-bottom" />
                  {result.note}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ============================================================
 *  Tab 2: الأنواع الخمسة (5 Types)
 * ============================================================ */
function TypesTab() {
  return (
    <div dir="rtl" className="max-w-5xl mx-auto">
      <div className="text-center mb-6">
        <Hexagon className="w-8 h-8 mx-auto text-teal-300 mb-2" />
        <h3 className="text-gradient-purple text-2xl font-bold mb-1">الأنواع الخمسة</h3>
        <p className="text-sm text-gray-400">
          دليلٌ شاملٌ لكل نوعٍ من أنواع التصميم البشري
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {HD_TYPES.map((t, idx) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: (idx % 2) * 0.06 }}
            className="glass-card p-5"
          >
            <div className="flex items-start justify-between gap-3 mb-3">
              <div>
                <h4 className="text-gold font-bold text-xl">{t.nameAr}</h4>
                <p className="text-[11px] text-purple-300/70">{t.name}</p>
              </div>
              <span className="shrink-0 w-9 h-9 rounded-xl bg-teal-500/15 border border-teal-400/30 flex items-center justify-center text-teal-200 text-sm font-bold">
                {(idx + 1).toString()}
              </span>
            </div>

            <p className="text-xs text-gray-200 leading-relaxed mb-4">{t.description}</p>

            <div className="grid grid-cols-3 gap-2 mb-4">
              <div className="bg-white/[0.03] border border-white/5 rounded-lg p-2">
                <p className="text-[9px] text-gray-400 mb-0.5">الاستراتيجية</p>
                <p className="text-[10px] text-gold font-semibold leading-tight">{t.strategy}</p>
              </div>
              <div className="bg-emerald-500/[0.08] border border-emerald-400/20 rounded-lg p-2">
                <p className="text-[9px] text-gray-400 mb-0.5">التوقيع</p>
                <p className="text-[10px] text-emerald-200 font-semibold leading-tight">{t.signature}</p>
              </div>
              <div className="bg-rose-500/[0.08] border border-rose-400/20 rounded-lg p-2">
                <p className="text-[9px] text-gray-400 mb-0.5">المضاد</p>
                <p className="text-[10px] text-rose-200 font-semibold leading-tight">{t.notSelfTheme}</p>
              </div>
            </div>

            <div className="bg-purple-500/[0.05] border border-purple-400/20 rounded-lg p-2.5">
              <p className="text-[10px] text-purple-200/80 mb-1 flex items-center gap-1">
                <Circle className="w-3 h-3" />
                أمثلة معروفة
              </p>
              <div className="flex flex-wrap gap-1">
                {t.famous.map((f) => (
                  <span
                    key={f}
                    className="text-[10px] px-2 py-0.5 bg-white/5 border border-white/10 rounded-full text-gray-200"
                  >
                    {f}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ============================================================
 *  Tab 3: المراكز التسعة (9 Centers)
 * ============================================================ */
function CentersTab() {
  const [active, setActive] = useState(HD_CENTERS[0]!.id);
  const activeCenter = HD_CENTERS.find((c) => c.id === active) ?? HD_CENTERS[0]!;

  return (
    <div dir="rtl" className="max-w-5xl mx-auto">
      <div className="text-center mb-6">
        <GitBranch className="w-8 h-8 mx-auto text-teal-300 mb-2" />
        <h3 className="text-gradient-purple text-2xl font-bold mb-1">المراكز التسعة</h3>
        <p className="text-sm text-gray-400">
          دليلٌ تفاعليٌّ لمراكز مخطط الجسد ومعنى تعريفها أو انفتاحها
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Right: center selector */}
        <div className="lg:col-span-1 space-y-2">
          {HD_CENTERS.map((c, idx) => (
            <button
              key={c.id}
              onClick={() => setActive(c.id)}
              className={cn(
                'w-full text-start p-3 rounded-xl border transition-all flex items-center gap-3',
                active === c.id
                  ? 'bg-purple-500/15 border-purple-400/40 shadow-lg shadow-purple-500/10'
                  : 'bg-white/[0.02] border-white/5 hover:border-purple-400/20'
              )}
            >
              <span
                className="shrink-0 w-3 h-3 rounded-full"
                style={{ backgroundColor: c.color }}
              />
              <div className="flex-1">
                <p className="text-sm text-gold font-semibold leading-tight">{c.nameAr}</p>
                <p className="text-[10px] text-gray-400 leading-tight">{c.name}</p>
              </div>
              <span className="text-[10px] text-gray-500">
                {toArabicNumeral(idx + 1)}
              </span>
            </button>
          ))}
        </div>

        {/* Left: detail */}
        <div className="lg:col-span-2">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCenter.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="glass-card glow-border p-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <span
                  className="w-12 h-12 rounded-2xl flex items-center justify-center"
                  style={{
                    backgroundColor: activeCenter.color,
                    boxShadow: `0 0 20px ${activeCenter.color}50`,
                  }}
                >
                  <Hexagon className="w-6 h-6 text-black" />
                </span>
                <div>
                  <h4 className="text-gold font-bold text-xl">{activeCenter.nameAr}</h4>
                  <p className="text-xs text-purple-300/70">{activeCenter.name} Center</p>
                </div>
              </div>

              <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3 mb-4">
                <p className="text-[10px] text-purple-300/70 mb-1">الوظيفة</p>
                <p className="text-sm text-gray-200 leading-relaxed">{activeCenter.function}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="bg-emerald-500/[0.06] border border-emerald-400/20 rounded-xl p-3">
                  <p className="text-xs text-emerald-200 font-semibold mb-1.5 flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded" style={{ backgroundColor: activeCenter.color }} />
                    مُعرَّف (مُلوَّن)
                  </p>
                  <p className="text-[11px] text-gray-200 leading-relaxed">{activeCenter.defined}</p>
                </div>
                <div className="bg-white/[0.03] border border-white/10 rounded-xl p-3">
                  <p className="text-xs text-gray-300 font-semibold mb-1.5 flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded border-2 border-gray-500 bg-transparent" />
                    مفتوح (أبيض)
                  </p>
                  <p className="text-[11px] text-gray-200 leading-relaxed">{activeCenter.undefined}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
 *  Tab 4: السلطات (Authorities)
 * ============================================================ */
function AuthoritiesTab() {
  return (
    <div dir="rtl" className="max-w-4xl mx-auto">
      <div className="text-center mb-6">
        <Compass className="w-8 h-8 mx-auto text-teal-300 mb-2" />
        <h3 className="text-gradient-purple text-2xl font-bold mb-1">السبع سلطات القرار</h3>
        <p className="text-sm text-gray-400">
          كيف يتّخذ كل نوعٍ قراراته الصحيحة
        </p>
      </div>

      <Accordion type="single" collapsible defaultValue={HD_AUTHORITIES[0]!.id} className="space-y-3">
        {HD_AUTHORITIES.map((a, idx) => (
          <AccordionItem
            key={a.id}
            value={a.id}
            className="glass-card border-0 rounded-2xl overflow-hidden px-2"
          >
            <AccordionTrigger className="hover:no-underline px-3 py-4 group">
              <div className="flex items-center gap-3 text-start flex-1">
                <span className="shrink-0 w-9 h-9 rounded-xl bg-teal-500/15 border border-teal-400/30 flex items-center justify-center text-teal-200 text-sm font-bold">
                  {toArabicNumeral(idx + 1)}
                </span>
                <div className="flex-1">
                  <span className="text-gold font-semibold text-base block group-hover:text-purple-200 transition-colors">
                    {a.nameAr}
                  </span>
                  <span className="text-[10px] text-purple-300/60">{a.name}</span>
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4 pb-4">
              <p className="text-gray-200 leading-loose text-sm mb-3">{a.description}</p>
              <div className="bg-amber-500/[0.05] border border-amber-400/20 rounded-xl p-3">
                <p className="text-[11px] text-amber-200/90 leading-relaxed">
                  <Sun className="w-3 h-3 inline ms-1 align-text-bottom" />
                  كيف تتخذ قرارك: {a.howToDecide}
                </p>
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>

      {/* Bonus: 12 profiles reference */}
      <div className="mt-8">
        <h4 className="text-gold font-bold text-lg mb-3 flex items-center gap-2">
          <User className="w-5 h-5" />
          الأنماط الـ12 المرجعية
        </h4>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
          {HD_PROFILES.map((p) => (
            <div
              key={p.id}
              className="glass-card p-3 hover:border-teal-400/20 transition-colors"
              title={p.description}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-teal-300 font-bold text-sm">{formatProfile(p)}</span>
                <ChevronLeft className="w-3 h-3 text-gray-500 rtl:rotate-180" />
              </div>
              <p className="text-[11px] text-gold font-semibold mb-1">{p.nameAr}</p>
              <p className="text-[10px] text-gray-400 leading-snug line-clamp-2">
                {p.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ============================================================
 *  Main Section
 * ============================================================ */
export function HumandesignSection() {
  const [activeTab, setActiveTab] = useState('calculator');

  return (
    <div className="relative" >
      <SectionHeader section={SECTION_META}>
        <div className="w-full mt-10">
          <Tabs dir="rtl" value={activeTab} onValueChange={setActiveTab} className="w-full">
            <div className="flex justify-center mb-6 overflow-x-auto pb-2">
              <TabsList className="bg-white/[0.03] border border-white/5 h-auto p-1.5 flex-wrap gap-1">
                <TabsTrigger
                  value="calculator"
                  className="data-[state=active]:bg-purple-500/20 data-[state=active]:text-gold gap-1.5 text-xs sm:text-sm"
                >
                  <Calculator className="w-4 h-4" />
                  حاسبة التصميم
                </TabsTrigger>
                <TabsTrigger
                  value="types"
                  className="data-[state=active]:bg-purple-500/20 data-[state=active]:text-gold gap-1.5 text-xs sm:text-sm"
                >
                  <Hexagon className="w-4 h-4" />
                  الأنواع الخمسة
                </TabsTrigger>
                <TabsTrigger
                  value="centers"
                  className="data-[state=active]:bg-purple-500/20 data-[state=active]:text-gold gap-1.5 text-xs sm:text-sm"
                >
                  <GitBranch className="w-4 h-4" />
                  المراكز التسعة
                </TabsTrigger>
                <TabsTrigger
                  value="authorities"
                  className="data-[state=active]:bg-purple-500/20 data-[state=active]:text-gold gap-1.5 text-xs sm:text-sm"
                >
                  <Compass className="w-4 h-4" />
                  السلطات
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="calculator">
              <CalculatorTab />
            </TabsContent>
            <TabsContent value="types">
              <TypesTab />
            </TabsContent>
            <TabsContent value="centers">
              <CentersTab />
            </TabsContent>
            <TabsContent value="authorities">
              <AuthoritiesTab />
            </TabsContent>
          </Tabs>
        </div>
      </SectionHeader>
    </div>
  );
}

