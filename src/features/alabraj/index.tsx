'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Heart, Briefcase, Circle, Calendar, RefreshCw } from 'lucide-react';
import { SectionHeader } from '@/shared/ui/section-header';
import { getSection } from '@/shared/lib/sections-data';
import {
  ZODIAC_SIGNS,
  ELEMENTS,
  calculateZodiacCompatibility,
  getZodiacByBirthDate,
  ARABIC_MONTHS,
  DAYS_IN_MONTH,
  getSignById,
  type ZodiacSign,
} from '@/shared/lib/data/zodiac-data';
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
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/shared/ui/accordion';
import {
  ElementBadge,
  SignSelect,
  SignBadge,
  CompatibilityRing,
  CompatibilitySection,
} from './_components/zodiac-components';
import { AllSignsTab } from './_components/all-signs-tab';

const sectionMeta = getSection('alabraj');

/* ===== Tab 2: Sign Calculator ===== */
function SignCalculatorTab() {
  const [day, setDay] = React.useState<string>('');
  const [month, setMonth] = React.useState<string>('');
  const [result, setResult] = React.useState<ZodiacSign | null>(null);

  const handleCalculate = React.useCallback(() => {
    if (!day || !month) return;
    const sign = getZodiacByBirthDate(parseInt(day, 10), parseInt(month, 10));
    setResult(sign);
  }, [day, month]);

  const handleReset = React.useCallback(() => {
    setDay('');
    setMonth('');
    setResult(null);
  }, []);

  const days = React.useMemo(() => {
    const m = parseInt(month, 10);
    if (isNaN(m)) return Array.from({ length: 31 }, (_, i) => i + 1);
    return Array.from({ length: DAYS_IN_MONTH[m - 1] || 31 }, (_, i) => i + 1);
  }, [month]);

  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h2 className="text-section-title text-white mb-2">حاسبة البرج</h2>
        <p className="text-gray-400 text-sm">
          اختر تاريخ ميلادك لاكتشاف برجك الفلكي وتفاصيله الكاملة
        </p>
      </div>

      <div className="max-w-2xl mx-auto glass-card glow-border p-6 sm:p-8">
        <div className="flex items-center gap-2 mb-5 text-gold">
          <Calendar className="w-5 h-5" />
          <h3 className="text-lg font-semibold">تاريخ الميلاد</h3>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="space-y-2">
            <label className="text-sm text-gray-300 block">الشهر</label>
            <Select value={month} onValueChange={setMonth}>
              <SelectTrigger className="w-full bg-white/5 border-white/10 h-11">
                <SelectValue placeholder="اختر الشهر" />
              </SelectTrigger>
              <SelectContent className="bg-[#0f0f1a] border-purple-500/30 max-h-72" >
                {ARABIC_MONTHS.map((m, idx) => (
                  <SelectItem key={m} value={(idx + 1).toString()}>
                    {m}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <label className="text-sm text-gray-300 block">اليوم</label>
            <Select value={day} onValueChange={setDay}>
              <SelectTrigger className="w-full bg-white/5 border-white/10 h-11">
                <SelectValue placeholder="اختر اليوم" />
              </SelectTrigger>
              <SelectContent className="bg-[#0f0f1a] border-purple-500/30 max-h-72" >
                {days.map((d) => (
                  <SelectItem key={d} value={d.toString()}>
                    {d}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="flex gap-3">
          <Button
            onClick={handleCalculate}
            disabled={!day || !month}
            className="btn-gradient-purple flex-1 h-11 text-base font-semibold"
          >
            <Circle className="w-4 h-4 ms-2" />
            اكتشف برجي
          </Button>
          <Button
            onClick={handleReset}
            variant="outline"
            className="border-white/15 bg-white/5 hover:bg-white/10 h-11"
          >
            <RefreshCw className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {result && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-2xl mx-auto"
        >
          <SignResultCard sign={result} />
        </motion.div>
      )}
    </div>
  );
}

function SignResultCard({ sign }: { sign: ZodiacSign }) {
  const elementMeta = ELEMENTS[sign.element];
  return (
    <div className="glass-card glow-border p-6 sm:p-8 relative overflow-hidden">
      <div
        className="absolute -top-10 -end-10 w-40 h-40 rounded-full blur-3xl opacity-30"
        style={{ backgroundColor: elementMeta.color }}
      />
      <div className="relative flex flex-col sm:flex-row items-center sm:items-start gap-5">
        <div
          className="text-7xl font-bold flex-shrink-0"
          style={{
            color: elementMeta.color,
            textShadow: `0 0 40px ${elementMeta.color}80`,
          }}
        >
          {sign.symbol}
        </div>
        <div className="flex-1 text-center sm:text-start">
          <h3 className="text-3xl font-bold text-gold mb-2">برج {sign.name}</h3>
          <p className="text-gray-400 text-sm mb-3">{sign.dates}</p>
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-4">
            <ElementBadge element={sign.element} />
            <span className="text-xs px-2.5 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-200">
              الكوكب: {sign.rulingPlanet}
            </span>
            <span className="text-xs px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-200">
              الحجر: {sign.luckyStone}
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
            <div className="flex items-center gap-2 text-gray-300">
              <span className="text-emerald-400">✓</span>
              {sign.positiveTraits.slice(0, 3).join(' • ')}
            </div>
            <div className="flex items-center gap-2 text-gray-300">
              <span className="text-amber-400">★</span>
              الأرقام: {sign.luckyNumbers.join('، ')}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 pt-5 border-t border-white/10">
        <h4 className="text-sm font-semibold text-purple-200 mb-2">توقعات اليوم</h4>
        <p className="text-sm text-gray-300 leading-relaxed">{sign.dailyForecast}</p>
      </div>

      <div className="mt-4 pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="rounded-lg p-3 bg-amber-500/10 border border-amber-500/20">
          <p className="text-xs text-amber-300 font-semibold mb-1">نصيحة اليوم</p>
          <p className="text-sm text-gray-300 leading-relaxed">{sign.dailyAdvice}</p>
        </div>
        <div className="rounded-lg p-3 bg-purple-500/10 border border-purple-500/20">
          <p className="text-xs text-purple-300 font-semibold mb-1">اليوم المحظوظ</p>
          <p className="text-sm text-gray-300 leading-relaxed">{sign.luckyDay}</p>
        </div>
      </div>
    </div>
  );
}

/* ===== Tab 3: Compatibility Calculator ===== */
function CompatibilityTab() {
  const [sign1, setSign1] = React.useState<string>('');
  const [sign2, setSign2] = React.useState<string>('');
  const [result, setResult] = React.useState<ReturnType<typeof calculateZodiacCompatibility> | null>(null);
  const [s1, setS1] = React.useState<ZodiacSign | null>(null);
  const [s2, setS2] = React.useState<ZodiacSign | null>(null);

  const handleCheck = React.useCallback(() => {
    if (!sign1 || !sign2) return;
    const r = calculateZodiacCompatibility(sign1, sign2);
    setResult(r);
    setS1(getSignById(sign1) || null);
    setS2(getSignById(sign2) || null);
  }, [sign1, sign2]);

  const handleReset = React.useCallback(() => {
    setSign1('');
    setSign2('');
    setResult(null);
    setS1(null);
    setS2(null);
  }, []);

  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h2 className="text-section-title text-white mb-2">حاسبة التوافق</h2>
        <p className="text-gray-400 text-sm">
          اختر برجين لاكتشاف نسبة التوافق بينهما في الحب والعمل والصداقة
        </p>
      </div>

      <div className="max-w-3xl mx-auto glass-card glow-border p-6 sm:p-8">
        <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] gap-4 items-end">
          <SignSelect
            label="البرج الأول"
            value={sign1}
            onChange={setSign1}
          />
          <div className="flex items-center justify-center pb-3">
            <div className="w-10 h-10 rounded-full bg-pink-500/15 border border-pink-500/30 flex items-center justify-center">
              <Heart className="w-5 h-5 text-pink-300" />
            </div>
          </div>
          <SignSelect
            label="البرج الثاني"
            value={sign2}
            onChange={setSign2}
          />
        </div>

        <div className="flex gap-3 mt-6">
          <Button
            onClick={handleCheck}
            disabled={!sign1 || !sign2}
            className="btn-gradient-purple flex-1 h-12 text-base font-semibold"
          >
            <Heart className="w-4 h-4 ms-2" />
            فحص التوافق
          </Button>
          <Button
            onClick={handleReset}
            variant="outline"
            className="border-white/15 bg-white/5 hover:bg-white/10 h-12"
          >
            <RefreshCw className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {result && s1 && s2 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl mx-auto glass-card glow-border p-6 sm:p-8"
        >
          {/* Signs Header */}
          <div className="flex items-center justify-center gap-4 mb-6">
            <SignBadge sign={s1} />
            <div className="text-3xl text-pink-300">
              <Heart className="w-7 h-7 fill-pink-400/40" />
            </div>
            <SignBadge sign={s2} />
          </div>

          {/* Circular Progress */}
          <div className="flex justify-center mb-6">
            <CompatibilityRing percentage={result.percentage} />
          </div>

          {/* Overall */}
          <div className="text-center mb-5">
            <p className="text-lg text-gold font-semibold mb-1">{result.level}</p>
            <p className="text-sm text-gray-300 leading-relaxed max-w-2xl mx-auto">
              {result.overall.split(':').slice(1).join(':').trim()}
            </p>
          </div>

          {/* Detailed sections */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6">
            <CompatibilitySection
              icon={<Heart className="w-4 h-4" />}
              title="الحب"
              text={result.love}
              color="#ec4899"
            />
            <CompatibilitySection
              icon={<Briefcase className="w-4 h-4" />}
              title="العمل"
              text={result.career}
              color="#10b981"
            />
            <CompatibilitySection
              icon={<Sparkles className="w-4 h-4" />}
              title="الصداقة"
              text={result.friendship}
              color="#a78bfa"
            />
          </div>
        </motion.div>
      )}
    </div>
  );
}

/* ===== Tab 4: Daily Forecasts ===== */
function DailyForecastsTab() {
  return (
    <div className="space-y-4">
      <div className="text-center mb-6">
        <h2 className="text-section-title text-white mb-2">توقعات اليوم</h2>
        <p className="text-gray-400 text-sm">
          توقعات يومية مفصّلة لجميع الأبراج الـ 12
        </p>
      </div>

      <div className="glass-card p-4 sm:p-6">
        <Accordion type="single" collapsible className="w-full" >
          {ZODIAC_SIGNS.map((sign) => {
            const elementMeta = ELEMENTS[sign.element];
            return (
              <AccordionItem
                key={sign.id}
                value={sign.id}
                className="border-white/10"
              >
                <AccordionTrigger className="hover:no-underline hover:bg-white/[0.02] px-3 rounded-lg">
                  <div className="flex items-center gap-3 w-full">
                    <div
                      className="text-3xl font-bold flex-shrink-0"
                      style={{ color: elementMeta.color }}
                    >
                      {sign.symbol}
                    </div>
                    <div className="flex-1 text-start">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-gold font-semibold">برج {sign.name}</span>
                        <ElementBadge element={sign.element} />
                      </div>
                      <p className="text-xs text-gray-400 mt-0.5">{sign.dates}</p>
                    </div>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-3">
                  <div
                    className="rounded-lg p-4 border"
                    style={{
                      background: `${elementMeta.color}08`,
                      borderColor: `${elementMeta.color}25`,
                    }}
                  >
                    <p className="text-sm text-gray-200 leading-loose">
                      {sign.dailyForecast}
                    </p>
                    <div className="mt-3 pt-3 border-t border-white/5 space-y-2">
                      <p className="text-sm text-amber-200/80"><span className="text-amber-300 font-semibold">نصيحة اليوم:</span> {sign.dailyAdvice}</p>
                      <p className="text-sm text-purple-200/80"><span className="text-purple-300 font-semibold">اليوم المحظوظ:</span> {sign.luckyDay}</p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 mt-3 pt-3 border-t border-white/5">
                      <span className="text-xs text-gray-400">الحجر المحظوظ:</span>
                      <span className="text-xs text-amber-200">{sign.luckyStone}</span>
                      <span className="text-gray-600 mx-1">•</span>
                      <span className="text-xs text-gray-400">الأرقام:</span>
                      <span className="text-xs text-purple-200">
                        {sign.luckyNumbers.join('، ')}
                      </span>
                      <span className="text-gray-600 mx-1">•</span>
                      <span className="text-xs text-gray-400">الألوان:</span>
                      <span className="text-xs text-sky-200">
                        {sign.luckyColors.join('، ')}
                      </span>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            );
          })}
        </Accordion>
      </div>
    </div>
  );
}

/* ===== Main Section ===== */
export function AlabrajSection() {
  if (!sectionMeta) return null;

  return (
    <div className="relative min-h-screen pb-16" >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <SectionHeader section={sectionMeta}>
          <div className="mt-8 w-full">
            <Tabs dir="rtl" defaultValue="signs" className="w-full">
              <div className="flex justify-center mb-6">
                <TabsList className="bg-white/5 border border-white/10 p-1.5 h-auto flex flex-wrap gap-1">
                  <TabsTrigger
                    value="signs"
                    className="data-[state=active]:bg-purple-500/30 data-[state=active]:text-white text-gray-300 px-4 py-2 rounded-md text-sm"
                  >
                    الأبراج الـ 12
                  </TabsTrigger>
                  <TabsTrigger
                    value="calculator"
                    className="data-[state=active]:bg-purple-500/30 data-[state=active]:text-white text-gray-300 px-4 py-2 rounded-md text-sm"
                  >
                    حاسبة البرج
                  </TabsTrigger>
                  <TabsTrigger
                    value="compatibility"
                    className="data-[state=active]:bg-purple-500/30 data-[state=active]:text-white text-gray-300 px-4 py-2 rounded-md text-sm"
                  >
                    حاسبة التوافق
                  </TabsTrigger>
                  <TabsTrigger
                    value="daily"
                    className="data-[state=active]:bg-purple-500/30 data-[state=active]:text-white text-gray-300 px-4 py-2 rounded-md text-sm"
                  >
                    توقعات اليوم
                  </TabsTrigger>
                </TabsList>
              </div>

              <TabsContent value="signs">
                <AllSignsTab />
              </TabsContent>
              <TabsContent value="calculator">
                <SignCalculatorTab />
              </TabsContent>
              <TabsContent value="compatibility">
                <CompatibilityTab />
              </TabsContent>
              <TabsContent value="daily">
                <DailyForecastsTab />
              </TabsContent>
            </Tabs>
          </div>
        </SectionHeader>
      </div>
    </div>
  );
}
