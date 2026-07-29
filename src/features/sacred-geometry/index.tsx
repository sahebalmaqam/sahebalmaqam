'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import { toArabicNumeral } from '@/shared/lib/utils';
import {
  Hexagon,
  Flower2,
  Box,
  Triangle,
  Octagon,
  Pentagon,
  Sun,
  Compass,
  CheckCircle2,
  Lightbulb,
  Ratio,
  Layers,
} from 'lucide-react';
import { SectionHeader } from '@/shared/ui/section-header';
import { getSection } from '@/shared/lib/sections-data';
import {
  FLOWER_OF_LIFE,
  PLATONIC_SOLIDS,
  GOLDEN_RATIO_EXAMPLES,
  SACRED_MEDITATIONS,
  SACRED_GEOMETRY_FACTS,
  type PlatonicSolid,
  type GoldenRatioExample,
  type SacredMeditation,
} from '@/shared/lib/data/sacred-geometry-data';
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

const sectionMeta = getSection('sacredgeometry')!;

const PLATONIC_ICONS: Record<string, React.ReactNode> = {
  tetrahedron: <Triangle className="w-6 h-6" />,
  cube: <Box className="w-6 h-6" />,
  octahedron: <Octagon className="w-6 h-6" />,
  dodecahedron: <Pentagon className="w-6 h-6" />,
  icosahedron: <Layers className="w-6 h-6" />,
};

const MEDITATION_ICONS: Record<string, React.ReactNode> = {
  'flower-meditation': <Flower2 className="w-5 h-5" />,
  'metatron-meditation': <Hexagon className="w-5 h-5" />,
  'merkaba-meditation': <Hexagon className="w-5 h-5" />,
  'sri-yantra-meditation': <Triangle className="w-5 h-5" />,
  'tree-of-life-meditation': <Sun className="w-5 h-5" />,
};

/* ============================================================
   Tab 1: Flower of Life
   ============================================================ */
function FlowerOfLifeTab() {
  return (
    <div className="space-y-6">
      <div className="glass-card p-4 text-sm text-gray-300 flex items-center gap-2" >
        <Flower2 className="w-5 h-5 text-yellow-300 flex-shrink-0" />
        <p>زهرة الحياة، أقدس رموز الهندسة المقدسة. nineteen دائرة تحوي رموز كل المخلوقات. تأملها يفتح الوعي الكوني.</p>
      </div>

      {/* Visual */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="glass-card p-8 flex justify-center"
        
      >
        <div className="relative w-48 h-48 sm:w-64 sm:h-64">
          <svg viewBox="0 0 200 200" className="w-full h-full">
            <defs>
              <radialGradient id="flowerGrad">
                <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#fbbf24" stopOpacity="0.2" />
              </radialGradient>
            </defs>
            {/* Center circle */}
            <circle cx="100" cy="100" r="30" fill="none" stroke="url(#flowerGrad)" strokeWidth="1.5" />
            {/* 6 surrounding */}
            {Array.from({ length: 6 }).map((_, i) => {
              const angle = (i * 60 * Math.PI) / 180;
              const x = 100 + 30 * Math.cos(angle);
              const y = 100 + 30 * Math.sin(angle);
              return <circle key={i} cx={x} cy={y} r="30" fill="none" stroke="url(#flowerGrad)" strokeWidth="1.5" />;
            })}
            {/* 12 outer */}
            {Array.from({ length: 12 }).map((_, i) => {
              const angle = (i * 30 * Math.PI) / 180;
              const r = 30 * Math.sqrt(3);
              const x = 100 + r * Math.cos(angle);
              const y = 100 + r * Math.sin(angle);
              return <circle key={`o${i}`} cx={x} cy={y} r="30" fill="none" stroke="url(#flowerGrad)" strokeWidth="1.5" />;
            })}
          </svg>
        </div>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-4" >
        <div className="glass-card p-4 border-e-2 border-gold">
          <h4 className="text-gold mb-2 text-sm font-bold flex items-center gap-2">
            <Sun className="w-4 h-4" /> البنية
          </h4>
          <p className="text-xs text-gray-300 leading-relaxed">{FLOWER_OF_LIFE.structure}</p>
        </div>
        <div className="glass-card p-4 border-e-2 border-purple-500">
          <h4 className="text-gold mb-2 text-sm font-bold flex items-center gap-2">
            <Compass className="w-4 h-4" /> المعنى
          </h4>
          <p className="text-xs text-gray-300 leading-relaxed">{FLOWER_OF_LIFE.meaning}</p>
        </div>
      </div>

      <div className="glass-card p-4" >
        <h4 className="text-gold mb-2 text-sm font-bold flex items-center gap-2">
          <Lightbulb className="w-4 h-4" /> الأهمية الروحية
        </h4>
        <p className="text-sm text-gray-300 leading-relaxed mb-4">{FLOWER_OF_LIFE.spiritualSignificance}</p>
      </div>

      <div className="grid md:grid-cols-2 gap-4" >
        <div className="glass-card p-4">
          <h4 className="text-gold mb-3 text-sm font-bold flex items-center gap-2">
            <Sun className="w-4 h-4" /> كيف تتأملها
          </h4>
          <p className="text-xs text-gray-300 leading-relaxed">{FLOWER_OF_LIFE.meditation}</p>
        </div>
        <div className="glass-card p-4">
          <h4 className="text-gold mb-3 text-sm font-bold flex items-center gap-2">
            <Compass className="w-4 h-4" /> كيف ترسمها
          </h4>
          <ol className="space-y-1.5">
            {FLOWER_OF_LIFE.howToDraw.map((s, i) => (
              <li key={i} className="text-xs text-gray-300 flex items-start gap-2">
                <span className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold bg-yellow-500/30 text-yellow-300">
                  {toArabicNumeral(i + 1)}
                </span>
                <span>{s}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="glass-card p-4" >
        <h4 className="text-gold mb-3 text-sm font-bold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" /> الاستخدامات
        </h4>
        <div className="flex flex-wrap gap-1.5">
          {FLOWER_OF_LIFE.uses.map((u, i) => (
            <span key={i} className="text-[11px] py-1 px-2 rounded-lg bg-yellow-500/15 text-yellow-300 border border-yellow-500/30">
              {u}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   Tab 2: Platonic Solids
   ============================================================ */
function PlatonicSolidCard({ data, index, onClick }: { data: PlatonicSolid; index: number; onClick: () => void }) {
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
        className="w-14 h-14 rounded-2xl flex items-center justify-center mb-3"
        style={{ background: `linear-gradient(135deg, ${data.color}40, ${data.color}20)`, border: `1px solid ${data.color}50`, boxShadow: `0 0 20px ${data.color}40` }}
      >
        <span style={{ color: data.color }}>{PLATONIC_ICONS[data.id]}</span>
      </div>
      <h3 className="text-lg font-bold text-gold mb-1">{data.arabicName}</h3>
      <p className="text-xs text-purple-300 mb-2">{data.englishName} - عنصر {data.arabicElement}</p>
      <div className="flex gap-2 mb-2">
        <span className="text-[10px] py-0.5 px-1.5 rounded bg-white/5 text-gray-300">{data.arabicFaces} أوجه</span>
        <span className="text-[10px] py-0.5 px-1.5 rounded bg-white/5 text-gray-300">{data.arabicVertices} رؤوس</span>
        <span className="text-[10px] py-0.5 px-1.5 rounded bg-white/5 text-gray-300">{data.arabicEdges} حواف</span>
      </div>
      <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed">{data.description}</p>
    </motion.button>
  );
}

function PlatonicSolidDialog({ data, open, onOpenChange }: { data: PlatonicSolid | null; open: boolean; onOpenChange: (v: boolean) => void }) {
  if (!data) return null;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl bg-[#0f0f1a] border-purple-500/30 text-white modal-scroll max-h-[90vh] overflow-x-hidden overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl text-gold flex items-center gap-2">
            <span style={{ color: data.color }}>{PLATONIC_ICONS[data.id]}</span>
            {data.arabicName}
          </DialogTitle>
          <DialogDescription className="text-gray-400">{data.englishName} - عنصر {data.arabicElement}</DialogDescription>
        </DialogHeader>
        <div className="space-y-4" >
          <div className="glass-card p-4">
            <p className="text-gray-300 leading-relaxed text-sm">{data.description}</p>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div className="glass-card p-3 text-center" style={{ background: `${data.color}10`, border: `1px solid ${data.color}40` }}>
              <p className="text-[10px] text-gray-400">الأوجه</p>
              <p className="text-2xl font-bold text-gold">{data.arabicFaces}</p>
            </div>
            <div className="glass-card p-3 text-center" style={{ background: `${data.color}10`, border: `1px solid ${data.color}40` }}>
              <p className="text-[10px] text-gray-400">الرؤوس</p>
              <p className="text-2xl font-bold text-gold">{data.arabicVertices}</p>
            </div>
            <div className="glass-card p-3 text-center" style={{ background: `${data.color}10`, border: `1px solid ${data.color}40` }}>
              <p className="text-[10px] text-gray-400">الحواف</p>
              <p className="text-2xl font-bold text-gold">{data.arabicEdges}</p>
            </div>
          </div>
          <div className="glass-card p-4 border-e-2" style={{ borderColor: data.color }}>
            <h4 className="text-gold mb-2 text-sm font-bold">المعنى الروحي</h4>
            <p className="text-gray-200 text-sm leading-relaxed">{data.spiritualMeaning}</p>
          </div>
          <div className="glass-card p-4">
            <h4 className="text-gold mb-3 text-sm font-bold">الاستخدامات</h4>
            <div className="flex flex-wrap gap-1.5">
              {data.uses.map((u, i) => (
                <span key={i} className="text-[11px] py-1 px-2 rounded-lg" style={{ background: `${data.color}15`, color: data.color, border: `1px solid ${data.color}30` }}>
                  {u}
                </span>
              ))}
            </div>
          </div>
          <div className="glass-card p-4 bg-purple-500/10 border-e-2 border-gold">
            <h4 className="text-gold mb-2 text-sm font-bold flex items-center gap-2">
              <Sun className="w-4 h-4 text-yellow-400" /> تأمل هذا الشكل
            </h4>
            <p className="text-sm text-gray-200 leading-relaxed">{data.meditationFocus}</p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function PlatonicSolidsTab() {
  const [selected, setSelected] = React.useState<PlatonicSolid | null>(null);
  return (
    <div className="space-y-6">
      <div className="glass-card p-4 text-sm text-gray-300 flex items-center gap-2" >
        <Box className="w-5 h-5 text-purple-300 flex-shrink-0" />
        <p>خمسة أشكال أفلاطونية. كل شكل يرتبط بعنصر من العناصر الخمسة. اضغط على أي شكل لرؤية معناه الروحي وكيف تتأمله.</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {PLATONIC_SOLIDS.map((s, i) => (
          <PlatonicSolidCard key={s.id} data={s} index={i} onClick={() => setSelected(s)} />
        ))}
      </div>

      <PlatonicSolidDialog data={selected} open={!!selected} onOpenChange={(v) => !v && setSelected(null)} />
    </div>
  );
}

/* ============================================================
   Tab 3: Golden Ratio
   ============================================================ */
function GoldenRatioTab() {
  return (
    <div className="space-y-6">
      <div className="glass-card p-4 text-sm text-gray-300 flex items-center gap-2" >
        <Ratio className="w-5 h-5 text-yellow-300 flex-shrink-0" />
        <p>النسبة الذهبية واحد فاصل ستة واحد ثمانية. تظهر في كل مكان من الطبيعة إلى الجسد البشري إلى الفن والعمارة.</p>
      </div>

      {/* Visual */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="glass-card p-6 flex justify-center"
        
      >
        <svg viewBox="0 0 200 130" className="w-full max-w-md">
          <defs>
            <linearGradient id="goldenGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#fbbf24" />
              <stop offset="100%" stopColor="#f59e0b" />
            </linearGradient>
          </defs>
          {/* Spiral rectangles */}
          <rect x="10" y="10" width="180" height="111" fill="none" stroke="url(#goldenGrad)" strokeWidth="1.5" />
          <rect x="10" y="10" width="111" height="111" fill="none" stroke="url(#goldenGrad)" strokeWidth="1" opacity="0.6" />
          <rect x="121" y="10" width="69" height="69" fill="none" stroke="url(#goldenGrad)" strokeWidth="1" opacity="0.6" />
          <rect x="121" y="79" width="69" height="42" fill="none" stroke="url(#goldenGrad)" strokeWidth="1" opacity="0.6" />
          <rect x="10" y="79" width="42" height="42" fill="none" stroke="url(#goldenGrad)" strokeWidth="1" opacity="0.6" />
          {/* Spiral path */}
          <path d="M 10 79 Q 52 79 52 121 Q 52 10 190 10 Q 121 10 121 79 Q 121 121 10 121" fill="none" stroke="url(#goldenGrad)" strokeWidth="2" />
          <text x="100" y="125" fill="#fbbf24" fontSize="10" textAnchor="middle">1٫618</text>
        </svg>
      </motion.div>

      {/* Examples by category */}
      {['الطبيعة', 'الجسد البشري', 'الفن والعمارة'].map((cat) => {
        const items = GOLDEN_RATIO_EXAMPLES.filter(e => e.arabicCategory === cat);
        return (
          <div key={cat}>
            <h2 className="text-xl font-bold text-gold mb-4 flex items-center gap-2" >
              <Sun className="w-5 h-5 text-yellow-400" /> النسبة الذهبية في {cat}
            </h2>
            <div className="grid md:grid-cols-3 gap-3">
              {items.map((e, i) => (
                <GoldenExampleCard key={e.id} data={e} index={i} />
              ))}
            </div>
          </div>
        );
      })}

      {/* Facts */}
      <div>
        <h2 className="text-2xl font-bold text-gold mb-4 flex items-center gap-2" >
          <Sun className="w-6 h-6" /> حقائق عن الهندسة المقدسة
        </h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {SACRED_GEOMETRY_FACTS.map((f, i) => (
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

function GoldenExampleCard({ data, index }: { data: GoldenRatioExample; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="glass-card p-4 relative overflow-hidden"
      
    >
      <div className="absolute -inset-1 -z-10 opacity-15 blur-3xl" style={{ background: `radial-gradient(circle at center, ${data.color}, transparent 70%)` }} />
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
        style={{ background: `linear-gradient(135deg, ${data.color}40, ${data.color}20)`, border: `1px solid ${data.color}50` }}
      >
        <Sun className="w-5 h-5" style={{ color: data.color }} />
      </div>
      <h4 className="text-base font-bold text-gold mb-2">{data.example}</h4>
      <p className="text-xs text-gray-300 leading-relaxed mb-2">{data.description}</p>
      <div className="glass-card p-2 bg-white/5 border-e-2" style={{ borderColor: data.color }}>
        <p className="text-xs text-gray-400 leading-relaxed">{data.significance}</p>
      </div>
    </motion.div>
  );
}

/* ============================================================
   Tab 4: Sacred Meditations
   ============================================================ */
function MeditationCard({ data, index, onClick }: { data: SacredMeditation; index: number; onClick: () => void }) {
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
        className="w-14 h-14 rounded-2xl flex items-center justify-center mb-3"
        style={{ background: `linear-gradient(135deg, ${data.color}40, ${data.color}20)`, border: `1px solid ${data.color}50`, boxShadow: `0 0 20px ${data.color}40` }}
      >
        <span style={{ color: data.color }}>{MEDITATION_ICONS[data.id]}</span>
      </div>
      <h3 className="text-lg font-bold text-gold mb-1">{data.arabicShape}</h3>
      <p className="text-xs text-purple-300 mb-2">{data.purpose}</p>
      <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed">{data.description}</p>
      <Badge className="mt-3 text-[10px]" style={{ background: `${data.color}20`, color: data.color, border: `1px solid ${data.color}40` }}>
        {data.duration}
      </Badge>
    </motion.button>
  );
}

function MeditationDialog({ data, open, onOpenChange }: { data: SacredMeditation | null; open: boolean; onOpenChange: (v: boolean) => void }) {
  if (!data) return null;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl bg-[#0f0f1a] border-purple-500/30 text-white modal-scroll max-h-[90vh] overflow-x-hidden overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl text-gold flex items-center gap-2">
            <span style={{ color: data.color }}>{MEDITATION_ICONS[data.id]}</span>
            {data.arabicShape}
          </DialogTitle>
          <DialogDescription className="text-gray-400">{data.purpose} - {data.duration}</DialogDescription>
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
                  {toArabicNumeral(i + 1)}
                  </span>
                  <span>{s}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="glass-card p-4">
            <h4 className="text-gold mb-3 text-sm font-bold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" /> الفوائد
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {data.benefits.map((b, i) => (
                <span key={i} className="text-[11px] py-1 px-2 rounded-lg" style={{ background: `${data.color}15`, color: data.color, border: `1px solid ${data.color}30` }}>
                  {b}
                </span>
              ))}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function MeditationsTab() {
  const [selected, setSelected] = React.useState<SacredMeditation | null>(null);
  return (
    <div className="space-y-6">
      <div className="glass-card p-4 text-sm text-gray-300 flex items-center gap-2" >
        <Compass className="w-5 h-5 text-purple-300 flex-shrink-0" />
        <p>خمسة تأملات بالأشكال المقدسة. كل شكل يفتح بوعيا مختلفا. اضغط على أي تأمل لرؤية خطواته الكاملة.</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {SACRED_MEDITATIONS.map((m, i) => (
          <MeditationCard key={m.id} data={m} index={i} onClick={() => setSelected(m)} />
        ))}
      </div>

      <MeditationDialog data={selected} open={!!selected} onOpenChange={(v) => !v && setSelected(null)} />
    </div>
  );
}

/* ============================================================
   MAIN: SacredGeometrySection
   ============================================================ */
export function SacredGeometrySection() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8" >
      <SectionHeader section={sectionMeta}>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs">
          <span className="tag-chip flex items-center gap-1">
            <Flower2 className="w-3 h-3 text-yellow-300" /> زهرة الحياة
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Box className="w-3 h-3 text-purple-300" /> الأشكال الأفلاطونية
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Ratio className="w-3 h-3 text-amber-300" /> النسبة الذهبية
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Compass className="w-3 h-3 text-cyan-300" /> التأمل بالأشكال
          </span>
        </div>
      </SectionHeader>

      <Tabs dir="rtl" defaultValue="flower" className="w-full">
        <TabsList className="glass-card p-1.5 h-auto flex flex-wrap gap-1 w-full justify-center">
          <TabsTrigger value="flower" className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple">
            <Flower2 className="w-4 h-4" />
            <span className="hidden sm:inline">زهرة الحياة</span>
            <span className="sm:hidden">الزهرة</span>
          </TabsTrigger>
          <TabsTrigger value="solids" className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple">
            <Box className="w-4 h-4" />
            <span className="hidden sm:inline">الأشكال الأفلاطونية</span>
            <span className="sm:hidden">الأشكال</span>
          </TabsTrigger>
          <TabsTrigger value="ratio" className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple">
            <Ratio className="w-4 h-4" />
            <span className="hidden sm:inline">النسبة الذهبية</span>
            <span className="sm:hidden">النسبة</span>
          </TabsTrigger>
          <TabsTrigger value="meditations" className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple">
            <Compass className="w-4 h-4" />
            <span className="hidden sm:inline">التأمل بالأشكال</span>
            <span className="sm:hidden">التأمل</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="flower" className="mt-6"><FlowerOfLifeTab /></TabsContent>
        <TabsContent value="solids" className="mt-6"><PlatonicSolidsTab /></TabsContent>
        <TabsContent value="ratio" className="mt-6"><GoldenRatioTab /></TabsContent>
        <TabsContent value="meditations" className="mt-6"><MeditationsTab /></TabsContent>
      </Tabs>
    </div>
  );
}
