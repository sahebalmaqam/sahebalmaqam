'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sun,
  Moon,
  Calculator,
  Flame,
  Heart,
  Shield,
  Snowflake,
  Eye,
  Scroll,
  AlertTriangle,
} from 'lucide-react';
import { SectionHeader } from '@/shared/ui/section-header';
import { getSection } from '@/shared/lib/sections-data';
import {
  SUN_SHADOWS,
  MOON_SHADOWS,
  PLANET_SHADOWS,
  SHADOW_WORK_STEPS,
  calculateShadowPlanets,
  toArabicNumeral,
  type SunShadow,
  type MoonShadow,
  type ShadowCalculationResult,
} from '@/shared/lib/data/shadow-planets-data';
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
import { Badge } from '@/shared/ui/badge';
import { toast } from 'sonner';

const sectionMeta = getSection('shadowplanets')!;

const PLANET_ICONS: Record<string, React.ReactNode> = {
  mars: <Flame className="w-5 h-5" />,
  venus: <Heart className="w-5 h-5" />,
  saturn: <Snowflake className="w-5 h-5" />,
  jupiter: <Sun className="w-5 h-5" />,
  mercury: <Eye className="w-5 h-5" />,
};

const PLANET_COLORS: Record<string, string> = {
  mars: '#dc2626',
  venus: '#ec4899',
  saturn: '#475569',
  jupiter: '#f0c040',
  mercury: '#06b6d4',
};

const ARABIC_MONTHS = [
  'يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو',
  'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر',
];

/* ============================================================
   Sun Shadow Tab (Tab 1)
   ============================================================ */
function ShadowCard<T extends SunShadow | MoonShadow>({
  item,
  accentColor,
}: {
  item: T;
  accentColor: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="glass-card p-5 text-start relative overflow-hidden"
      
    >
      <div
        className="absolute -inset-1 -z-10 opacity-20 blur-2xl"
        style={{
          background: `radial-gradient(circle at var(--gradient-origin), ${accentColor}, transparent 70%)`,
        }}
      />
      <div className="flex items-center gap-3 mb-3">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{
            background: `linear-gradient(135deg, ${accentColor}, ${accentColor}cc)`,
          }}
        >
          {accentColor === '#f0c040' ? (
            <Sun className="w-5 h-5 text-white" />
          ) : (
            <Moon className="w-5 h-5 text-white" />
          )}
        </div>
        <div>
          <h3 className="text-base font-bold text-gold">{item.arabicAspect}</h3>
          <p className="text-[10px] text-gray-400">{item.aspect}</p>
        </div>
      </div>

      <p className="text-xs text-gray-300 leading-relaxed mb-3">{item.description}</p>

      <div className="space-y-3">
        <div>
          <p className="text-[10px] text-orange-300 font-bold mb-1.5">التجلّيات</p>
          <ul className="space-y-1 text-xs text-gray-300">
            {item.manifestation.map((m, i) => (
              <li key={i} className="flex items-start gap-1.5">
                <span className="text-orange-400 mt-1">◆</span>
                <span>{m}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-amber-500/10 border border-amber-500/20 rounded-lg p-2.5">
          <p className="text-[10px] text-amber-300 font-bold mb-1">الجذر العميق</p>
          <p className="text-xs text-gray-200">{item.arabicRootCause}</p>
        </div>
        <div>
          <p className="text-[10px] text-emerald-300 font-bold mb-1.5">طرق الشفاء</p>
          <ul className="space-y-1 text-xs text-gray-300">
            {item.healing.map((h, i) => (
              <li key={i} className="flex items-start gap-1.5">
                <span className="text-emerald-400 mt-1">◆</span>
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-purple-500/10 border border-purple-500/20 rounded-lg p-3">
          <p className="text-[10px] text-purple-300 font-bold mb-1 flex items-center gap-1">
            <Sun className="w-3 h-3" /> تأكيد الشفاء
          </p>
          <p className="text-xs text-gold italic">«{item.affirmation}»</p>
        </div>
      </div>
    </motion.div>
  );
}

function SunShadowTab() {
  return (
    <div>
      <div className="text-center mb-6">
        <p className="text-sm text-gray-300 max-w-3xl mx-auto leading-relaxed">
          ظلّ الشمس هو الجانب المظلم من طاقتك الشمسية. حين تتعطّل شمسك الداخلية، يتحوّل نورها إلى غرورٍ وحاجةٍ للانتباه.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {SUN_SHADOWS.map((item) => (
          <ShadowCard key={item.id} item={item} accentColor="#f0c040" />
        ))}
      </div>
    </div>
  );
}

function MoonShadowTab() {
  return (
    <div>
      <div className="text-center mb-6">
        <p className="text-sm text-gray-300 max-w-3xl mx-auto leading-relaxed">
          ظلّ القمر هو الجانب المظلم من طاقتك القمرية. حين يتعطّل قمرك الداخلي، تصبح مشاعرك أداة تلاعبٍ وأمواجاً لا تُروّض.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {MOON_SHADOWS.map((item) => (
          <ShadowCard key={item.id} item={item} accentColor="#a855f7" />
        ))}
      </div>
    </div>
  );
}

/* ============================================================
   Planet Shadows Tab (Tab 3)
   ============================================================ */
function PlanetShadowsTab() {
  return (
    <div>
      <div className="text-center mb-6">
        <p className="text-sm text-gray-300 max-w-3xl mx-auto leading-relaxed">
          لكل كوكبٍ ظلٌّ حين تتعطّل طاقته. تعرّف على ظلال الكواكب الخمسة وطرق تحويلها إلى نور.
        </p>
      </div>
      <div className="space-y-5">
        {PLANET_SHADOWS.map((planet, idx) => {
          const color = PLANET_COLORS[planet.id];
          return (
            <motion.div
              key={planet.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="glass-card p-5 text-start relative overflow-hidden"
              
            >
              <div
                className="absolute -inset-1 -z-10 opacity-15 blur-2xl"
                style={{
                  background: `radial-gradient(circle at var(--gradient-origin), ${color}, transparent 70%)`,
                }}
              />
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center text-white"
                      style={{
                        background: `linear-gradient(135deg, ${color}, ${color}cc)`,
                      }}
                    >
                      {PLANET_ICONS[planet.id]}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-gold">{planet.arabicPlanet}</h3>
                      <p className="text-[10px] text-gray-400">{planet.arabicDomain}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 mb-3">
                    <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-lg p-2.5">
                      <p className="text-[9px] text-emerald-300 font-bold mb-1">التعبير الصحي</p>
                      <p className="text-[10px] text-gray-200 leading-relaxed">
                        {planet.arabicPositiveExpression}
                      </p>
                    </div>
                    <div
                      className="rounded-lg p-2.5 border"
                      style={{
                        background: `${color}15`,
                        borderColor: `${color}40`,
                      }}
                    >
                      <p className="text-[9px] font-bold mb-1" style={{ color }}>
                        التعبير الظلي
                      </p>
                      <p className="text-[10px] text-gray-200 leading-relaxed">
                        {planet.arabicShadowExpression}
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <p className="text-[10px] text-orange-300 font-bold mb-1.5">التجلّيات الظلية</p>
                  <ul className="space-y-1 text-xs text-gray-300 mb-3">
                    {planet.manifestations.map((m, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <span style={{ color }} className="mt-1">
                          ◆
                        </span>
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="text-[10px] text-purple-300 font-bold mb-1.5">
                    ممارسات التحويل
                  </p>
                  <ul className="space-y-1 text-xs text-gray-300 mb-3">
                    {planet.healingPractices.map((h, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <span className="text-purple-400 mt-1">◆</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div
                    className="rounded-lg p-2.5 border"
                    style={{
                      background: `${color}15`,
                      borderColor: `${color}40`,
                    }}
                  >
                    <p className="text-[10px] font-bold mb-1" style={{ color }}>
                      تأكيد التحويل
                    </p>
                    <p className="text-xs text-gold italic">«{planet.affirmation}»</p>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

/* ============================================================
   Shadow Calculator Tab (Tab 4)
   ============================================================ */
function ShadowCalculatorTab() {
  const [day, setDay] = React.useState<string>('');
  const [month, setMonth] = React.useState<string>('');
  const [year, setYear] = React.useState<string>('');
  const [result, setResult] = React.useState<ShadowCalculationResult | null>(null);
  const isRtl = true;

  function handleCalculate() {
    const d = parseInt(day, 10);
    const m = parseInt(month, 10);
    const y = parseInt(year, 10);

    if (!d || !m || !y) {
      toast.info('اختر تاريخ الميلاد كاملاً');
      return;
    }
    if (d < 1 || d > 31 || m < 1 || m > 12 || y < 1900 || y > 2100) {
      toast.info('تاريخ الميلاد غير صحيح');
      return;
    }

    const r = calculateShadowPlanets(y, m, d);
    setResult(r);
    toast.success('تمّ حساب ظلالك الكوكبية');
  }

  // Generate year options
  const years: number[] = [];
  for (let y = 2024; y >= 1930; y--) years.push(y);

  return (
    <div>
      <div className="text-center mb-6">
        <p className="text-sm text-gray-300 max-w-3xl mx-auto leading-relaxed">
          أدخل تاريخ ميلادك لحساب الكوكب الذي يؤثّر ظلّه على طبيعتك بشكلٍ أقوى، والخطوات العملية لتحويله إلى نور.
        </p>
      </div>

      <div className="max-w-2xl mx-auto">
        <div className="glass-card p-5" >
          <label className="block text-sm font-bold text-gold mb-3 flex items-center gap-2">
            <Calculator className="w-4 h-4" />
            تاريخ الميلاد
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="text-[10px] text-gray-400 mb-1 block">اليوم</label>
              <Select value={day} onValueChange={setDay}>
                <SelectTrigger className="glass-input">
                  <SelectValue placeholder="اليوم" />
                </SelectTrigger>
                <SelectContent className="max-h-72" >
                  {Array.from({ length: 31 }, (_, i) => i + 1).map((d) => (
                    <SelectItem key={d} value={String(d)}>
                      {toArabicNumeral(d)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-[10px] text-gray-400 mb-1 block">الشهر</label>
              <Select value={month} onValueChange={setMonth}>
                <SelectTrigger className="glass-input">
                  <SelectValue placeholder="الشهر" />
                </SelectTrigger>
                <SelectContent className="max-h-72" >
                  {ARABIC_MONTHS.map((m, i) => (
                    <SelectItem key={i + 1} value={String(i + 1)}>
                      {m}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-[10px] text-gray-400 mb-1 block">السنة</label>
              <Select value={year} onValueChange={setYear}>
                <SelectTrigger className="glass-input">
                  <SelectValue placeholder="السنة" />
                </SelectTrigger>
                <SelectContent className="max-h-72" >
                  {years.map((y) => (
                    <SelectItem key={y} value={String(y)}>
                      {toArabicNumeral(y)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <Button
            onClick={handleCalculate}
            className="btn-gradient-gold w-full mt-4 text-white font-bold"
          >
            <Sun className="w-4 h-4 ms-2" />
            احسب ظلالي الكوكبية
          </Button>
        </div>

        <AnimatePresence>
          {result && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card p-5 mt-5 relative overflow-hidden"
              
            >
              <div
                className="absolute -inset-1 -z-10 opacity-20 blur-2xl"
                style={{
                  background: `radial-gradient(circle at var(--gradient-origin), ${
                    PLANET_COLORS[result.dominantPlanet] || '#a855f7'
                  }, transparent 70%)`,
                }}
              />

              <div className="text-center mb-5">
                <p className="text-[10px] text-gray-400 mb-2">الكوكب الأقوى تأثيراً على ظلّك</p>
                <div
                  className="inline-flex items-center justify-center w-20 h-20 rounded-full mb-3"
                  style={{
                    background: `linear-gradient(135deg, ${
                      PLANET_COLORS[result.dominantPlanet] || '#a855f7'
                    }, ${PLANET_COLORS[result.dominantPlanet] || '#a855f7'}cc)`,
                    boxShadow: `0 0 40px ${PLANET_COLORS[result.dominantPlanet] || '#a855f7'}60`,
                  }}
                >
                  {result.dominantPlanet === 'sun' ? (
                    <Sun className="w-10 h-10 text-white" />
                  ) : result.dominantPlanet === 'moon' ? (
                    <Moon className="w-10 h-10 text-white" />
                  ) : (
                    PLANET_ICONS[result.dominantPlanet]
                  )}
                </div>
                <h3 className="text-3xl font-bold text-gradient-gold mb-1">
                  {result.arabicDominantPlanet}
                </h3>
                <Badge className="bg-purple-500/20 text-purple-200 border border-purple-500/30">
                  الظلّ المهيمن: {result.arabicPrimaryShadow}
                </Badge>
              </div>

              <div className="bg-amber-500/10 border border-amber-500/20 rounded-lg p-4 mb-4">
                <p className="text-[10px] text-amber-300 font-bold mb-2 flex items-center gap-1">
                  <AlertTriangle className="w-3 h-3" /> رسالة الظلّ
                </p>
                <p className="text-sm text-gray-200 leading-relaxed">{result.message}</p>
              </div>

              <div className="bg-purple-500/10 border border-purple-500/20 rounded-lg p-4 mb-4">
                <p className="text-[10px] text-purple-300 font-bold mb-2">الكوكب الثانوي</p>
                <div className="flex items-center gap-2">
                  <span className="text-lg font-bold text-gold">{result.arabicSecondaryPlanet}</span>
                  <span className="text-[10px] text-gray-400">يضيف بعداً ثانياً لظلّك</span>
                </div>
              </div>

              <div>
                <p className="text-[10px] text-emerald-300 font-bold mb-2 flex items-center gap-1">
                  <Shield className="w-3 h-3" /> خطوات التحويل والشفاء
                </p>
                <ul className="space-y-1.5 text-xs text-gray-300">
                  {result.practices.map((p, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-emerald-400 mt-1">◆</span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Shadow Work Steps */}
        {!result && (
          <div className="mt-6">
            <div className="text-center mb-4">
              <h3 className="text-lg font-bold text-gradient-gold mb-1">
                خطوات العمل الظلي
              </h3>
              <p className="text-[10px] text-gray-400">خمسة خطواتٍ للتعامل مع أي ظلٍّ كوكبي</p>
            </div>
            <div className="space-y-3">
              {SHADOW_WORK_STEPS.map((step) => (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, x: isRtl ? -10 : 10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3 }}
                  className="glass-card p-4 text-start"
                  
                >
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-purple-500 to-violet-700 flex items-center justify-center text-white font-bold flex-shrink-0">
                      {toArabicNumeral(step.step)}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-gold mb-1">{step.arabicTitle}</h4>
                      <p className="text-xs text-gray-300 leading-relaxed">{step.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ============================================================
   MAIN: ShadowPlanetsSection
   ============================================================ */
export function ShadowPlanetsSection() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8" >
      <SectionHeader section={sectionMeta}>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs">
          <span className="tag-chip flex items-center gap-1">
            <Sun className="w-3 h-3 text-amber-300" /> ظلّ الشمس
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Moon className="w-3 h-3 text-purple-300" /> ظلّ القمر
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Scroll className="w-3 h-3 text-pink-300" /> ظلال الكواكب
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Calculator className="w-3 h-3 text-emerald-300" /> حاسبة الظلال
          </span>
        </div>
      </SectionHeader>

      <Tabs dir="rtl" defaultValue="sun" className="w-full">
        <TabsList className="glass-card p-1.5 h-auto flex flex-wrap gap-1 w-full justify-center">
          <TabsTrigger
            value="sun"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Sun className="w-4 h-4" />
            <span className="hidden sm:inline">ظلّ الشمس</span>
            <span className="sm:hidden">الشمس</span>
          </TabsTrigger>
          <TabsTrigger
            value="moon"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Moon className="w-4 h-4" />
            <span className="hidden sm:inline">ظلّ القمر</span>
            <span className="sm:hidden">القمر</span>
          </TabsTrigger>
          <TabsTrigger
            value="planets"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Scroll className="w-4 h-4" />
            <span className="hidden sm:inline">ظلال الكواكب</span>
            <span className="sm:hidden">الكواكب</span>
          </TabsTrigger>
          <TabsTrigger
            value="calculator"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Calculator className="w-4 h-4" />
            <span className="hidden sm:inline">حاسبة الظلال</span>
            <span className="sm:hidden">الحاسبة</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="sun" className="mt-6">
          <SunShadowTab />
        </TabsContent>
        <TabsContent value="moon" className="mt-6">
          <MoonShadowTab />
        </TabsContent>
        <TabsContent value="planets" className="mt-6">
          <PlanetShadowsTab />
        </TabsContent>
        <TabsContent value="calculator" className="mt-6">
          <ShadowCalculatorTab />
        </TabsContent>
      </Tabs>

      <div className="mt-10 text-center text-[11px] text-gray-500 max-w-2xl mx-auto">
        الظلّ ليس شراً يحارَب، بل طاقةٌ مهجورة تستعيدُها لتُكمل ذاتك. العمل الظلي رحلةٌ نحو الكمال لا نحو الكمال المثالي.
      </div>
    </div>
  );
}

