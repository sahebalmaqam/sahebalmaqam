'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Weight,
  Scale,
  Users,
  MapPin,
  MessageSquare,
  Sun, Circle,
  Brain,
  Apple,
  Package,
  Calculator,
} from 'lucide-react';
import { SectionHeader } from '@/shared/ui/section-header';
import { getSection } from '@/shared/lib/sections-data';
import {
  ENERGY_WEIGHTS,
  WEIGHT_CATEGORIES,
  LIGHTENING_PRACTICES,
  DAILY_WEIGHT_LOG,
  toArabicNumeral,
  type EnergyWeight,
  type WeightCategory,
  type LighteningPractice,
} from '@/shared/lib/data/energy-weights-data';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/shared/ui/tabs';
import { Badge } from '@/shared/ui/badge';

const sectionMeta = getSection('energyweights')!;

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  Users: <Users className="w-5 h-5" />,
  MapPin: <MapPin className="w-5 h-5" />,
  Brain: <Brain className="w-5 h-5" />,
  MessageSquare: <MessageSquare className="w-5 h-5" />,
  Package: <Package className="w-5 h-5" />,
  Apple: <Apple className="w-5 h-5" />,
};

function WeightCard({ item }: { item: EnergyWeight }) {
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
          background: `radial-gradient(circle at var(--gradient-origin), ${item.color}, transparent 70%)`,
        }}
      />
      <div className="flex items-center gap-3 mb-3">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{
            background: `linear-gradient(135deg, ${item.color}, ${item.color}cc)`,
          }}
        >
          <Weight className="w-5 h-5 text-white" />
        </div>
        <div className="flex-1">
          <h3 className="text-base font-bold text-gold">{item.arabicName}</h3>
          <Badge
            className="text-[10px] px-2 py-0"
            style={{
              background: `${item.color}20`,
              color: item.color,
              borderColor: `${item.color}40`,
            }}
          >
            {item.category}
          </Badge>
        </div>
        <div className="text-center">
          <div
            className="text-2xl font-bold"
            style={{ color: item.color }}
          >
            {toArabicNumeral(item.weight)}
          </div>
          <div className="text-[9px] text-gray-400">وزن</div>
        </div>
      </div>

      <div className="w-full h-1.5 bg-gray-700 rounded-full mb-3 overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{
            width: `${item.weight}%`,
            background: `linear-gradient(90deg, ${item.color}80, ${item.color})`,
          }}
        />
      </div>

      <p className="text-xs text-gray-300 leading-relaxed mb-3">{item.description}</p>

      <div className="space-y-3">
        <div>
          <p className="text-[10px] text-orange-300 font-bold mb-1.5">الدلائل</p>
          <ul className="space-y-1 text-xs text-gray-300">
            {item.signs.map((s, i) => (
              <li key={i} className="flex items-start gap-1.5">
                <span className="text-orange-400 mt-1">◆</span>
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-[10px] text-emerald-300 font-bold mb-1.5">طرق التخفيف</p>
          <ul className="space-y-1 text-xs text-gray-300">
            {item.lighteningMethod.map((m, i) => (
              <li key={i} className="flex items-start gap-1.5">
                <span className="text-emerald-400 mt-1">◆</span>
                <span>{m}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
}

function EnergyWeightsTab() {
  return (
    <div>
      <div className="text-center mb-6">
        <p className="text-sm text-gray-300 max-w-3xl mx-auto leading-relaxed">
          كل شخص ومكان وفكر وكلمة وشيء في حياتك يحمل وزنا طاقيا يرفع أو يخفض ترددك. اكتشف أوزانك وخفف ما يثقل روحك.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {ENERGY_WEIGHTS.map((item) => (
          <WeightCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}

function CategoryCard({ item }: { item: WeightCategory }) {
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
          background: `radial-gradient(circle at var(--gradient-origin), ${item.color}, transparent 70%)`,
        }}
      />
      <div className="flex items-center gap-3 mb-3">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center text-white"
          style={{
            background: `linear-gradient(135deg, ${item.color}, ${item.color}cc)`,
          }}
        >
          {CATEGORY_ICONS[item.icon] || <Scale className="w-5 h-5" />}
        </div>
        <div>
          <h3 className="text-lg font-bold text-gold">{item.arabicName}</h3>
          <p className="text-[10px] text-gray-400">متوسط الوزن {toArabicNumeral(item.averageWeight)}</p>
        </div>
      </div>

      <p className="text-xs text-gray-300 leading-relaxed mb-3">{item.description}</p>

      <div>
        <p className="text-[10px] text-emerald-300 font-bold mb-1.5">ممارسات التخفيف</p>
        <ul className="space-y-1 text-xs text-gray-300">
          {item.lighteningPractices.map((p, i) => (
            <li key={i} className="flex items-start gap-1.5">
              <span className="text-emerald-400 mt-1">◆</span>
              <span>{p}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

function WeightCategoriesTab() {
  return (
    <div>
      <div className="text-center mb-6">
        <p className="text-sm text-gray-300 max-w-3xl mx-auto leading-relaxed">
          تصنيفات الأوزان الطاقية الخمسة. كل تصنيف يحمل متوسط وزنه الخاص وممارسات محددة لتخفيفه.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {WEIGHT_CATEGORIES.map((item) => (
          <CategoryCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}

function PracticeCard({ item }: { item: LighteningPractice }) {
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
          background: `radial-gradient(circle at var(--gradient-origin), #22c55e, transparent 70%)`,
        }}
      />

      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center">
          <Sun className="w-5 h-5 text-white" />
        </div>
        <div className="flex-1">
          <h3 className="text-base font-bold text-gold">{item.arabicName}</h3>
          <Badge className="bg-emerald-500/20 text-emerald-200 border border-emerald-500/30 text-[10px]">
            -{toArabicNumeral(item.weightReduction)}% من الوزن
          </Badge>
        </div>
      </div>

      <p className="text-xs text-gray-300 leading-relaxed mb-3">{item.description}</p>

      <div className="grid grid-cols-2 gap-2 mb-3">
        <div className="bg-purple-500/10 border border-purple-500/20 rounded-lg p-2">
          <p className="text-[9px] text-purple-300 font-bold">المدة</p>
          <p className="text-[10px] text-gray-200">{item.duration}</p>
        </div>
        <div className="bg-amber-500/10 border border-amber-500/20 rounded-lg p-2">
          <p className="text-[9px] text-amber-300 font-bold">التكرار</p>
          <p className="text-[10px] text-gray-200">{item.frequency}</p>
        </div>
      </div>

      <div>
        <p className="text-[10px] text-orange-300 font-bold mb-1.5">الخطوات</p>
        <ul className="space-y-1 text-xs text-gray-300">
          {item.steps.map((s, i) => (
            <li key={i} className="flex items-start gap-1.5">
              <span className="text-orange-400 mt-1">◆</span>
              <span>{s}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

function LighteningPracticesTab() {
  return (
    <div>
      <div className="text-center mb-6">
        <p className="text-sm text-gray-300 max-w-3xl mx-auto leading-relaxed">
          ممارسات عملية مجربة لتخفيف الأوزان الطاقية واستعادة التوازن والخفّة الروحية.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {LIGHTENING_PRACTICES.map((item) => (
          <PracticeCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}

function DailyWeightLogTab() {
  const [answers, setAnswers] = React.useState<Record<number, number>>({});
  const [showTotal, setShowTotal] = React.useState(false);

  const totalWeight = React.useMemo(() => {
    const values = Object.values(answers);
    if (values.length === 0) return 0;
    return Math.round(values.reduce((a, b) => a + b, 0) / values.length);
  }, [answers]);

  const allAnswered = Object.keys(answers).length === DAILY_WEIGHT_LOG.length;

  function handleSelect(questionIdx: number, weight: number) {
    setAnswers((prev) => ({ ...prev, [questionIdx]: weight }));
    setShowTotal(false);
  }

  function handleCalculate() {
    if (!allAnswered) return;
    setShowTotal(true);
  }

  function handleReset() {
    setAnswers({});
    setShowTotal(false);
  }

  return (
    <div>
      <div className="text-center mb-6">
        <p className="text-sm text-gray-300 max-w-3xl mx-auto leading-relaxed">
          أجب عن الأسئلة الثمانية لقياس وزنك الطاقي اليومي. كل إجابة تحمل وزنا يكشف حالتك الطاقية الآن.
        </p>
      </div>

      <div className="max-w-3xl mx-auto space-y-4">
        {DAILY_WEIGHT_LOG.map((q, idx) => {
          const selected = answers[idx];
          const isHeavy = selected !== undefined && selected >= 70;
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              className={`glass-card p-4 text-start relative overflow-hidden ${
                selected !== undefined ? 'border-opacity-50' : ''
              }`}
              style={{
                borderColor: selected !== undefined ? (isHeavy ? '#dc262660' : '#22c55e60') : undefined,
              }}
            >
              <p className="text-sm font-bold text-gold mb-3 flex items-center gap-2">
                <span
                  className="w-6 h-6 rounded-full bg-purple-500/20 text-purple-300 text-[10px] flex items-center justify-center font-bold"
                >
                  {toArabicNumeral(idx + 1)}
                </span>
                {q.question}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                {q.options.map((opt, oi) => {
                  const isSelected = selected === opt.weight;
                  const isOptionHeavy = opt.weight >= 70;
                  return (
                    <button
                      key={oi}
                      onClick={() => handleSelect(idx, opt.weight)}
                      className={`text-xs text-start p-2.5 rounded-lg border transition-all duration-200 ${
                        isSelected
                          ? isOptionHeavy
                            ? 'bg-red-500/20 border-red-500/50 text-red-200'
                            : 'bg-emerald-500/20 border-emerald-500/50 text-emerald-200'
                          : 'bg-gray-800/30 border-gray-700/50 text-gray-300 hover:bg-gray-700/30 hover:border-gray-500'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span>{opt.text}</span>
                        <span
                          className={`text-[10px] font-bold ${
                            isOptionHeavy ? 'text-red-400' : 'text-emerald-400'
                          }`}
                        >
                          {toArabicNumeral(opt.weight)}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          );
        })}

        {allAnswered && !showTotal && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center"
          >
            <button
              onClick={handleCalculate}
              className="btn-gradient-gold px-8 py-3 rounded-xl text-white font-bold flex items-center gap-2 mx-auto"
            >
              <Calculator className="w-5 h-5" />
              احسب وزني الطاقي اليومي
            </button>
          </motion.div>
        )}

        <AnimatePresence>
          {showTotal && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="glass-card p-6 text-center relative overflow-hidden"
              
            >
              <div
                className="absolute -inset-1 -z-10 opacity-20 blur-2xl"
                style={{
                  background: `radial-gradient(circle at center, ${
                    totalWeight >= 70 ? '#dc2626' : totalWeight >= 40 ? '#f59e0b' : '#22c55e'
                  }, transparent 70%)`,
                }}
              />
              <h3 className="text-lg font-bold text-gold mb-2">وزنك الطاقي اليومي</h3>
              <div
                className="text-6xl font-bold mb-2"
                style={{
                  color: totalWeight >= 70 ? '#dc2626' : totalWeight >= 40 ? '#f59e0b' : '#22c55e',
                }}
              >
                {toArabicNumeral(totalWeight)}
              </div>
              <p className="text-sm text-gray-400 mb-4">
                {totalWeight >= 70
                  ? 'ثقيل - أنت بحاجة لتطهير طاقي اليوم'
                  : totalWeight >= 40
                  ? 'متوسط - انتبه لمصادر الثقل وحاول تخفيفها'
                  : 'خفيف - حالتك الطاقية ممتازة'}
              </p>

              <div className="w-full h-2 bg-gray-700 rounded-full mb-4 overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{
                    width: `${totalWeight}%`,
                    background: `linear-gradient(90deg, ${
                      totalWeight >= 70 ? '#dc2626' : totalWeight >= 40 ? '#f59e0b' : '#22c55e'
                    }80, ${
                      totalWeight >= 70 ? '#dc2626' : totalWeight >= 40 ? '#f59e0b' : '#22c55e'
                    })`,
                  }}
                />
              </div>

              <button
                onClick={handleReset}
                className="text-xs text-gray-400 hover:text-purple-300 transition-colors"
              >
                إعادة الاختبار
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export function EnergyWeightsSection() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8" >
      <SectionHeader section={sectionMeta}>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs">
          <span className="tag-chip flex items-center gap-1">
            <Scale className="w-3 h-3 text-amber-300" /> الأوزان الطاقية
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Users className="w-3 h-3 text-purple-300" /> تصنيفات الأوزان
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Circle className="w-3 h-3 text-emerald-300" /> ممارسات التخفيف
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Calculator className="w-3 h-3 text-pink-300" /> السجل اليومي
          </span>
        </div>
      </SectionHeader>

      <Tabs dir="rtl" defaultValue="weights" className="w-full">
        <TabsList className="glass-card p-1.5 h-auto flex flex-wrap gap-1 w-full justify-center">
          <TabsTrigger
            value="weights"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Weight className="w-4 h-4" />
            <span className="hidden sm:inline">الأوزان الطاقية</span>
            <span className="sm:hidden">الأوزان</span>
          </TabsTrigger>
          <TabsTrigger
            value="categories"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Users className="w-4 h-4" />
            <span className="hidden sm:inline">تصنيفات الأوزان</span>
            <span className="sm:hidden">التصنيفات</span>
          </TabsTrigger>
          <TabsTrigger
            value="practices"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Sun className="w-4 h-4" />
            <span className="hidden sm:inline">ممارسات التخفيف</span>
            <span className="sm:hidden">الممارسات</span>
          </TabsTrigger>
          <TabsTrigger
            value="log"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Calculator className="w-4 h-4" />
            <span className="hidden sm:inline">السجل اليومي</span>
            <span className="sm:hidden">السجل</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="weights" className="mt-6">
          <EnergyWeightsTab />
        </TabsContent>
        <TabsContent value="categories" className="mt-6">
          <WeightCategoriesTab />
        </TabsContent>
        <TabsContent value="practices" className="mt-6">
          <LighteningPracticesTab />
        </TabsContent>
        <TabsContent value="log" className="mt-6">
          <DailyWeightLogTab />
        </TabsContent>
      </Tabs>

      <div className="mt-10 text-center text-[11px] text-gray-500 max-w-2xl mx-auto">
        الوعي بأوزانك الطاقية هو الخطوة الأولى لتحرير نفسك مما يثقل روحك. كل وزن تحمله يعلمك شيئا عن نفسك.
      </div>
    </div>
  );
}

