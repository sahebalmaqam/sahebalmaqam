'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import {
  Eye,
  RefreshCw,
  Sun, Circle,
  Lightbulb,
  CheckCircle2,
  AlertCircle,
  Send,
  Heart,
  Moon,
  Target,
  HeartHandshake,
  BookOpen,
  Loader2,
} from 'lucide-react';
import { SectionHeader } from '@/shared/ui/section-header';
import { getSection } from '@/shared/lib/sections-data';
import {
  MIRROR_PRINCIPLES,
  REPEATING_PATTERNS,
  REFLECTION_TRANSFORMATIONS,
  COSMIC_REFLECTIONS_FACTS,
  type MirrorPrinciple,
  type RepeatingPattern,
  type ReflectionTransformation,
} from '@/shared/lib/data/cosmic-reflections-data';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/shared/ui/tabs';
import { Badge } from '@/shared/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/shared/ui/dialog';
import { toast } from 'sonner';

const sectionMeta = getSection('cosmicreflections')!;

const TRANSFORMATION_ICONS: Record<string, React.ReactNode> = {
  Heart: <Heart className="w-5 h-5" />,
  Moon: <Moon className="w-5 h-5" />,
  HeartHandshake: <HeartHandshake className="w-5 h-5" />,
  Target: <Target className="w-5 h-5" />,
};

/* ============================================================
   Tab 1: Mirror Principle
   ============================================================ */
function MirrorPrincipleCard({ data, index }: { data: MirrorPrinciple; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="glass-card p-6 text-start relative overflow-hidden"
      
    >
      <div className="absolute -inset-1 -z-10 opacity-15 blur-3xl" style={{ background: `radial-gradient(circle at center, ${data.color}, transparent 70%)` }} />
      <div className="flex items-center gap-3 mb-4">
        <div
          className="w-14 h-14 rounded-2xl flex items-center justify-center"
          style={{ background: `linear-gradient(135deg, ${data.color}40, ${data.color}20)`, border: `1px solid ${data.color}50`, boxShadow: `0 0 20px ${data.color}40` }}
        >
          <Eye className="w-6 h-6" style={{ color: data.color }} />
        </div>
        <h3 className="text-xl font-bold text-gold">{data.arabicName}</h3>
      </div>
      <p className="text-sm text-gray-300 leading-relaxed mb-4">{data.description}</p>

      <div className="glass-card p-3 bg-white/5 mb-4 border-e-2" style={{ borderColor: data.color }}>
        <h4 className="text-xs text-gold mb-1 font-bold">كيف يعمل</h4>
        <p className="text-xs text-gray-400 leading-relaxed">{data.howItWorks}</p>
      </div>

      <div className="mb-4">
        <h4 className="text-xs text-gold mb-2 font-bold flex items-center gap-1">
          <Lightbulb className="w-3 h-3" /> أمثلة
        </h4>
        <ul className="space-y-1.5">
          {data.examples.map((e, i) => (
            <li key={i} className="text-xs text-gray-300 flex items-start gap-2">
              <span style={{ color: data.color }}>◆</span>
              <span>{e}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="grid md:grid-cols-2 gap-3 mb-4">
        <div className="glass-card p-3 bg-white/5">
          <h4 className="text-xs text-gold mb-2 font-bold">العلامات</h4>
          <ul className="space-y-1.5">
            {data.signs.map((s, i) => (
              <li key={i} className="text-[11px] text-gray-300 flex items-start gap-2">
                <AlertCircle className="w-3 h-3 mt-0.5 flex-shrink-0" style={{ color: data.color }} />
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="glass-card p-3 bg-white/5 border-e-2" style={{ borderColor: data.color }}>
          <h4 className="text-xs text-gold mb-2 font-bold">الممارسة</h4>
          <p className="text-[11px] text-gray-300 leading-relaxed">{data.practice}</p>
        </div>
      </div>
    </motion.div>
  );
}

function MirrorTab() {
  return (
    <div className="space-y-6">
      <div className="glass-card p-4 text-sm text-gray-300 flex items-center gap-2" >
        <Eye className="w-5 h-5 text-purple-300 flex-shrink-0" />
        <p>قانون المرآة الكوني. كل ما تراه في الخارج انعكاس لحالتك الداخلية. أربعة أنواع من المرايا تكشف لك ما خفي.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {MIRROR_PRINCIPLES.map((m, i) => (
          <MirrorPrincipleCard key={m.id} data={m} index={i} />
        ))}
      </div>

      {/* Facts */}
      <div>
        <h2 className="text-2xl font-bold text-gold mb-4 flex items-center gap-2" >
          <Eye className="w-6 h-6" /> حقائق عن الانعكاسات
        </h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {COSMIC_REFLECTIONS_FACTS.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="glass-card p-4"
              
            >
              <h4 className="text-gold font-bold text-sm mb-2 flex items-center gap-2">
                <Sun className="w-4 h-4 text-yellow-400" />
                {f.fact}
              </h4>
              <p className="text-xs text-gray-400 leading-relaxed">{f.explanation}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   Tab 2: Repeating Patterns
   ============================================================ */
function PatternCard({ data, index, onClick }: { data: RepeatingPattern; index: number; onClick: () => void }) {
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
      <div className="absolute -inset-1 -z-10 opacity-0 group-hover:opacity-30 blur-2xl transition-opacity duration-500" style={{ background: `radial-gradient(circle at center, ${data.color}, transparent 70%)` }} />
      <div className="flex items-center gap-3 mb-3">
        <div
          className="w-12 h-12 rounded-2xl flex items-center justify-center"
          style={{ background: `linear-gradient(135deg, ${data.color}40, ${data.color}20)`, border: `1px solid ${data.color}50`, boxShadow: `0 0 20px ${data.color}40` }}
        >
          <RefreshCw className="w-5 h-5" style={{ color: data.color }} />
        </div>
        <h3 className="text-base font-bold text-gold">{data.arabicName}</h3>
      </div>
      <p className="text-xs text-gray-400 line-clamp-3 leading-relaxed">{data.description}</p>
      <Badge className="mt-3 text-[10px]" style={{ background: `${data.color}20`, color: data.color, border: `1px solid ${data.color}40` }}>
        اقرأ المزيد
      </Badge>
    </motion.button>
  );
}

function PatternDialog({ data, open, onOpenChange }: { data: RepeatingPattern | null; open: boolean; onOpenChange: (v: boolean) => void }) {
  if (!data) return null;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl bg-[#0f0f1a] border-purple-500/30 text-white modal-scroll max-h-[90vh] overflow-x-hidden overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl text-gold flex items-center gap-2">
            <RefreshCw className="w-6 h-6" style={{ color: data.color }} />
            {data.arabicName}
          </DialogTitle>
          <DialogDescription className="text-gray-400">نمط التكرار وما يعكسه</DialogDescription>
        </DialogHeader>
        <div className="space-y-4" >
          <div className="glass-card p-4">
            <p className="text-gray-300 leading-relaxed text-sm">{data.description}</p>
          </div>
          <div className="glass-card p-4 border-e-2" style={{ borderColor: data.color }}>
            <h4 className="text-gold mb-2 text-sm font-bold">ماذا يعني هذا التكرار</h4>
            <p className="text-gray-200 text-sm leading-relaxed">{data.whatItMeans}</p>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="glass-card p-4">
              <h4 className="text-gold mb-2 text-sm font-bold">المصدر الداخلي</h4>
              <p className="text-xs text-gray-300 leading-relaxed">{data.internalSource}</p>
            </div>
            <div className="glass-card p-4">
              <h4 className="text-gold mb-2 text-sm font-bold">الانعكاس الخارجي</h4>
              <p className="text-xs text-gray-300 leading-relaxed">{data.externalReflection}</p>
            </div>
          </div>
          <div className="glass-card p-4">
            <h4 className="text-gold mb-3 text-sm font-bold flex items-center gap-2">
              <Lightbulb className="w-4 h-4" /> كيف تكسر النمط
            </h4>
            <ol className="space-y-2">
              {data.howToBreak.map((s, i) => (
                <li key={i} className="text-sm text-gray-300 flex items-start gap-2">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold" style={{ background: `${data.color}30`, color: data.color }}>
                    {['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'][i]}
                  </span>
                  <span>{s}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="glass-card p-4 bg-purple-500/10 border-e-2 border-gold">
            <h4 className="text-gold mb-2 text-sm font-bold flex items-center gap-2">
              <Sun className="w-4 h-4 text-yellow-400" /> الدروس
            </h4>
            <ul className="space-y-2">
              {data.lessons.map((l, i) => (
                <li key={i} className="text-sm text-gray-200 flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 flex-shrink-0 text-yellow-400" />
                  <span>{l}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function PatternsTab() {
  const [selected, setSelected] = React.useState<RepeatingPattern | null>(null);
  return (
    <div className="space-y-6">
      <div className="glass-card p-4 text-sm text-gray-300 flex items-center gap-2" >
        <RefreshCw className="w-5 h-5 text-purple-300 flex-shrink-0" />
        <p>خمسة أنماط تكرار شائعة. كل تكرار يحمل رسالة. اضغط على أي نمط لرؤية معناه وكيف تكسره.</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {REPEATING_PATTERNS.map((p, i) => (
          <PatternCard key={p.id} data={p} index={i} onClick={() => setSelected(p)} />
        ))}
      </div>

      <PatternDialog data={selected} open={!!selected} onOpenChange={(v) => !v && setSelected(null)} />
    </div>
  );
}

/* ============================================================
   Tab 3: AI Reflection Analysis
   ============================================================ */
function AnalysisTab() {
  const [situation, setSituation] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const [analysis, setAnalysis] = React.useState('');

  const handleAnalyze = async () => {
    if (!situation.trim()) {
      toast.error('الرجاء وصف الموقف المتكرر');
      return;
    }
    if (situation.trim().length < 30) {
      toast.error('الرجاء وصف الموقف بتفصيل أكبر');
      return;
    }
    setLoading(true);
    setAnalysis('');
    try {
      toast.error('هذه الميزة غير متاحة حالياً');
    } catch {
      toast.error('تعذر التحليل، حاول مرة أخرى');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="glass-card p-4 text-sm text-gray-300 flex items-center gap-2" >
        <Sun className="w-5 h-5 text-purple-300 flex-shrink-0" />
        <p>صف موقفا يتكرر في حياتك. سيحلله المرشد الروحي ويكشف ما يعكسه من حالتك الداخلية ويقترح طرق التحويل.</p>
      </div>

      <div className="glass-card p-6" >
        <label className="block text-sm text-gold font-bold mb-2">صف الموقف المتكرر</label>
        <textarea
          value={situation}
          onChange={(e) => setSituation(e.target.value)}
          placeholder="مثال: دائما أجد نفسي في علاقات مع أشخاص لا يقدرونني. في العمل، في الصداقة، حتى في العائلة. أشعر أن لا أحد يسمعني ولا يرى قيمتي..."
          className="glass-input w-full px-4 py-3 text-white min-h-[120px] resize-none"
          
        />
        <button
          onClick={handleAnalyze}
          disabled={loading}
          className="btn-gradient-purple px-6 py-3 rounded-lg text-white font-bold flex items-center gap-2 mx-auto mt-3 disabled:opacity-50"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4 rtl:-scale-x-100" />}
          {loading ? 'جاري التحليل...' : 'حلل الانعكاس'}
        </button>
      </div>

      {analysis && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-6 relative overflow-hidden"
          
        >
          <div className="absolute -inset-1 -z-10 opacity-20 blur-3xl" style={{ background: 'radial-gradient(circle at center, #a855f7, transparent 70%)' }} />
          <h3 className="text-lg font-bold text-gold mb-4 flex items-center gap-2">
            <BookOpen className="w-5 h-5" /> تحليل المرشد الروحي
          </h3>
          <div className="prose prose-invert max-w-none">
            {analysis.split('\n').map((line, i) => (
              <p key={i} className="text-sm text-gray-200 leading-relaxed mb-3">{line}</p>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}

/* ============================================================
   Tab 4: Reflection Transformation
   ============================================================ */
function TransformationCard({ data, index, onClick }: { data: ReflectionTransformation; index: number; onClick: () => void }) {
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
      <div className="absolute -inset-1 -z-10 opacity-0 group-hover:opacity-30 blur-2xl transition-opacity duration-500" style={{ background: `radial-gradient(circle at center, ${data.color}, transparent 70%)` }} />
      <div
        className="w-14 h-14 rounded-2xl flex items-center justify-center mb-3 text-white"
        style={{ background: `linear-gradient(135deg, ${data.color}40, ${data.color}20)`, boxShadow: `0 0 20px ${data.color}40`, border: `1px solid ${data.color}50` }}
      >
        {TRANSFORMATION_ICONS[data.icon] ?? <Circle className="w-5 h-5" />}
      </div>
      <h3 className="text-lg font-bold text-gold mb-1">{data.arabicName}</h3>
      <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed">{data.description}</p>
      <Badge className="mt-3 text-[10px]" style={{ background: `${data.color}20`, color: data.color, border: `1px solid ${data.color}40` }}>
        {data.duration}
      </Badge>
    </motion.button>
  );
}

function TransformationDialog({ data, open, onOpenChange }: { data: ReflectionTransformation | null; open: boolean; onOpenChange: (v: boolean) => void }) {
  if (!data) return null;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl bg-[#0f0f1a] border-purple-500/30 text-white modal-scroll max-h-[90vh] overflow-x-hidden overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl text-gold flex items-center gap-2">
            <span style={{ color: data.color }}>{TRANSFORMATION_ICONS[data.icon]}</span>
            {data.arabicName}
          </DialogTitle>
          <DialogDescription className="text-gray-400">{data.duration}</DialogDescription>
        </DialogHeader>
        <div className="space-y-4" >
          <div className="glass-card p-4">
            <p className="text-gray-300 leading-relaxed text-sm">{data.description}</p>
          </div>
          <div className="glass-card p-4">
            <h4 className="text-gold mb-3 text-sm font-bold">الخطوات</h4>
            <ol className="space-y-2">
              {data.steps.map((s, i) => (
                <li key={i} className="text-sm text-gray-300 flex items-start gap-2">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold" style={{ background: `${data.color}30`, color: data.color }}>
                    {['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'][i]}
                  </span>
                  <span>{s}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="glass-card p-4">
              <h4 className="text-gold mb-3 text-sm font-bold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" /> علامات التحول
              </h4>
              <ul className="space-y-2">
                {data.signs.map((s, i) => (
                  <li key={i} className="text-xs text-gray-300 flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" style={{ color: data.color }} />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="glass-card p-4">
              <h4 className="text-gold mb-3 text-sm font-bold flex items-center gap-2">
                <Sun className="w-4 h-4" /> الممارسات
              </h4>
              <ul className="space-y-2">
                {data.practices.map((p, i) => (
                  <li key={i} className="text-xs text-gray-300 flex items-start gap-2">
                    <Circle className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" style={{ color: data.color }} />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function TransformationsTab() {
  const [selected, setSelected] = React.useState<ReflectionTransformation | null>(null);
  return (
    <div className="space-y-6">
      <div className="glass-card p-4 text-sm text-gray-300 flex items-center gap-2" >
        <Sun className="w-5 h-5 text-purple-300 flex-shrink-0" />
        <p>خمس تقنيات لتحويل الانعكاس. تغيير الخارج يبدأ بتغيير الداخل. اضغط على أي تقنية لرؤية خطواتها وعلامات نجاحها.</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {REFLECTION_TRANSFORMATIONS.map((t, i) => (
          <TransformationCard key={t.id} data={t} index={i} onClick={() => setSelected(t)} />
        ))}
      </div>

      <TransformationDialog data={selected} open={!!selected} onOpenChange={(v) => !v && setSelected(null)} />
    </div>
  );
}

/* ============================================================
   MAIN: CosmicReflectionsSection
   ============================================================ */
export function CosmicReflectionsSection() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8" >
      <SectionHeader section={sectionMeta}>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs">
          <span className="tag-chip flex items-center gap-1">
            <Eye className="w-3 h-3 text-purple-300" /> قانون المرآة
          </span>
          <span className="tag-chip flex items-center gap-1">
            <RefreshCw className="w-3 h-3 text-yellow-300" /> أنماط التكرار
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Circle className="w-3 h-3 text-emerald-300" /> تحليل الانعكاس
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Heart className="w-3 h-3 text-pink-300" /> تحويل الانعكاس
          </span>
        </div>
      </SectionHeader>

      <Tabs dir="rtl" defaultValue="mirror" className="w-full">
        <TabsList className="glass-card p-1.5 h-auto flex flex-wrap gap-1 w-full justify-center">
          <TabsTrigger value="mirror" className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple">
            <Eye className="w-4 h-4" />
            <span className="hidden sm:inline">قانون المرآة</span>
            <span className="sm:hidden">المرآة</span>
          </TabsTrigger>
          <TabsTrigger value="patterns" className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple">
            <RefreshCw className="w-4 h-4" />
            <span className="hidden sm:inline">أنماط التكرار</span>
            <span className="sm:hidden">الأنماط</span>
          </TabsTrigger>
          <TabsTrigger value="analysis" className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple">
            <Sun className="w-4 h-4" />
            <span className="hidden sm:inline">تحليل الانعكاس</span>
            <span className="sm:hidden">التحليل</span>
          </TabsTrigger>
          <TabsTrigger value="transform" className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple">
            <Heart className="w-4 h-4" />
            <span className="hidden sm:inline">تحويل الانعكاس</span>
            <span className="sm:hidden">التحويل</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="mirror" className="mt-6"><MirrorTab /></TabsContent>
        <TabsContent value="patterns" className="mt-6"><PatternsTab /></TabsContent>
        <TabsContent value="analysis" className="mt-6"><AnalysisTab /></TabsContent>
        <TabsContent value="transform" className="mt-6"><TransformationsTab /></TabsContent>
      </Tabs>
    </div>
  );
}
