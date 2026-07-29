'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import {
  Sun,
  Droplet,
  Zap,
  Eye,
  Award,
  HelpCircle,
  RefreshCw,
  Lightbulb,
  CheckCircle2,
  AlertTriangle,
  Activity,
  Heart,
} from 'lucide-react';
import { SectionHeader } from '@/shared/ui/section-header';
import { getSection } from '@/shared/lib/sections-data';
import {
  SPECTRUM_COLORS,
  CHROMO_THERAPY,
  INVISIBLE_LIGHT,
  COLOR_QUIZ,
  POWER_COLORS,
  toArabicNumeral,
  type SpectrumColor,
  type ChromoTherapy,
  type InvisibleLight,
  type PowerColor,
} from '@/shared/lib/data/em-colors-data';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/shared/ui/tabs';
import { Button } from '@/shared/ui/button';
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

const sectionMeta = getSection('emcolors')!;

/* ============================================================
   Spectrum Color Card (Tab 1)
   ============================================================ */
function SpectrumColorCard({
  data,
  index,
  onClick,
}: {
  data: SpectrumColor;
  index: number;
  onClick: () => void;
}) {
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
      <div
        className="absolute -inset-1 -z-10 opacity-0 group-hover:opacity-30 blur-2xl transition-opacity duration-500"
        style={{
          background: `radial-gradient(circle at center, ${data.color}, transparent 70%)`,
        }}
      />
      <div
        className="w-14 h-14 rounded-2xl flex items-center justify-center mb-3 text-white font-bold text-lg"
        style={{
          background: `linear-gradient(135deg, ${data.color}, ${data.color}80)`,
          boxShadow: `0 0 20px ${data.color}60`,
          border: `1px solid ${data.color}`,
        }}
      >
        {data.arabicName.charAt(0)}
      </div>
      <h3 className="text-xl font-bold text-gold mb-2">{data.arabicName}</h3>
      <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed">
        {data.wavelength}
      </p>
      <Badge
        className="mt-3 text-[10px]"
        style={{
          background: `${data.color}20`,
          color: data.color,
          border: `1px solid ${data.color}40`,
        }}
      >
        {data.chakra}
      </Badge>
    </motion.button>
  );
}

function SpectrumColorDialog({
  data,
  open,
  onOpenChange,
}: {
  data: SpectrumColor | null;
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  if (!data) return null;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl bg-[#0f0f1a] border-purple-500/30 text-white modal-scroll max-h-[90vh] overflow-x-hidden overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl flex items-center gap-3">
            <span
              className="w-10 h-10 rounded-xl"
              style={{
                background: `linear-gradient(135deg, ${data.color}, ${data.color}80)`,
                boxShadow: `0 0 20px ${data.color}60`,
              }}
            />
            <span className="text-gold">{data.arabicName}</span>
          </DialogTitle>
          <DialogDescription className="text-gray-400">{data.chakra}</DialogDescription>
        </DialogHeader>
        <div className="space-y-4" >
          <div className="grid grid-cols-2 gap-3">
            <div className="glass-card p-3 text-center">
              <p className="text-xs text-gray-400 mb-1">طول الموجة</p>
              <p className="text-gold font-bold text-sm">{data.wavelength}</p>
            </div>
            <div className="glass-card p-3 text-center">
              <p className="text-xs text-gray-400 mb-1">التردد</p>
              <p className="text-gold font-bold text-sm">{data.frequency}</p>
            </div>
          </div>
          <div className="glass-card p-4">
            <h4 className="text-gold mb-3 text-sm font-bold flex items-center gap-2">
              <Sun className="w-4 h-4" /> الخصائص
            </h4>
            <ul className="space-y-2">
              {data.properties.map((s, i) => (
                <li key={i} className="text-sm text-gray-300 flex items-start gap-2">
                  <span style={{ color: data.color }}>◆</span>
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="glass-card p-4 border-e-2" style={{ borderColor: data.color }}>
            <h4 className="text-gold mb-3 text-sm font-bold flex items-center gap-2">
              <Heart className="w-4 h-4" /> الخصائص الشفائية
            </h4>
            <ul className="space-y-2">
              {data.healing.map((s, i) => (
                <li key={i} className="text-sm text-gray-200 flex items-start gap-2">
                  <span style={{ color: data.color }}>✦</span>
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

/* ============================================================
   Chromo Therapy Card (Tab 2)
   ============================================================ */
function ChromoTherapyCard({ data, index }: { data: ChromoTherapy; index: number }) {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <motion.button
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: '-30px' }}
        transition={{ duration: 0.4, delay: index * 0.05 }}
        whileHover={{ y: -6, scale: 1.02 }}
        onClick={() => setOpen(true)}
        className="group glass-card p-5 text-start relative overflow-hidden w-full"
        
      >
        <div
          className="absolute -inset-1 -z-10 opacity-0 group-hover:opacity-30 blur-2xl transition-opacity duration-500"
          style={{
            background: `radial-gradient(circle at center, ${data.color}, transparent 70%)`,
          }}
        />
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center mb-3 text-white"
          style={{
            background: `linear-gradient(135deg, ${data.color}, ${data.color}80)`,
            border: `1px solid ${data.color}`,
          }}
        >
          <Activity className="w-5 h-5" />
        </div>
        <h3 className="text-lg font-bold text-gold mb-2">{data.arabicName}</h3>
        <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed">{data.condition}</p>
        <Badge
          className="mt-3 text-[10px]"
          style={{
            background: `${data.color}20`,
            color: data.color,
            border: `1px solid ${data.color}40`,
          }}
        >
          {data.duration}
        </Badge>
      </motion.button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-2xl bg-[#0f0f1a] border-purple-500/30 text-white modal-scroll max-h-[90vh] overflow-x-hidden overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl flex items-center gap-3">
              <span
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: `linear-gradient(135deg, ${data.color}, ${data.color}80)` }}
              >
                <Activity className="w-5 h-5 text-white" />
              </span>
              <span className="text-gold">{data.arabicName}</span>
            </DialogTitle>
            <DialogDescription className="text-gray-400">{data.condition}</DialogDescription>
          </DialogHeader>
          <div className="space-y-4" >
            <div className="glass-card p-4">
              <h4 className="text-gold mb-2 text-sm font-bold">الطريقة</h4>
              <p className="text-gray-300 text-sm leading-relaxed">{data.method}</p>
            </div>
            <div className="glass-card p-4">
              <h4 className="text-gold mb-3 text-sm font-bold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" /> الفوائد
              </h4>
              <ul className="space-y-2">
                {data.benefits.map((s, i) => (
                  <li key={i} className="text-sm text-gray-300 flex items-start gap-2">
                    <span style={{ color: data.color }}>◆</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="glass-card p-4 border-e-2" style={{ borderColor: '#dc2626' }}>
              <h4 className="text-red-400 mb-2 text-sm font-bold flex items-center gap-2">
                <AlertTriangle className="w-4 h-4" /> محاذير
              </h4>
              <p className="text-gray-200 text-sm leading-relaxed">{data.warning}</p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

/* ============================================================
   Invisible Light Card (Tab 3)
   ============================================================ */
function InvisibleLightCard({
  data,
  index,
  onClick,
}: {
  data: InvisibleLight;
  index: number;
  onClick: () => void;
}) {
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
      <div
        className="absolute -inset-1 -z-10 opacity-0 group-hover:opacity-30 blur-2xl transition-opacity duration-500"
        style={{
          background: `radial-gradient(circle at center, ${data.color}, transparent 70%)`,
        }}
      />
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center mb-3"
        style={{
          background: `linear-gradient(135deg, ${data.color}40, ${data.color}20)`,
          border: `1px solid ${data.color}50`,
        }}
      >
        <Zap className="w-5 h-5" style={{ color: data.color }} />
      </div>
      <h3 className="text-lg font-bold text-gold mb-1">{data.arabicName}</h3>
      <p className="text-[11px] text-gray-500 mb-2">{data.type}</p>
      <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed">{data.description}</p>
    </motion.button>
  );
}

function InvisibleLightDialog({
  data,
  open,
  onOpenChange,
}: {
  data: InvisibleLight | null;
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  if (!data) return null;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl bg-[#0f0f1a] border-purple-500/30 text-white modal-scroll max-h-[90vh] overflow-x-hidden overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl text-gold flex items-center gap-2">
            <Zap className="w-6 h-6" style={{ color: data.color }} />
            {data.arabicName}
          </DialogTitle>
          <DialogDescription className="text-gray-400">{data.type}</DialogDescription>
        </DialogHeader>
        <div className="space-y-4" >
          <div className="glass-card p-3 text-center">
            <p className="text-xs text-gray-400 mb-1">طول الموجة</p>
            <p className="text-gold font-bold">{data.wavelength}</p>
          </div>
          <div className="glass-card p-4">
            <h4 className="text-gold mb-2 text-sm font-bold">الوصف العلمي</h4>
            <p className="text-gray-300 text-sm leading-relaxed">{data.description}</p>
          </div>
          <div className="glass-card p-4 border-e-2" style={{ borderColor: data.color }}>
            <h4 className="text-gold mb-2 text-sm font-bold">الدلالة الروحية</h4>
            <p className="text-gray-200 text-sm leading-relaxed">{data.spiritual}</p>
          </div>
          <div className="glass-card p-4">
            <h4 className="text-gold mb-3 text-sm font-bold">الاستخدامات</h4>
            <ul className="space-y-2">
              {data.uses.map((s, i) => (
                <li key={i} className="text-sm text-gray-300 flex items-start gap-2">
                  <span style={{ color: data.color }}>◆</span>
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

/* ============================================================
   Color Quiz Tab
   ============================================================ */
function ColorQuizTab() {
  const [answers, setAnswers] = React.useState<Record<number, string>>({});
  const [result, setResult] = React.useState<PowerColor | null>(null);
  const [showResult, setShowResult] = React.useState(false);

  const selectAnswer = (qid: number, color: string) => {
    setAnswers((prev) => ({ ...prev, [qid]: color }));
  };

  const calculateResult = () => {
    const counts: Record<string, number> = {};
    Object.values(answers).forEach((c) => {
      counts[c] = (counts[c] || 0) + 1;
    });
    let topColor = 'red';
    let maxCount = 0;
    Object.entries(counts).forEach(([c, n]) => {
      if (n > maxCount) {
        maxCount = n;
        topColor = c;
      }
    });
    const power = POWER_COLORS.find((p) => p.id === topColor) ?? POWER_COLORS[0] ?? null;
    setResult(power);
    setShowResult(true);
    toast.success('تم تحليل لونك الشخصي');
  };

  const resetQuiz = () => {
    setAnswers({});
    setResult(null);
    setShowResult(false);
  };

  const answeredCount = Object.keys(answers).length;
  const allAnswered = answeredCount === COLOR_QUIZ.length;

  if (showResult && result) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-6"
        
      >
        <div
          className="glass-card p-8 text-center relative overflow-hidden"
          style={{
            background: `linear-gradient(135deg, ${result.color}15, transparent)`,
            border: `1px solid ${result.color}40`,
          }}
        >
          <div
            className="absolute -inset-1 -z-10 opacity-20 blur-3xl"
            style={{ background: `radial-gradient(circle at center, ${result.color}, transparent)` }}
          />
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15 }}
            className="w-24 h-24 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-3xl font-bold"
            style={{
              background: `linear-gradient(135deg, ${result.color}, ${result.color}80)`,
              boxShadow: `0 0 50px ${result.color}60`,
            }}
          >
            {result.arabicName.charAt(0)}
          </motion.div>
          <h3 className="text-3xl font-bold mb-2 text-gold">{result.arabicName}</h3>
          <p className="text-gray-300 leading-relaxed max-w-2xl mx-auto">{result.description}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="glass-card p-5">
            <h4 className="text-gold mb-3 font-bold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" /> صفاتك
            </h4>
            <ul className="space-y-2">
              {result.qualities.map((s, i) => (
                <li key={i} className="text-sm text-gray-300 flex items-start gap-2">
                  <span style={{ color: result.color }}>◆</span>
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="glass-card p-5">
            <h4 className="text-gold mb-3 font-bold flex items-center gap-2">
              <Lightbulb className="w-4 h-4" /> ممارساتك
            </h4>
            <ul className="space-y-2">
              {result.practices.map((s, i) => (
                <li key={i} className="text-sm text-gray-300 flex items-start gap-2">
                  <span style={{ color: result.color }}>✦</span>
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="text-center">
          <Button
            onClick={resetQuiz}
            variant="outline"
            className="border-purple-500/30 text-purple-300 hover:bg-purple-500/10"
          >
            <RefreshCw className="w-4 h-4 ms-2" />
            إعادة الاختبار
          </Button>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="space-y-6" >
      <div className="glass-card p-4 flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm text-gray-300">
          <HelpCircle className="w-4 h-4 text-purple-300" />
          <span>أجب بصدق لتعرف لونك الشخصي</span>
        </div>
        <Badge className="bg-purple-500/20 text-purple-200 border-purple-500/30">
          {toArabicNumeral(answeredCount)} من {toArabicNumeral(COLOR_QUIZ.length)}
        </Badge>
      </div>

      <div className="space-y-4">
        {COLOR_QUIZ.map((q, idx) => (
          <motion.div
            key={q.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.03 }}
            className="glass-card p-5"
          >
            <div className="flex items-start gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold bg-purple-500/20 text-purple-300 flex-shrink-0">
                {q.arabicId}
              </div>
              <h3 className="text-gold font-bold text-lg leading-snug">{q.question}</h3>
            </div>
            <div className="grid sm:grid-cols-2 gap-2">
              {q.options.map((opt, i) => {
                const colorObj = SPECTRUM_COLORS.find((c) => c.id === opt.color);
                const c = colorObj?.color || '#8b5cf6';
                const selected = answers[q.id] === opt.color;
                return (
                  <button
                    key={i}
                    onClick={() => selectAnswer(q.id, opt.color)}
                    className={cn(
                      'text-start p-3 rounded-xl border transition-all text-sm flex items-center gap-2',
                      selected
                        ? 'border-white/40 text-white'
                        : 'bg-white/5 border-white/10 text-gray-300 hover:bg-white/10'
                    )}
                    style={selected ? { background: `${c}30` } : {}}
                  >
                    <span
                      className="w-3 h-3 rounded-full flex-shrink-0"
                      style={{ background: c }}
                    />
                    <span>{opt.text}</span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="text-center">
        <Button
          onClick={calculateResult}
          disabled={!allAnswered}
          className="btn-gradient-purple px-8 py-3 disabled:opacity-40"
        >
          <Sun className="w-4 h-4 ms-2" />
          {allAnswered ? 'اعرف لونك الشخصي' : `أكمل الإجابة (${toArabicNumeral(COLOR_QUIZ.length - answeredCount)} متبقية)`}
        </Button>
      </div>
    </div>
  );
}

/* ============================================================
   Tab 1: Spectrum
   ============================================================ */
function SpectrumTab() {
  const [selected, setSelected] = React.useState<SpectrumColor | null>(null);
  return (
    <div className="space-y-6">
      <div className="glass-card p-4 text-sm text-gray-300 flex items-center gap-2">
        <Sun className="w-5 h-5 text-yellow-300 flex-shrink-0" />
        <p>الطيف المرئي سبعة ألوان من الأحمر إلى البنفسجي. كل لون له تردد وشفاء وارتباط بشاكرا.</p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {SPECTRUM_COLORS.map((c, i) => (
          <SpectrumColorCard key={c.id} data={c} index={i} onClick={() => setSelected(c)} />
        ))}
      </div>
      <SpectrumColorDialog
        data={selected}
        open={!!selected}
        onOpenChange={(v) => !v && setSelected(null)}
      />
    </div>
  );
}

/* ============================================================
   Tab 2: Chromotherapy
   ============================================================ */
function ChromoTab() {
  return (
    <div className="space-y-6">
      <div className="glass-card p-4 text-sm text-gray-300 flex items-center gap-2">
        <Droplet className="w-5 h-5 text-cyan-300 flex-shrink-0" />
        <p>العلاج بالألوان علم قديم وحديث. كل لون يعالج حالة محددة بطرق مختلفة. اتبع الطريقة والمحاذير بدقة.</p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {CHROMO_THERAPY.map((c, i) => (
          <ChromoTherapyCard key={c.id} data={c} index={i} />
        ))}
      </div>
    </div>
  );
}

/* ============================================================
   Tab 3: Invisible Light
   ============================================================ */
function InvisibleTab() {
  const [selected, setSelected] = React.useState<InvisibleLight | null>(null);
  return (
    <div className="space-y-6">
      <div className="glass-card p-4 text-sm text-gray-300 flex items-center gap-2">
        <Eye className="w-5 h-5 text-purple-300 flex-shrink-0" />
        <p>الطيف الكهرومغناطيسي أوسع من المرئي. الأشعة فوق البنفسجية وتحت الحمراء والسينية وغاما لها دلالات روحية.</p>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        {INVISIBLE_LIGHT.map((l, i) => (
          <InvisibleLightCard key={l.id} data={l} index={i} onClick={() => setSelected(l)} />
        ))}
      </div>
      <InvisibleLightDialog
        data={selected}
        open={!!selected}
        onOpenChange={(v) => !v && setSelected(null)}
      />
    </div>
  );
}

/* ============================================================
   MAIN: EmColorsSection
   ============================================================ */
export function EmColorsSection() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8" >
      <SectionHeader section={sectionMeta}>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs">
          <span className="tag-chip flex items-center gap-1">
            <Sun className="w-3 h-3 text-yellow-300" /> الطيف المرئي
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Droplet className="w-3 h-3 text-cyan-300" /> العلاج بالألوان
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Eye className="w-3 h-3 text-purple-300" /> الأشعة الخفية
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Award className="w-3 h-3 text-pink-300" /> اختبار لونك
          </span>
        </div>
      </SectionHeader>

      <Tabs dir="rtl" defaultValue="spectrum" className="w-full">
        <TabsList className="glass-card p-1.5 h-auto flex flex-wrap gap-1 w-full justify-center">
          <TabsTrigger
            value="spectrum"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Sun className="w-4 h-4" />
            <span className="hidden sm:inline">الطيف المرئي</span>
            <span className="sm:hidden">الطيف</span>
          </TabsTrigger>
          <TabsTrigger
            value="chromo"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Droplet className="w-4 h-4" />
            <span className="hidden sm:inline">العلاج بالألوان</span>
            <span className="sm:hidden">العلاج</span>
          </TabsTrigger>
          <TabsTrigger
            value="invisible"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Eye className="w-4 h-4" />
            <span className="hidden sm:inline">الأشعة الخفية</span>
            <span className="sm:hidden">الخفية</span>
          </TabsTrigger>
          <TabsTrigger
            value="quiz"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Award className="w-4 h-4" />
            <span className="hidden sm:inline">تحليل لونك</span>
            <span className="sm:hidden">الاختبار</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="spectrum" className="mt-6">
          <SpectrumTab />
        </TabsContent>
        <TabsContent value="chromo" className="mt-6">
          <ChromoTab />
        </TabsContent>
        <TabsContent value="invisible" className="mt-6">
          <InvisibleTab />
        </TabsContent>
        <TabsContent value="quiz" className="mt-6">
          <ColorQuizTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}
