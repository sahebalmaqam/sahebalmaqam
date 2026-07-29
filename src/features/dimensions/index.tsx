'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import {
  Layers,
  Moon,
  Sunrise,
  Target,
  Eye,
  Cable,
  ArrowLeftRight,
  Rocket,
  Coffee,
  Circle,
  AlertTriangle,
  CheckCircle2,
  Lightbulb,
  ShieldCheck,
  Users,
  Compass,
} from 'lucide-react';
import { SectionHeader } from '@/shared/ui/section-header';
import { getSection } from '@/shared/lib/sections-data';
import {
  DIMENSION_LEVELS,
  STRING_THEORY_DIMENSIONS,
  OBE_TECHNIQUES,
  PARALLEL_INCARNATIONS,
  DIMENSION_TECHNIQUES,
  type DimensionLevel,
  type OBETechnique,
  type ParallelIncarnation,
  type DimensionTechnique,
} from '@/shared/lib/data/dimensions-data';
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

import { cn } from '@/shared/lib/utils';

const sectionMeta = getSection('dimensions')!;

const ICONS: Record<string, React.ReactNode> = {
  Moon: <Moon className="w-5 h-5" />,
  Target: <Target className="w-5 h-5" />,
  Sunrise: <Sunrise className="w-5 h-5" />,
  Eye: <Eye className="w-5 h-5" />,
  Rope: <Cable className="w-5 h-5" />,
  ArrowLeftRight: <ArrowLeftRight className="w-5 h-5" />,
  Rocket: <Rocket className="w-5 h-5" />,
  Cup: <Coffee className="w-5 h-5" />,
};

const DIFFICULTY_COLORS: Record<string, string> = {
  'مبتدئ': 'text-emerald-300 border-emerald-500/30 bg-emerald-500/10',
  'متوسط': 'text-yellow-300 border-yellow-500/30 bg-yellow-500/10',
  'متقدم': 'text-rose-300 border-rose-500/30 bg-rose-500/10',
};

/* ============================================================
   Dimension Level Card (Tab 1)
   ============================================================ */
function DimensionLevelCard({ data, index }: { data: DimensionLevel; index: number }) {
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
        <div className="flex items-center gap-4 mb-3">
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center font-bold text-xl"
            style={{
              background: `linear-gradient(135deg, ${data.color}40, ${data.color}20)`,
              color: data.color,
              border: `1px solid ${data.color}50`,
              boxShadow: `0 0 20px ${data.color}40`,
            }}
          >
            {data.arabicNumber}
          </div>
          <div>
            <h3 className="text-lg font-bold text-gold">{data.arabicName}</h3>
            <p className="text-xs text-gray-400">{data.name}</p>
          </div>
        </div>
        <p className="text-xs text-gray-400 line-clamp-3 leading-relaxed">{data.description}</p>
      </motion.button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-2xl bg-[#0f0f1a] border-purple-500/30 text-white modal-scroll max-h-[90vh] overflow-x-hidden overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl text-gold flex items-center gap-2">
              <Layers className="w-6 h-6" style={{ color: data.color }} />
              {data.arabicName}
            </DialogTitle>
            <DialogDescription className="text-gray-400">{data.name}</DialogDescription>
          </DialogHeader>
          <div className="space-y-4" >
            <div className="glass-card p-4">
              <p className="text-gray-300 leading-relaxed text-sm">{data.description}</p>
            </div>
            <div className="glass-card p-4">
              <h4 className="text-gold mb-3 text-sm font-bold">الخصائص</h4>
              <ul className="grid grid-cols-2 gap-2">
                {data.characteristics.map((c, i) => (
                  <li key={i} className="text-sm text-gray-300 flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: data.color }} />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="glass-card p-4 border-e-2" style={{ borderColor: data.color }}>
              <h4 className="text-gold mb-2 text-sm font-bold">الوعي</h4>
              <p className="text-gray-200 text-sm leading-relaxed">{data.consciousness}</p>
            </div>
            <div className="glass-card p-4">
              <h4 className="text-gold mb-2 text-sm font-bold flex items-center gap-2">
                <Compass className="w-4 h-4" /> كيف تصل إليه
              </h4>
              <p className="text-gray-300 text-sm leading-relaxed">{data.howToAccess}</p>
            </div>
            <div className="glass-card p-4">
              <h4 className="text-gold mb-3 text-sm font-bold">علامات الانتقال</h4>
              <ul className="space-y-2">
                {data.signsYouAreShifting.map((s, i) => (
                  <li key={i} className="text-sm text-gray-300 flex items-start gap-2">
                    <Circle className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: data.color }} />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

/* ============================================================
   OBE Technique Card (Tab 2)
   ============================================================ */
function OBETechniqueCard({
  data,
  index,
  onClick,
}: {
  data: OBETechnique;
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
      <div className="flex items-start justify-between mb-3">
        <div
          className="w-14 h-14 rounded-2xl flex items-center justify-center text-white"
          style={{
            background: `linear-gradient(135deg, ${data.color}40, ${data.color}20)`,
            boxShadow: `0 0 20px ${data.color}40`,
            border: `1px solid ${data.color}50`,
          }}
        >
          {ICONS[data.icon] ?? <Moon className="w-5 h-5" />}
        </div>
        <Badge className={cn('text-[10px]', DIFFICULTY_COLORS[data.difficulty])}>
          {data.difficulty}
        </Badge>
      </div>
      <h3 className="text-lg font-bold text-gold mb-2">{data.arabicName}</h3>
      <p className="text-xs text-gray-400 line-clamp-3 leading-relaxed">{data.description}</p>
    </motion.button>
  );
}

function OBETechniqueDialog({
  data,
  open,
  onOpenChange,
}: {
  data: OBETechnique | null;
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  if (!data) return null;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl bg-[#0f0f1a] border-purple-500/30 text-white modal-scroll max-h-[90vh] overflow-x-hidden overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl text-gold flex items-center gap-2">
            <span style={{ color: data.color }}>{ICONS[data.icon]}</span>
            {data.arabicName}
          </DialogTitle>
          <DialogDescription className="text-gray-400">
            <Badge className={cn('text-[10px] me-2', DIFFICULTY_COLORS[data.difficulty])}>
              {data.difficulty}
            </Badge>
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4" >
          <div className="glass-card p-4">
            <p className="text-gray-300 leading-relaxed text-sm">{data.description}</p>
          </div>
          <div className="glass-card p-4">
            <h4 className="text-gold mb-3 text-sm font-bold">التحضير</h4>
            <ul className="space-y-2">
              {data.preparation.map((p, i) => (
                <li key={i} className="text-sm text-gray-300 flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: data.color }} />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="glass-card p-4">
            <h4 className="text-gold mb-3 text-sm font-bold">الخطوات</h4>
            <ol className="space-y-2">
              {data.steps.map((s, i) => (
                <li key={i} className="text-sm text-gray-300 flex items-start gap-2">
                  <span
                    className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold"
                    style={{ background: `${data.color}30`, color: data.color }}
                  >
                    {['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'][i]}
                  </span>
                  <span>{s}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="glass-card p-4 border-e-2" style={{ borderColor: data.color }}>
            <h4 className="text-gold mb-2 text-sm font-bold flex items-center gap-2">
              <Lightbulb className="w-4 h-4" /> ماذا تتوقع
            </h4>
            <p className="text-gray-200 text-sm leading-relaxed">{data.whatToExpect}</p>
          </div>
          <div className="glass-card p-4 border-e-2 border-rose-500">
            <h4 className="text-rose-300 mb-3 text-sm font-bold flex items-center gap-2">
              <ShieldCheck className="w-4 h-4" /> ملاحظات السلامة
            </h4>
            <ul className="space-y-2">
              {data.safetyNotes.map((n, i) => (
                <li key={i} className="text-sm text-gray-300 flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 mt-0.5 flex-shrink-0 text-rose-400" />
                  <span>{n}</span>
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
   Parallel Incarnation Card (Tab 3)
   ============================================================ */
function IncarnationCard({ data, index }: { data: ParallelIncarnation; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="glass-card p-6 text-start relative overflow-hidden"
      
    >
      <div
        className="absolute -inset-1 -z-10 opacity-15 blur-3xl"
        style={{ background: `radial-gradient(circle at center, ${data.color}, transparent 70%)` }}
      />
      <div className="flex items-center gap-3 mb-4">
        <div
          className="w-14 h-14 rounded-2xl flex items-center justify-center"
          style={{
            background: `linear-gradient(135deg, ${data.color}40, ${data.color}20)`,
            border: `1px solid ${data.color}50`,
            boxShadow: `0 0 20px ${data.color}40`,
          }}
        >
          <Users className="w-6 h-6" style={{ color: data.color }} />
        </div>
        <div>
          <h3 className="text-xl font-bold text-gold">{data.arabicName}</h3>
          <p className="text-xs text-gray-400">{data.concept}</p>
        </div>
      </div>
      <p className="text-sm text-gray-300 leading-relaxed mb-4">{data.description}</p>
      <div className="glass-card p-3 bg-white/5 mb-4">
        <h4 className="text-xs text-gold mb-1 font-bold">كيف يعمل</h4>
        <p className="text-xs text-gray-400 leading-relaxed">{data.howItWorks}</p>
      </div>
      <div className="grid md:grid-cols-2 gap-3">
        <div>
          <h4 className="text-xs text-gold mb-2 font-bold">العلامات</h4>
          <ul className="space-y-1">
            {data.signs.slice(0, 4).map((s, i) => (
              <li key={i} className="text-xs text-gray-300 flex items-start gap-1">
                <span style={{ color: data.color }}>◆</span>
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-xs text-gold mb-2 font-bold">التمارين</h4>
          <ul className="space-y-1">
            {data.practices.map((p, i) => (
              <li key={i} className="text-xs text-gray-300 flex items-start gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" style={{ color: data.color }} />
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
}

/* ============================================================
   Dimension Technique Card (Tab 4)
   ============================================================ */
function DimensionTechniqueCard({
  data,
  index,
  onClick,
}: {
  data: DimensionTechnique;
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
        className="w-14 h-14 rounded-2xl flex items-center justify-center mb-3 text-white"
        style={{
          background: `linear-gradient(135deg, ${data.color}40, ${data.color}20)`,
          boxShadow: `0 0 20px ${data.color}40`,
          border: `1px solid ${data.color}50`,
        }}
      >
        {ICONS[data.icon] ?? <ArrowLeftRight className="w-5 h-5" />}
      </div>
      <h3 className="text-lg font-bold text-gold mb-1">{data.arabicName}</h3>
      <p className="text-xs text-purple-300 mb-2">{data.purpose}</p>
      <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed">{data.description}</p>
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
  );
}

function DimensionTechniqueDialog({
  data,
  open,
  onOpenChange,
}: {
  data: DimensionTechnique | null;
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  if (!data) return null;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl bg-[#0f0f1a] border-purple-500/30 text-white modal-scroll max-h-[90vh] overflow-x-hidden overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl text-gold flex items-center gap-2">
            <span style={{ color: data.color }}>{ICONS[data.icon]}</span>
            {data.arabicName}
          </DialogTitle>
          <DialogDescription className="text-gray-400">
            {data.purpose} - {data.duration}
          </DialogDescription>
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
                  <span
                    className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold"
                    style={{ background: `${data.color}30`, color: data.color }}
                  >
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
                <Lightbulb className="w-4 h-4" /> نصائح
              </h4>
              <ul className="space-y-2">
                {data.tips.map((t, i) => (
                  <li key={i} className="text-xs text-gray-300 flex items-start gap-2">
                    <Circle className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" style={{ color: data.color }} />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="glass-card p-4 border-e-2 border-rose-500">
              <h4 className="text-rose-300 mb-3 text-sm font-bold flex items-center gap-2">
                <AlertTriangle className="w-4 h-4" /> تحذيرات
              </h4>
              <ul className="space-y-2">
                {data.warnings.map((w, i) => (
                  <li key={i} className="text-xs text-gray-300 flex items-start gap-2">
                    <AlertTriangle className="w-3.5 h-3.5 mt-0.5 flex-shrink-0 text-rose-400" />
                    <span>{w}</span>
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

/* ============================================================
   Tab 1: Dimension Theory
   ============================================================ */
function TheoryTab() {
  return (
    <div className="space-y-6">
      <div className="glass-card p-4 text-sm text-gray-300 flex items-center gap-2">
        <Layers className="w-5 h-5 text-purple-300 flex-shrink-0" />
        <p>
          خمسة أبعاد للوعي من 3 دي إلى 7 دي. كل بعد يمثل مستوى من الوعي. تعرف على الخصائص وكيفية الوصول لكل بعد.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {DIMENSION_LEVELS.map((d, i) => (
          <DimensionLevelCard key={d.id} data={d} index={i} />
        ))}
      </div>

      <div>
        <h2 className="text-2xl font-bold text-gold mb-4 flex items-center gap-2">
          <Compass className="w-6 h-6" /> أبعاد نظرية الأوتار
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {STRING_THEORY_DIMENSIONS.map((d, i) => (
            <motion.div
              key={d.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.03 }}
              className="glass-card p-4"
              
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold bg-purple-500/20 text-purple-300">
                  {d.arabicNumber}
                </span>
                <h4 className="text-gold font-bold text-sm">{d.arabicName}</h4>
              </div>
              <p className="text-xs text-gray-400 leading-relaxed">{d.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   Tab 2: OBE
   ============================================================ */
function OBETab() {
  const [selected, setSelected] = React.useState<OBETechnique | null>(null);
  return (
    <div className="space-y-6">
      <div className="glass-card p-4 text-sm text-gray-300 flex items-center gap-2">
        <Moon className="w-5 h-5 text-purple-300 flex-shrink-0" />
        <p>
          خمس تقنيات للوعي خارج الجسد. من المبتدئ إلى المتقدم. تعلم كيف تغادر جسدك بوعي واستكشف العوالم الأخرى بأمان.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {OBE_TECHNIQUES.map((t, i) => (
          <OBETechniqueCard
            key={t.id}
            data={t}
            index={i}
            onClick={() => setSelected(t)}
          />
        ))}
      </div>

      <OBETechniqueDialog
        data={selected}
        open={!!selected}
        onOpenChange={(v) => !v && setSelected(null)}
      />
    </div>
  );
}

/* ============================================================
   Tab 3: Parallel Incarnation
   ============================================================ */
function IncarnationTab() {
  return (
    <div className="space-y-6">
      <div className="glass-card p-4 text-sm text-gray-300 flex items-center gap-2">
        <Users className="w-5 h-5 text-purple-300 flex-shrink-0" />
        <p>
          أربعة مفاهيم للتجسد المتعدد. روحك ليست محدودة بزمن أو مكان. تعرف على ذواتك الأخرى وتواصل معها.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {PARALLEL_INCARNATIONS.map((p, i) => (
          <IncarnationCard key={p.id} data={p} index={i} />
        ))}
      </div>
    </div>
  );
}

/* ============================================================
   Tab 4: Techniques
   ============================================================ */
function TechniquesTab() {
  const [selected, setSelected] = React.useState<DimensionTechnique | null>(null);
  return (
    <div className="space-y-6">
      <div className="glass-card p-4 text-sm text-gray-300 flex items-center gap-2">
        <ArrowLeftRight className="w-5 h-5 text-purple-300 flex-shrink-0" />
        <p>
          خمس تقنيات للانتقال بين الأبعاد ونقل واقعك لنسخة أعلى. تذكر أن التقنيات مسؤلة فاستخدمها بحكمة.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {DIMENSION_TECHNIQUES.map((t, i) => (
          <DimensionTechniqueCard
            key={t.id}
            data={t}
            index={i}
            onClick={() => setSelected(t)}
          />
        ))}
      </div>

      <DimensionTechniqueDialog
        data={selected}
        open={!!selected}
        onOpenChange={(v) => !v && setSelected(null)}
      />
    </div>
  );
}

/* ============================================================
   MAIN: DimensionsSection
   ============================================================ */
export function DimensionsSection() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8" >
      <SectionHeader section={sectionMeta}>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs">
          <span className="tag-chip flex items-center gap-1">
            <Layers className="w-3 h-3 text-purple-300" /> نظرية الأبعاد
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Moon className="w-3 h-3 text-yellow-300" /> الوعي خارج الجسد
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Users className="w-3 h-3 text-pink-300" /> التجسد المتعدد
          </span>
          <span className="tag-chip flex items-center gap-1">
            <ArrowLeftRight className="w-3 h-3 text-cyan-300" /> التقنيات
          </span>
        </div>
      </SectionHeader>

      <Tabs dir="rtl" defaultValue="theory" className="w-full">
        <TabsList className="glass-card p-1.5 h-auto flex flex-wrap gap-1 w-full justify-center">
          <TabsTrigger
            value="theory"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Layers className="w-4 h-4" />
            <span className="hidden sm:inline">نظرية الأبعاد</span>
            <span className="sm:hidden">النظرية</span>
          </TabsTrigger>
          <TabsTrigger
            value="obe"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Moon className="w-4 h-4" />
            <span className="hidden sm:inline">الوعي خارج الجسد</span>
            <span className="sm:hidden">خارج الجسد</span>
          </TabsTrigger>
          <TabsTrigger
            value="incarnation"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Users className="w-4 h-4" />
            <span className="hidden sm:inline">التجسد المتعدد</span>
            <span className="sm:hidden">التجسد</span>
          </TabsTrigger>
          <TabsTrigger
            value="techniques"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <ArrowLeftRight className="w-4 h-4" />
            <span className="hidden sm:inline">التقنيات</span>
            <span className="sm:hidden">التقنيات</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="theory" className="mt-6">
          <TheoryTab />
        </TabsContent>
        <TabsContent value="obe" className="mt-6">
          <OBETab />
        </TabsContent>
        <TabsContent value="incarnation" className="mt-6">
          <IncarnationTab />
        </TabsContent>
        <TabsContent value="techniques" className="mt-6">
          <TechniquesTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}
