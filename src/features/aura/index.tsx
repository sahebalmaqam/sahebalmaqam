'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Eye,
  Layers,
  Palette,
  HelpCircle,
  Sun,
  Heart,
  Activity,
  CheckCircle2,
  AlertCircle,
  ChevronLeft,
  ChevronDown,
  RefreshCw,
  Info,
  Zap,
  Globe,
} from 'lucide-react';
import { SectionHeader } from '@/shared/ui/section-header';
import { getSection } from '@/shared/lib/sections-data';
import {
  AURA_COLORS,
  AURA_LAYERS,
  AURA_SEEING_STEPS,
  AURA_QUIZ,
  getAuraColorById,
  type AuraColor,
  type AuraLayer,
} from '@/shared/lib/data/aura-data';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/shared/ui/tabs';
import { Button } from '@/shared/ui/button';
import { Badge } from '@/shared/ui/badge';
import { Progress } from '@/shared/ui/progress';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/shared/ui/dialog';
import { cn } from '@/shared/lib/utils';
import { toArabicNumeral } from '@/shared/lib/utils';
import { useIsRtl } from '@/shared/hooks/use-rtl';

const sectionMeta = getSection('aurareading')!;

/* ============================================================
   Aura Color Card
   ============================================================ */
function AuraColorCard({
  data,
  index,
  onClick,
}: {
  data: AuraColor;
  index: number;
  onClick: () => void;
}) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.4, delay: index * 0.04 }}
      whileHover={{ y: -6, scale: 1.02 }}
      onClick={onClick}
      className="group glass-card p-5 text-start relative overflow-hidden w-full"
      
    >
      <div
        className="absolute -inset-1 -z-10 opacity-0 group-hover:opacity-30 blur-2xl transition-opacity duration-500"
        style={{
          background: `radial-gradient(circle at center, ${data.color}, transparent 70%)`,
        }}
      />
      <div className="flex items-start gap-3 mb-3">
        <div
          className="w-14 h-14 rounded-full flex-shrink-0"
          style={{
            background: `radial-gradient(circle at 35% 35%, ${data.color}, ${data.color}80)`,
            boxShadow: `0 0 25px ${data.color}80, inset 0 0 10px rgba(255,255,255,0.3)`,
            border: `2px solid ${data.color}`,
          }}
        />
        <div className="flex-1 min-w-0">
          <h3 className="text-xl font-bold text-gold group-hover:text-yellow-300 transition-colors">
            {data.name}
          </h3>
          <p className="text-[11px] text-gray-500 mt-1 line-clamp-2 leading-relaxed">
            {data.meaning}
          </p>
        </div>
      </div>
      <div className="flex flex-wrap gap-1.5 mt-2">
        {data.personalityTraits.slice(0, 3).map((t) => (
          <span key={t} className="tag-chip text-[10px] py-0.5 px-2">{t}</span>
        ))}
      </div>
    </motion.button>
  );
}

/* ============================================================
   Aura Color Detail Dialog
   ============================================================ */
function AuraColorDialog({
  data,
  open,
  onOpenChange,
}: {
  data: AuraColor | null;
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  if (!data) return null;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl bg-[#0f0f1a] border-purple-500/30 text-white modal-scroll max-h-[90vh] overflow-x-hidden overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center gap-4 mb-2">
            <div
              className="w-16 h-16 rounded-full flex-shrink-0"
              style={{
                background: `radial-gradient(circle at 35% 35%, ${data.color}, ${data.color}80)`,
                boxShadow: `0 0 30px ${data.color}90, inset 0 0 12px rgba(255,255,255,0.3)`,
                border: `2px solid ${data.color}`,
              }}
            />
            <div>
              <DialogTitle className="text-2xl text-gold">{data.name}</DialogTitle>
              <DialogDescription className="text-gray-400 text-sm">
                لون الهالة ودلالته الطاقية
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-4" >
          <div className="glass-card p-4">
            <p className="text-gray-300 leading-relaxed text-sm">{data.meaning}</p>
          </div>

          <div>
            <h4 className="text-gold font-semibold mb-2 text-sm flex items-center gap-2">
              <Sun className="w-4 h-4" /> سمات الشخصية
            </h4>
            <div className="flex flex-wrap gap-2">
              {data.personalityTraits.map((t) => (
                <span key={t} className="tag-chip text-xs">{t}</span>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-3">
            <div className="glass-card p-4 border-purple-500/20">
              <h4 className="text-purple-300 font-semibold mb-2 text-sm flex items-center gap-2">
                <Heart className="w-4 h-4" /> الحالة الشعورية
              </h4>
              <p className="text-xs text-gray-300 leading-relaxed">{data.emotionalState}</p>
            </div>
            <div className="glass-card p-4 border-emerald-500/20">
              <h4 className="text-emerald-300 font-semibold mb-2 text-sm flex items-center gap-2">
                <Activity className="w-4 h-4" /> مؤشرات الصحة
              </h4>
              <ul className="space-y-1">
                {data.healthIndicators.map((h, i) => (
                  <li key={i} className="text-xs text-gray-300 flex items-start gap-2">
                    <span className="text-emerald-300 mt-0.5">◆</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="glass-card p-4 border-yellow-500/20">
            <h4 className="text-yellow-300 font-semibold mb-2 text-sm flex items-center gap-2">
              <Sun className="w-4 h-4" /> الأهمية الروحية
            </h4>
            <p className="text-xs text-gray-300 leading-relaxed">{data.spiritualSignificance}</p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

/* ============================================================
   Aura Layer Card
   ============================================================ */
function AuraLayerCard({ data, index }: { data: AuraLayer; index: number }) {
  const [expanded, setExpanded] = React.useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="group glass-card p-5 text-start"
      
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center font-bold text-white flex-shrink-0"
            style={{
              background: `linear-gradient(135deg, ${data.color}50, ${data.color}20)`,
              boxShadow: `0 0 15px ${data.color}50`,
              border: `1px solid ${data.color}60`,
            }}
          >
            {toArabicNumeral(index + 1)}
          </div>
          <div>
            <h3 className="text-lg font-bold text-gold">{data.name}</h3>
            <span className="text-[10px] text-gray-500">{data.englishName}</span>
          </div>
        </div>
        <button
          onClick={() => setExpanded(!expanded)}
          className="text-purple-300 hover:text-purple-200 transition-colors"
        >
          <ChevronDown className={cn('w-4 h-4 transition-transform', expanded && 'rotate-180')} />
        </button>
      </div>

      <div className="text-[11px] text-gray-500 mb-2 flex items-center gap-2">
        <Globe className="w-3 h-3" /> المسافة: <span className="text-purple-300">{data.distance}</span>
      </div>
      <p className="text-xs text-gray-400 leading-relaxed mb-3">{data.function}</p>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="space-y-3 overflow-hidden"
          >
            <div className="glass-card p-3 border-purple-500/10">
              <h4 className="text-purple-300 font-semibold mb-1 text-[11px] flex items-center gap-2">
                <Eye className="w-3.5 h-3.5" /> كيف تحس بها
              </h4>
              <p className="text-[11px] text-gray-400 leading-relaxed">{data.howToSense}</p>
            </div>
            <div className="grid grid-cols-1 gap-2">
              <div className="glass-card p-3 border-emerald-500/10">
                <h4 className="text-emerald-300 font-semibold mb-1 text-[11px] flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5" /> علامات الصحة
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {data.healthySigns.map((s) => (
                    <span key={s} className="tag-chip text-[10px] py-0.5 px-2">{s}</span>
                  ))}
                </div>
              </div>
              <div className="glass-card p-3 border-rose-500/10">
                <h4 className="text-rose-300 font-semibold mb-1 text-[11px] flex items-center gap-2">
                  <AlertCircle className="w-3.5 h-3.5" /> علامات الاختلال
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {data.imbalancedSigns.map((s) => (
                    <span key={s} className="tag-chip text-[10px] py-0.5 px-2">{s}</span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/* ============================================================
   Seeing Steps Tab
   ============================================================ */
function SeeingTab() {
  const isRtl = useIsRtl();
  return (
    <div className="space-y-4" >
      <div className="glass-card p-5 glow-border">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-xl btn-gradient-purple flex items-center justify-center">
            <Eye className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-gold">دليل رؤية الهالة خطوة بخطوة</h3>
            <p className="text-xs text-gray-400">سبع خطوات عملية لتتعلم رؤية الهالة في أيام قليلة من الممارسة</p>
          </div>
        </div>
      </div>

      <div className="relative">
        {/* Vertical line */}
        <div className="absolute end-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-500/50 via-purple-500/30 to-transparent" />

        <div className="space-y-4">
          {AURA_SEEING_STEPS.map((step, i) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, x: isRtl ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="relative pe-16"
            >
              <div
                className="absolute end-0 top-3 w-12 h-12 rounded-full flex items-center justify-center font-bold text-white z-10"
                style={{
                  background: `linear-gradient(135deg, #8b5cf6, #6d28d9)`,
                  boxShadow: `0 0 20px rgba(139,92,246,0.5)`,
                  border: `2px solid rgba(167,139,250,0.5)`,
                }}
              >
                {toArabicNumeral(i + 1)}
              </div>
              <div className="glass-card p-5">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <h4 className="text-lg font-bold text-gold">{step.title}</h4>
                  <Badge className="bg-purple-500/20 text-purple-200 border-purple-500/30 text-[10px] flex items-center gap-1">
                    <Zap className="w-3 h-3" /> {step.duration}
                  </Badge>
                </div>
                <p className="text-sm text-gray-300 leading-relaxed mb-3">{step.description}</p>
                <div className="space-y-1.5">
                  {step.tips.map((tip, ti) => (
                    <div key={ti} className="flex items-start gap-2 text-xs text-gray-400">
                      <span className="text-purple-300 mt-0.5">◆</span>
                      <span className="leading-relaxed">{tip}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   Quiz Tab
   ============================================================ */
function QuizTab() {
  const isRtl = useIsRtl();
  const [current, setCurrent] = React.useState(0);
  const [answers, setAnswers] = React.useState<string[]>([]);
  const [finished, setFinished] = React.useState(false);

  const total = AURA_QUIZ.length;
  const question = AURA_QUIZ[current];

  const answer = (color: string) => {
    const next = [...answers];
    next[current] = color;
    setAnswers(next);
    if (current < total - 1) {
      setCurrent(current + 1);
    } else {
      setFinished(true);
    }
  };

  const reset = () => {
    setCurrent(0);
    setAnswers([]);
    setFinished(false);
  };

  // Calculate dominant color
  const counts: Record<string, number> = {};
  answers.forEach((c) => {
    counts[c] = (counts[c] || 0) + 1;
  });
  const dominantId = Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0];
  const dominantColor = dominantId ? getAuraColorById(dominantId) : null;
  const progress = ((current + (finished ? 1 : 0)) / total) * 100;

  return (
    <div className="space-y-5" >
      <div className="glass-card p-5 glow-border">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl btn-gradient-purple flex items-center justify-center">
            <HelpCircle className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-gold">اختبار هالتك الطاقية</h3>
            <p className="text-xs text-gray-400">عشرة أسئلة تكشف اللون المهيمن على هالتك الآن</p>
          </div>
        </div>
        <Progress value={progress} className="h-2 bg-purple-900/30" />
        <div className="flex items-center justify-between mt-2 text-xs text-gray-400">
          <span>السؤال {toArabicNumeral(current + 1)} من {toArabicNumeral(total)}</span>
          {answers[current] && <span className="text-emerald-300">تمت الإجابة</span>}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {(!finished && question) ? (
          <motion.div
            key={current}
            initial={{ opacity: 0, x: isRtl ? -30 : 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: isRtl ? 30 : -30 }}
            className="glass-card p-6"
          >
            <h4 className="text-xl font-bold text-gold mb-5 leading-relaxed">{question.question}</h4>
            <div className="grid sm:grid-cols-2 gap-3">
              {question.options.map((opt, i) => {
                const color = getAuraColorById(opt.color);
                return (
                  <motion.button
                    key={i}
                    whileHover={{ y: -3, scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => answer(opt.color)}
                    className="glass-card p-4 text-start border border-purple-500/20 hover:border-purple-500/50 transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="w-8 h-8 rounded-full flex-shrink-0"
                        style={{
                          background: `radial-gradient(circle at 35% 35%, ${color?.color}, ${color?.color}80)`,
                          boxShadow: `0 0 12px ${color?.color}80`,
                          border: `2px solid ${color?.color}`,
                        }}
                      />
                      <span className="text-sm text-gray-200 group-hover:text-white transition-colors">
                        {opt.text}
                      </span>
                    </div>
                  </motion.button>
                );
              })}
            </div>
            <div className="flex items-center justify-between mt-5">
              <Button
                onClick={() => current > 0 && setCurrent(current - 1)}
                variant="outline"
                className="border-purple-500/30 text-purple-200"
                disabled={current === 0}
              >
                <ChevronLeft className="w-4 h-4 rtl:rotate-180" /> السابق
              </Button>
              <span className="text-xs text-gray-500">
                {toArabicNumeral(current + 1)} / {toArabicNumeral(total)}
              </span>
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card p-6 glow-border text-center"
          >
            <p className="text-sm text-purple-300 mb-2">اللون المهيمن على هالتك</p>
            {dominantColor && (
              <>
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                  className="w-32 h-32 rounded-full mx-auto mb-4 relative"
                  style={{
                    background: `radial-gradient(circle at 35% 35%, ${dominantColor.color}, ${dominantColor.color}80)`,
                    boxShadow: `0 0 60px ${dominantColor.color}90, inset 0 0 20px rgba(255,255,255,0.3)`,
                    border: `3px solid ${dominantColor.color}`,
                  }}
                >
                  <div className="absolute inset-0 rounded-full animate-pulse opacity-50"
                    style={{ background: `radial-gradient(circle, ${dominantColor.color}40, transparent 70%)` }}
                  />
                </motion.div>
                <h3 className="text-3xl font-bold text-gold mb-2">{dominantColor.name}</h3>
                <p className="text-sm text-gray-300 leading-relaxed max-w-2xl mx-auto mb-4">
                  {dominantColor.meaning}
                </p>
                <div className="glass-card p-4 text-start max-w-2xl mx-auto">
                  <h4 className="text-purple-300 font-semibold mb-2 text-sm">سمات شخصيتك الطاقية</h4>
                  <div className="flex flex-wrap gap-2 justify-center">
                    {dominantColor.personalityTraits.map((t) => (
                      <span key={t} className="tag-chip text-xs">{t}</span>
                    ))}
                  </div>
                </div>
                <div className="glass-card p-4 text-start max-w-2xl mx-auto mt-3 border-yellow-500/20">
                  <h4 className="text-yellow-300 font-semibold mb-2 text-sm">الأهمية الروحية</h4>
                  <p className="text-xs text-gray-300 leading-relaxed">{dominantColor.spiritualSignificance}</p>
                </div>
              </>
            )}
            <Button onClick={reset} className="btn-gradient-purple text-white mt-6">
              <RefreshCw className="w-4 h-4 ms-2" /> أعد الاختبار
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ============================================================
   Main Section
   ============================================================ */
export function AuraSection() {
  const [selectedColor, setSelectedColor] = React.useState<AuraColor | null>(null);
  const [colorOpen, setColorOpen] = React.useState(false);

  const openColor = (c: AuraColor) => {
    setSelectedColor(c);
    setColorOpen(true);
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl" >
      <SectionHeader section={sectionMeta}>
        <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
          <span className="tag-chip flex items-center gap-1">
            <Palette className="w-3 h-3 text-pink-300" /> 14 لون
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Layers className="w-3 h-3 text-purple-300" /> 7 طبقات
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Eye className="w-3 h-3 text-yellow-300" /> 7 خطوات
          </span>
          <span className="tag-chip flex items-center gap-1">
            <HelpCircle className="w-3 h-3 text-emerald-300" /> اختبار 10 أسئلة
          </span>
        </div>
      </SectionHeader>

      <Tabs dir="rtl" defaultValue="colors" className="w-full">
        <TabsList className="glass-card p-1.5 h-auto flex flex-wrap gap-1 w-full justify-center">
          <TabsTrigger
            value="colors"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Palette className="w-4 h-4" />
            <span className="hidden sm:inline">ألوان الهالة</span>
            <span className="sm:hidden">الألوان</span>
          </TabsTrigger>
          <TabsTrigger
            value="layers"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Layers className="w-4 h-4" />
            <span className="hidden sm:inline">طبقات الهالة</span>
            <span className="sm:hidden">الطبقات</span>
          </TabsTrigger>
          <TabsTrigger
            value="seeing"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Eye className="w-4 h-4" />
            <span className="hidden sm:inline">كيف ترى الهالة</span>
            <span className="sm:hidden">الرؤية</span>
          </TabsTrigger>
          <TabsTrigger
            value="quiz"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <HelpCircle className="w-4 h-4" />
            <span className="hidden sm:inline">اختبار هالتك</span>
            <span className="sm:hidden">الاختبار</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="colors" className="mt-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {AURA_COLORS.map((color, i) => (
              <AuraColorCard
                key={color.id}
                data={color}
                index={i}
                onClick={() => openColor(color)}
              />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="layers" className="mt-6">
          <div className="grid sm:grid-cols-2 gap-4">
            {AURA_LAYERS.map((layer, i) => (
              <AuraLayerCard key={layer.id} data={layer} index={i} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="seeing" className="mt-6">
          <SeeingTab />
        </TabsContent>

        <TabsContent value="quiz" className="mt-6">
          <QuizTab />
        </TabsContent>
      </Tabs>

      <AuraColorDialog data={selectedColor} open={colorOpen} onOpenChange={setColorOpen} />

      <div className="mt-12 glass-card p-5 flex items-start gap-3" >
        <Info className="w-5 h-5 text-yellow-300 flex-shrink-0 mt-0.5" />
        <p className="text-xs text-gray-400 leading-relaxed">
          قراءة الهالة ممارسة روحية تعمق وعيك بذاتك وبالآخرين. النتائج تأويلية تعكس حالتك الشعورية الراهنة وقد تتغير مع التطهير والتأمل. ليست تشخيصا طبيا ولا بديلا عن الاستشارة المتخصصة.
        </p>
      </div>
    </div>
  );
}

