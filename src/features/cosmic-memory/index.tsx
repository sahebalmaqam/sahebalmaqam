'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import {
  Database,
  Brain,
  Moon,
  Sun, Circle,
  PenLine,
  Compass,
  BookOpen,
  Network,
  Infinity as InfinityIcon,
  CheckCircle2,
  Lightbulb,
  Waves,
} from 'lucide-react';
import { SectionHeader } from '@/shared/ui/section-header';
import { getSection } from '@/shared/lib/sections-data';
import {
  MORPHIC_FIELDS,
  TELEPATHY_TYPES,
  SHARED_MEMORY_CONCEPTS,
  ACCESS_TECHNIQUES,
  COSMIC_MEMORY_FACTS,
  type MorphicField,
  type TelepathyType,
  type SharedMemoryConcept,
  type AccessTechnique,
} from '@/shared/lib/data/cosmic-memory-data';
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


const sectionMeta = getSection('cosmicmemory')!;

const ICONS: Record<string, React.ReactNode> = {
  Brain: <Brain className="w-5 h-5" />,
  Moon: <Moon className="w-5 h-5" />,
  PenLine: <PenLine className="w-5 h-5" />,
  Compass: <Compass className="w-5 h-5" />,
  BookOpen: <BookOpen className="w-5 h-5" />,
};

/* ============================================================
   Morphic Field Card (Tab 1)
   ============================================================ */
function MorphicFieldCard({ data, index }: { data: MorphicField; index: number }) {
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
          <Network className="w-6 h-6" style={{ color: data.color }} />
        </div>
        <div>
          <h3 className="text-xl font-bold text-gold">{data.arabicName}</h3>
          <p className="text-xs text-gray-400">{data.name}</p>
        </div>
      </div>
      <p className="text-sm text-gray-300 leading-relaxed mb-4">{data.description}</p>

      <div className="glass-card p-3 bg-white/5 mb-4">
        <h4 className="text-xs text-gold mb-1 font-bold">كيف تعمل</h4>
        <p className="text-xs text-gray-400 leading-relaxed">{data.howItWorks}</p>
      </div>

      <div className="mb-4">
        <h4 className="text-xs text-gold mb-2 font-bold flex items-center gap-1">
          <Lightbulb className="w-3 h-3" /> أمثلة
        </h4>
        <div className="flex flex-wrap gap-1.5">
          {data.examples.map((e, i) => (
            <span
              key={i}
              className="text-[11px] py-1 px-2 rounded-lg"
              style={{
                background: `${data.color}15`,
                color: data.color,
                border: `1px solid ${data.color}30`,
              }}
            >
              {e}
            </span>
          ))}
        </div>
      </div>

      <div className="glass-card p-3 bg-white/5 mb-4 border-e-2" style={{ borderColor: data.color }}>
        <h4 className="text-xs text-gold mb-1 font-bold flex items-center gap-1">
          <BookOpen className="w-3 h-3" /> الدليل العلمي
        </h4>
        <p className="text-xs text-gray-400 leading-relaxed">{data.scientificEvidence}</p>
      </div>

      <div className="glass-card p-3 bg-white/5">
        <h4 className="text-xs text-gold mb-1 font-bold flex items-center gap-1">
          <Sun className="w-3 h-3" /> الأثر الروحي
        </h4>
        <p className="text-xs text-gray-300 leading-relaxed">{data.spiritualImplication}</p>
      </div>
    </motion.div>
  );
}

/* ============================================================
   Telepathy Type Card (Tab 2)
   ============================================================ */
function TelepathyCard({ data, index }: { data: TelepathyType; index: number }) {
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
          className="w-14 h-14 rounded-2xl flex items-center justify-center mb-3"
          style={{
            background: `linear-gradient(135deg, ${data.color}40, ${data.color}20)`,
            border: `1px solid ${data.color}50`,
            boxShadow: `0 0 20px ${data.color}40`,
          }}
        >
          <Waves className="w-6 h-6" style={{ color: data.color }} />
        </div>
        <h3 className="text-lg font-bold text-gold mb-2">{data.arabicName}</h3>
        <p className="text-xs text-gray-400 line-clamp-3 leading-relaxed">{data.description}</p>
      </motion.button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-2xl bg-[#0f0f1a] border-purple-500/30 text-white modal-scroll max-h-[90vh] overflow-x-hidden overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl text-gold flex items-center gap-2">
              <Waves className="w-6 h-6" style={{ color: data.color }} />
              {data.arabicName}
            </DialogTitle>
            <DialogDescription className="text-gray-400">{data.name}</DialogDescription>
          </DialogHeader>
          <div className="space-y-4" >
            <div className="glass-card p-4">
              <p className="text-gray-300 leading-relaxed text-sm">{data.description}</p>
            </div>
            <div className="glass-card p-4">
              <h4 className="text-gold mb-3 text-sm font-bold">كيف يتجلى</h4>
              <ul className="space-y-2">
                {data.howItManifests.map((m, i) => (
                  <li key={i} className="text-sm text-gray-300 flex items-start gap-2">
                    <span style={{ color: data.color }}>◆</span>
                    <span>{m}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="glass-card p-4">
                <h4 className="text-gold mb-3 text-sm font-bold">العلامات</h4>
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
                <h4 className="text-gold mb-3 text-sm font-bold">التمارين</h4>
                <ul className="space-y-2">
                  {data.exercises.map((e, i) => (
                    <li key={i} className="text-xs text-gray-300 flex items-start gap-2">
                      <Circle className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" style={{ color: data.color }} />
                      <span>{e}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="glass-card p-4 border-e-2" style={{ borderColor: data.color }}>
              <h4 className="text-gold mb-2 text-sm font-bold flex items-center gap-2">
                <BookOpen className="w-4 h-4" /> البحث العلمي
              </h4>
              <p className="text-gray-200 text-sm leading-relaxed">{data.scientificResearch}</p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

/* ============================================================
   Shared Memory Card (Tab 3)
   ============================================================ */
function SharedMemoryCard({ data, index }: { data: SharedMemoryConcept; index: number }) {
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
          <Database className="w-6 h-6" style={{ color: data.color }} />
        </div>
        <h3 className="text-xl font-bold text-gold">{data.arabicName}</h3>
      </div>
      <p className="text-sm text-gray-300 leading-relaxed mb-4">{data.description}</p>
      <div className="grid md:grid-cols-2 gap-3 mb-4">
        <div>
          <h4 className="text-xs text-gold mb-2 font-bold">النقاط الرئيسية</h4>
          <ul className="space-y-1.5">
            {data.keyPoints.map((p, i) => (
              <li key={i} className="text-xs text-gray-300 flex items-start gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" style={{ color: data.color }} />
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-xs text-gold mb-2 font-bold">كيف تصل</h4>
          <ul className="space-y-1.5">
            {data.howToAccess.map((p, i) => (
              <li key={i} className="text-xs text-gray-300 flex items-start gap-1.5">
                <Circle className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" style={{ color: data.color }} />
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="glass-card p-3 bg-white/5 border-e-2" style={{ borderColor: data.color }}>
        <h4 className="text-xs text-gold mb-1 font-bold">العلاقة بالذاكرة الكونية</h4>
        <p className="text-xs text-gray-400 leading-relaxed">{data.connection}</p>
      </div>
    </motion.div>
  );
}

/* ============================================================
   Access Technique Card (Tab 4)
   ============================================================ */
function AccessTechniqueCard({
  data,
  index,
  onClick,
}: {
  data: AccessTechnique;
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
        {ICONS[data.icon] ?? <Circle className="w-5 h-5" />}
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

function AccessTechniqueDialog({
  data,
  open,
  onOpenChange,
}: {
  data: AccessTechnique | null;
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
            <div className="glass-card p-4">
              <h4 className="text-gold mb-3 text-sm font-bold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" /> علامات النجاح
              </h4>
              <ul className="space-y-2">
                {data.signsOfSuccess.map((s, i) => (
                  <li key={i} className="text-xs text-gray-300 flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" style={{ color: data.color }} />
                    <span>{s}</span>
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
   Tab 1: Morphic Fields
   ============================================================ */
function MorphicTab() {
  return (
    <div className="space-y-6">
      <div className="glass-card p-4 text-sm text-gray-300 flex items-center gap-2">
        <Network className="w-5 h-5 text-purple-300 flex-shrink-0" />
        <p>
          أربعة حقول مورفية لنظرية روبرت شيلدريك. تكشف كيف تنتقل الخبرات والذاكرة بين الأفراد والأجيال دون تعلم مباشر.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {MORPHIC_FIELDS.map((m, i) => (
          <MorphicFieldCard key={m.id} data={m} index={i} />
        ))}
      </div>
    </div>
  );
}

/* ============================================================
   Tab 2: Telepathy
   ============================================================ */
function TelepathyTab() {
  return (
    <div className="space-y-6">
      <div className="glass-card p-4 text-sm text-gray-300 flex items-center gap-2">
        <Waves className="w-5 h-5 text-purple-300 flex-shrink-0" />
        <p>
          أربعة أنواع من التخاطر من الغريزي إلى فوق الواعي. تعرف على كل نوع وعلاماته وتمارينه والأبحاث العلمية عليه.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {TELEPATHY_TYPES.map((t, i) => (
          <TelepathyCard key={t.id} data={t} index={i} />
        ))}
      </div>
    </div>
  );
}

/* ============================================================
   Tab 3: Shared Memory
   ============================================================ */
function SharedMemoryTab() {
  return (
    <div className="space-y-6">
      <div className="glass-card p-4 text-sm text-gray-300 flex items-center gap-2">
        <Database className="w-5 h-5 text-purple-300 flex-shrink-0" />
        <p>
          أربعة مفاهيم للذاكرة المشتركة. من السجلات الأكاشية إلى الذاكرة الجينية. كيف تتصل بحكمة الأجيال.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {SHARED_MEMORY_CONCEPTS.map((s, i) => (
          <SharedMemoryCard key={s.id} data={s} index={i} />
        ))}
      </div>

      <div>
        <h2 className="text-2xl font-bold text-gold mb-4 flex items-center gap-2">
          <InfinityIcon className="w-6 h-6" /> حقائق عن الذاكرة الكونية
        </h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {COSMIC_MEMORY_FACTS.map((f, i) => (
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
   Tab 4: Access Techniques
   ============================================================ */
function TechniquesTab() {
  const [selected, setSelected] = React.useState<AccessTechnique | null>(null);
  return (
    <div className="space-y-6">
      <div className="glass-card p-4 text-sm text-gray-300 flex items-center gap-2">
        <Compass className="w-5 h-5 text-purple-300 flex-shrink-0" />
        <p>
          ست تقنيات للوصول للذاكرة الكونية. من التأمل العميق إلى القراءة الأكاشية. اختر ما يناسبك ومارس بانتظام.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {ACCESS_TECHNIQUES.map((t, i) => (
          <AccessTechniqueCard
            key={t.id}
            data={t}
            index={i}
            onClick={() => setSelected(t)}
          />
        ))}
      </div>

      <AccessTechniqueDialog
        data={selected}
        open={!!selected}
        onOpenChange={(v) => !v && setSelected(null)}
      />
    </div>
  );
}

/* ============================================================
   MAIN: CosmicMemorySection
   ============================================================ */
export function CosmicMemorySection() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8" >
      <SectionHeader section={sectionMeta}>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs">
          <span className="tag-chip flex items-center gap-1">
            <Network className="w-3 h-3 text-purple-300" /> الحقول المورفية
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Waves className="w-3 h-3 text-yellow-300" /> التخاطر
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Database className="w-3 h-3 text-pink-300" /> الذاكرة المشتركة
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Compass className="w-3 h-3 text-cyan-300" /> تقنيات الوصول
          </span>
        </div>
      </SectionHeader>

      <Tabs dir="rtl" defaultValue="morphic" className="w-full">
        <TabsList className="glass-card p-1.5 h-auto flex flex-wrap gap-1 w-full justify-center">
          <TabsTrigger
            value="morphic"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Network className="w-4 h-4" />
            <span className="hidden sm:inline">الحقول المورفية</span>
            <span className="sm:hidden">المورفية</span>
          </TabsTrigger>
          <TabsTrigger
            value="telepathy"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Waves className="w-4 h-4" />
            <span className="hidden sm:inline">التخاطر</span>
            <span className="sm:hidden">التخاطر</span>
          </TabsTrigger>
          <TabsTrigger
            value="shared"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Database className="w-4 h-4" />
            <span className="hidden sm:inline">الذاكرة المشتركة</span>
            <span className="sm:hidden">المشتركة</span>
          </TabsTrigger>
          <TabsTrigger
            value="techniques"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Compass className="w-4 h-4" />
            <span className="hidden sm:inline">تقنيات الوصول</span>
            <span className="sm:hidden">الوصول</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="morphic" className="mt-6">
          <MorphicTab />
        </TabsContent>
        <TabsContent value="telepathy" className="mt-6">
          <TelepathyTab />
        </TabsContent>
        <TabsContent value="shared" className="mt-6">
          <SharedMemoryTab />
        </TabsContent>
        <TabsContent value="techniques" className="mt-6">
          <TechniquesTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}
