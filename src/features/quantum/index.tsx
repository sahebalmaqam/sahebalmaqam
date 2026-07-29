'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import { toArabicNumeral } from '@/shared/lib/utils';
import {
  Atom,
  Waves,
  Eye,
  Link,
  Layers,
  ArrowLeft,
  HelpCircle,
  Sun, Circle,
  Target,
  ArrowLeftRight,
  Rocket,
  Brain,
  Infinity as InfinityIcon,
  Lightbulb,
  CheckCircle2,
} from 'lucide-react';
import { SectionHeader } from '@/shared/ui/section-header';
import { getSection } from '@/shared/lib/sections-data';
import { useIsRtl } from '@/shared/hooks/use-rtl';
import {
  QUANTUM_CONCEPTS,
  CONSCIOUSNESS_REALITY,
  QUANTUM_EXERCISES,
  QUANTUM_DIMENSIONS,
  QUANTUM_FACTS,
  type QuantumConcept,
  type ConsciousnessReality,
  type QuantumExercise,
  type QuantumDimension,
} from '@/shared/lib/data/quantum-data';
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


const sectionMeta = getSection('quantum')!;

const ICONS: Record<string, React.ReactNode> = {
  Waves: <Waves className="w-5 h-5" />,
  Eye: <Eye className="w-5 h-5" />,
  Link: <Link className="w-5 h-5" />,
  Layers: <Layers className="w-5 h-5" />,
  ArrowLeft: <ArrowLeft className="w-5 h-5 rtl:rotate-180" />,
  HelpCircle: <HelpCircle className="w-5 h-5" />,
  Target: <Target className="w-5 h-5" />,
  ArrowLeftRight: <ArrowLeftRight className="w-5 h-5" />,
  Rocket: <Rocket className="w-5 h-5" />,
};

/* ============================================================
   Quantum Concept Card (Tab 1)
   ============================================================ */
function QuantumConceptCard({
  data,
  index,
  onClick,
}: {
  data: QuantumConcept;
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
        {ICONS[data.icon] ?? <Atom className="w-5 h-5" />}
      </div>
      <h3 className="text-lg font-bold text-gold mb-2">{data.arabicName}</h3>
      <p className="text-xs text-gray-400 line-clamp-3 leading-relaxed">{data.shortDef}</p>
    </motion.button>
  );
}

function QuantumConceptDialog({
  data,
  open,
  onOpenChange,
}: {
  data: QuantumConcept | null;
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
          <DialogDescription className="text-gray-400">{data.name}</DialogDescription>
        </DialogHeader>
        <div className="space-y-4" >
          <div className="glass-card p-4">
            <p className="text-gray-300 leading-relaxed text-sm">{data.fullExplanation}</p>
          </div>
          <div className="glass-card p-4">
            <h4 className="text-gold mb-2 text-sm font-bold flex items-center gap-2">
              <Lightbulb className="w-4 h-4" /> مثال من الواقع
            </h4>
            <p className="text-gray-300 text-sm leading-relaxed">{data.realWorldExample}</p>
          </div>
          <div className="glass-card p-4 border-e-2" style={{ borderColor: data.color }}>
            <h4 className="text-gold mb-2 text-sm font-bold flex items-center gap-2">
              <Sun className="w-4 h-4" /> المعنى الروحي
            </h4>
            <p className="text-gray-200 text-sm leading-relaxed">{data.spiritualMeaning}</p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

/* ============================================================
   Consciousness Reality Card (Tab 2)
   ============================================================ */
function RealityCard({ data, index }: { data: ConsciousnessReality; index: number }) {
  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: '-30px' }}
        transition={{ duration: 0.4, delay: index * 0.05 }}
        className="glass-card p-6 text-start relative overflow-hidden w-full"
        
      >
        <div
          className="absolute -inset-1 -z-10 opacity-20 blur-3xl"
          style={{ background: `radial-gradient(circle at center, ${data.color}, transparent 70%)` }}
        />
        <div
          className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4 text-white"
          style={{
            background: `linear-gradient(135deg, ${data.color}40, ${data.color}20)`,
            boxShadow: `0 0 25px ${data.color}40`,
            border: `1px solid ${data.color}50`,
          }}
        >
          <Brain className="w-6 h-6" />
        </div>
        <h3 className="text-xl font-bold text-gold mb-3">{data.arabicName}</h3>
        <p className="text-sm text-gray-300 leading-relaxed mb-4">{data.description}</p>
        <div className="space-y-2 mb-4">
          {data.keyPoints.map((p, i) => (
            <div key={i} className="text-xs text-gray-300 flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: data.color }} />
              <span>{p}</span>
            </div>
          ))}
        </div>
        <div className="glass-card p-3 bg-white/5">
          <h4 className="text-xs text-gold mb-2 font-bold">التمرين العملي</h4>
          <p className="text-xs text-gray-400 leading-relaxed">{data.practice}</p>
        </div>
      </motion.div>
    </>
  );
}

/* ============================================================
   Quantum Exercise Card (Tab 3)
   ============================================================ */
function QuantumExerciseCard({
  data,
  index,
  onClick,
}: {
  data: QuantumExercise;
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
          {ICONS[data.icon] ?? <Circle className="w-5 h-5" />}
        </div>
        <Badge
          className="text-[10px]"
          style={{
            background: `${data.color}20`,
            color: data.color,
            border: `1px solid ${data.color}40`,
          }}
        >
          {data.duration}
        </Badge>
      </div>
      <h3 className="text-lg font-bold text-gold mb-1">{data.arabicName}</h3>
      <p className="text-xs text-purple-300 mb-2">{data.purpose}</p>
      <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed">{data.description}</p>
    </motion.button>
  );
}

function QuantumExerciseDialog({
  data,
  open,
  onOpenChange,
}: {
  data: QuantumExercise | null;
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
                    style={{
                      background: `${data.color}30`,
                      color: data.color,
                    }}
                  >
                    {toArabicNumeral(i + 1)}
                  </span>
                  <span>{s}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="glass-card p-4">
            <h4 className="text-gold mb-3 text-sm font-bold flex items-center gap-2">
              <Lightbulb className="w-4 h-4" /> نصائح ذهبية
            </h4>
            <ul className="grid grid-cols-2 gap-2">
              {data.tips.map((t, i) => (
                <li key={i} className="text-sm text-gray-300 flex items-start gap-2">
                  <Sun className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: data.color }} />
                  <span>{t}</span>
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
   Dimension Card (Tab 4)
   ============================================================ */
function DimensionCard({ data, index }: { data: QuantumDimension; index: number }) {
  const isRtl = useIsRtl();
  return (
    <motion.div
      initial={{ opacity: 0, x: isRtl ? -30 : 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="glass-card p-5 text-start relative overflow-hidden"
      style={{ borderInlineEnd: `4px solid ${data.color}` }}
    >
      <div
        className="absolute -inset-1 -z-10 opacity-10 blur-3xl"
        style={{ background: `radial-gradient(circle at center, ${data.color}, transparent)` }}
      />
      <div className="flex items-center gap-4 mb-3">
        <div
          className="w-14 h-14 rounded-2xl flex items-center justify-center font-bold text-2xl"
          style={{
            background: `linear-gradient(135deg, ${data.color}40, ${data.color}20)`,
            color: data.color,
            border: `1px solid ${data.color}50`,
            boxShadow: `0 0 20px ${data.color}40`,
          }}
        >
          {data.arabicId}
        </div>
        <div>
          <h3 className="text-lg font-bold text-gold">{data.arabicName}</h3>
          <p className="text-xs text-gray-400">{data.name}</p>
        </div>
      </div>
      <p className="text-sm text-gray-300 leading-relaxed mb-3">{data.description}</p>
      <div className="space-y-2">
        <div>
          <span className="text-xs text-gold font-bold">ما يوجد فيه: </span>
          <span className="text-xs text-gray-400">{data.whatExists}</span>
        </div>
        <div>
          <span className="text-xs text-gold font-bold">الوعي: </span>
          <span className="text-xs text-gray-400">{data.consciousness}</span>
        </div>
      </div>
    </motion.div>
  );
}

/* ============================================================
   Tab 1: Quantum Physics Basics
   ============================================================ */
function BasicsTab() {
  const [selected, setSelected] = React.useState<QuantumConcept | null>(null);
  return (
    <div className="space-y-8">
      <div className="glass-card p-4 text-sm text-gray-300 flex items-center gap-2">
        <Atom className="w-5 h-5 text-purple-300 flex-shrink-0" />
        <p>
          ست مفاهيم أساسية في الفيزياء الكمية ستغير نظرتك للواقع. كل مفهوم يكشف سرا كونيا عميقا ويربطه بمعناه الروحي.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {QUANTUM_CONCEPTS.map((c, i) => (
          <QuantumConceptCard
            key={c.id}
            data={c}
            index={i}
            onClick={() => setSelected(c)}
          />
        ))}
      </div>

      <div>
        <h2 className="text-2xl font-bold text-gold mb-4 flex items-center gap-2">
          <Sun className="w-6 h-6" /> حقائق كمية مذهلة
        </h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {QUANTUM_FACTS.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="glass-card p-4"
              
            >
              <h4 className="text-gold font-bold text-sm mb-2 flex items-center gap-2">
                <InfinityIcon className="w-4 h-4 text-yellow-400" />
                {f.fact}
              </h4>
              <p className="text-xs text-gray-400 leading-relaxed">{f.explanation}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <QuantumConceptDialog
        data={selected}
        open={!!selected}
        onOpenChange={(v) => !v && setSelected(null)}
      />
    </div>
  );
}

/* ============================================================
   Tab 2: Consciousness and Reality
   ============================================================ */
function RealityTab() {
  return (
    <div className="space-y-6">
      <div className="glass-card p-4 text-sm text-gray-300 flex items-center gap-2">
        <Brain className="w-5 h-5 text-purple-300 flex-shrink-0" />
        <p>
          أربع نظريات علمية وروحية تكشف كيف يشكل الوعي الواقع. اقرأها بتمعن وطبق ما يناسبك منها.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {CONSCIOUSNESS_REALITY.map((r, i) => (
          <RealityCard key={r.id} data={r} index={i} />
        ))}
      </div>
    </div>
  );
}

/* ============================================================
   Tab 3: Quantum Exercises
   ============================================================ */
function ExercisesTab() {
  const [selected, setSelected] = React.useState<QuantumExercise | null>(null);
  return (
    <div className="space-y-6">
      <div className="glass-card p-4 text-sm text-gray-300 flex items-center gap-2">
        <Sun className="w-5 h-5 text-purple-300 flex-shrink-0" />
        <p>
          خمس تمارين كمية عملية لتجلي رغباتك ونقل واقعك لنسخة أعلى. مارسها بانتظام وثق بالعملية.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {QUANTUM_EXERCISES.map((e, i) => (
          <QuantumExerciseCard
            key={e.id}
            data={e}
            index={i}
            onClick={() => setSelected(e)}
          />
        ))}
      </div>

      <QuantumExerciseDialog
        data={selected}
        open={!!selected}
        onOpenChange={(v) => !v && setSelected(null)}
      />
    </div>
  );
}

/* ============================================================
   Tab 4: Ten Dimensions
   ============================================================ */
function DimensionsTab() {
  return (
    <div className="space-y-6">
      <div className="glass-card p-4 text-sm text-gray-300 flex items-center gap-2">
        <Layers className="w-5 h-5 text-purple-300 flex-shrink-0" />
        <p>
          الأبعاد العشرة لنظرية الأوتار مبسطة. كل بعد يضيف بُعدا جديدا للوجود والوعي. من النقطة إلى الوحدة المطلقة.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        {QUANTUM_DIMENSIONS.map((d, i) => (
          <DimensionCard key={d.id} data={d} index={i} />
        ))}
      </div>
    </div>
  );
}

/* ============================================================
   MAIN: QuantumSection
   ============================================================ */
export function QuantumSection() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8" >
      <SectionHeader section={sectionMeta}>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs">
          <span className="tag-chip flex items-center gap-1">
            <Atom className="w-3 h-3 text-purple-300" /> الفيزياء الكمية
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Brain className="w-3 h-3 text-yellow-300" /> الوعي والواقع
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Sun className="w-3 h-3 text-pink-300" /> التمارين الكمية
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Layers className="w-3 h-3 text-cyan-300" /> الأبعاد العشرة
          </span>
        </div>
      </SectionHeader>

      <Tabs dir="rtl" defaultValue="basics" className="w-full">
        <TabsList className="glass-card p-1.5 h-auto flex flex-wrap gap-1 w-full justify-center">
          <TabsTrigger
            value="basics"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Atom className="w-4 h-4" />
            <span className="hidden sm:inline">أساسيات الفيزياء الكمية</span>
            <span className="sm:hidden">الأساسيات</span>
          </TabsTrigger>
          <TabsTrigger
            value="reality"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Brain className="w-4 h-4" />
            <span className="hidden sm:inline">الوعي والواقع</span>
            <span className="sm:hidden">الوعي</span>
          </TabsTrigger>
          <TabsTrigger
            value="exercises"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Sun className="w-4 h-4" />
            <span className="hidden sm:inline">تمارين كمية</span>
            <span className="sm:hidden">التمارين</span>
          </TabsTrigger>
          <TabsTrigger
            value="dimensions"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Layers className="w-4 h-4" />
            <span className="hidden sm:inline">الأبعاد العشرة</span>
            <span className="sm:hidden">الأبعاد</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="basics" className="mt-6">
          <BasicsTab />
        </TabsContent>
        <TabsContent value="reality" className="mt-6">
          <RealityTab />
        </TabsContent>
        <TabsContent value="exercises" className="mt-6">
          <ExercisesTab />
        </TabsContent>
        <TabsContent value="dimensions" className="mt-6">
          <DimensionsTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}
