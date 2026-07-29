'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import {
  Microscope,
  Users,
  Zap,
  Eye,
  Heart,
  Flame,
  Sprout,
  Brain,
  Lightbulb,
  CheckCircle2,
  Wind,
} from 'lucide-react';
import { SectionHeader } from '@/shared/ui/section-header';
import { getSection } from '@/shared/lib/sections-data';
import {
  CELLULAR_MEMORY,
  ANCESTRAL_PATTERNS,
  MITOCHONDRIAL_INFO,
  PATTERN_BREAKING,
  toArabicNumeral,
  type CellularMemory,
  type AncestralPattern,
  type MitochondrialInfo,
  type PatternBreaking,
} from '@/shared/lib/data/genetic-patterns-data';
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

const sectionMeta = getSection('geneticpatterns')!;

const ICONS: Record<string, React.ReactNode> = {
  Eye: <Eye className="w-5 h-5" />,
  Heart: <Heart className="w-5 h-5" />,
  Flame: <Flame className="w-5 h-5" />,
  Sprout: <Sprout className="w-5 h-5" />,
  Users: <Users className="w-5 h-5" />,
};

/* ============================================================
   Cellular Memory Card (Tab 1)
   ============================================================ */
function CellularMemoryCard({
  data,
  index,
  onClick,
}: {
  data: CellularMemory;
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
        className="w-14 h-14 rounded-2xl flex items-center justify-center mb-3"
        style={{
          background: `linear-gradient(135deg, ${data.color}40, ${data.color}20)`,
          boxShadow: `0 0 20px ${data.color}40`,
          border: `1px solid ${data.color}50`,
        }}
      >
        <Microscope className="w-6 h-6 text-white" />
      </div>
      <h3 className="text-xl font-bold text-gold mb-2">{data.arabicName}</h3>
      <p className="text-xs text-gray-400 line-clamp-3 leading-relaxed">
        {data.description}
      </p>
      <div className="flex items-center gap-1 mt-3 text-[11px]" style={{ color: data.color }}>
        <span>العلوم الحديثة تثبت الذاكرة الخلوية</span>
      </div>
    </motion.button>
  );
}

function CellularMemoryDialog({
  data,
  open,
  onOpenChange,
}: {
  data: CellularMemory | null;
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  if (!data) return null;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl bg-[#0f0f1a] border-purple-500/30 text-white modal-scroll max-h-[90vh] overflow-x-hidden overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl text-gold flex items-center gap-2">
            <Microscope className="w-6 h-6" style={{ color: data.color }} />
            {data.arabicName}
          </DialogTitle>
          <DialogDescription className="text-gray-400">الذاكرة الخلوية</DialogDescription>
        </DialogHeader>
        <div className="space-y-4" >
          <div className="glass-card p-4">
            <p className="text-gray-300 leading-relaxed text-sm">{data.description}</p>
          </div>
          <div className="glass-card p-4">
            <h4 className="text-gold mb-2 text-sm font-bold flex items-center gap-2">
              <Brain className="w-4 h-4" /> العلم الحديث
            </h4>
            <p className="text-gray-300 text-sm leading-relaxed">{data.science}</p>
          </div>
          <div className="glass-card p-4">
            <h4 className="text-gold mb-3 text-sm font-bold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" /> العلامات الدالة
            </h4>
            <ul className="space-y-2">
              {data.signs.map((s, i) => (
                <li key={i} className="text-sm text-gray-300 flex items-start gap-2">
                  <span style={{ color: data.color }}>◆</span>
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="glass-card p-4 border-e-2" style={{ borderColor: data.color }}>
            <h4 className="text-gold mb-3 text-sm font-bold flex items-center gap-2">
              <Lightbulb className="w-4 h-4" /> طرق الشفاء
            </h4>
            <ul className="space-y-2">
              {data.healing.map((s, i) => (
                <li key={i} className="text-sm text-gray-300 flex items-start gap-2">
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
   Ancestral Pattern Card (Tab 2)
   ============================================================ */
function AncestralPatternCard({
  data,
  index,
  onClick,
}: {
  data: AncestralPattern;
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
        <Users className="w-5 h-5" style={{ color: data.color }} />
      </div>
      <h3 className="text-lg font-bold text-gold mb-2">{data.arabicName}</h3>
      <p className="text-xs text-gray-400 line-clamp-3 leading-relaxed">{data.description}</p>
    </motion.button>
  );
}

function AncestralPatternDialog({
  data,
  open,
  onOpenChange,
}: {
  data: AncestralPattern | null;
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  if (!data) return null;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl bg-[#0f0f1a] border-purple-500/30 text-white modal-scroll max-h-[90vh] overflow-x-hidden overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl text-gold flex items-center gap-2">
            <Users className="w-6 h-6" style={{ color: data.color }} />
            {data.arabicName}
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4" >
          <div className="glass-card p-4">
            <p className="text-gray-300 leading-relaxed text-sm">{data.description}</p>
          </div>
          <div className="glass-card p-4">
            <h4 className="text-gold mb-2 text-sm font-bold">الأصل العلمي والروحي</h4>
            <p className="text-gray-300 text-sm leading-relaxed">{data.origin}</p>
          </div>
          <div className="glass-card p-4">
            <h4 className="text-gold mb-3 text-sm font-bold">العلامات</h4>
            <ul className="space-y-2">
              {data.signs.map((s, i) => (
                <li key={i} className="text-sm text-gray-300 flex items-start gap-2">
                  <span style={{ color: data.color }}>◆</span>
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="glass-card p-4 border-e-2" style={{ borderColor: data.color }}>
            <h4 className="text-gold mb-3 text-sm font-bold">طرق التحرر</h4>
            <ul className="space-y-2">
              {data.release.map((s, i) => (
                <li key={i} className="text-sm text-gray-300 flex items-start gap-2">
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
   Mitochondrial Card (Tab 3)
   ============================================================ */
function MitochondrialCard({
  data,
  index,
  onClick,
}: {
  data: MitochondrialInfo;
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
      <h3 className="text-lg font-bold text-gold mb-2">{data.arabicName}</h3>
      <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed">{data.description}</p>
    </motion.button>
  );
}

function MitochondrialDialog({
  data,
  open,
  onOpenChange,
}: {
  data: MitochondrialInfo | null;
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
        </DialogHeader>
        <div className="space-y-4" >
          <div className="glass-card p-4">
            <p className="text-gray-300 leading-relaxed text-sm">{data.description}</p>
          </div>
          <div className="glass-card p-4">
            <h4 className="text-gold mb-2 text-sm font-bold">الوظيفة العلمية</h4>
            <p className="text-gray-300 text-sm leading-relaxed">{data.function}</p>
          </div>
          <div className="glass-card p-4 border-e-2" style={{ borderColor: data.color }}>
            <h4 className="text-gold mb-2 text-sm font-bold">الدلالة الروحية</h4>
            <p className="text-gray-200 text-sm leading-relaxed">{data.spiritual}</p>
          </div>
          <div className="glass-card p-4">
            <h4 className="text-gold mb-3 text-sm font-bold">العلامات</h4>
            <ul className="space-y-2">
              {data.signs.map((s, i) => (
                <li key={i} className="text-sm text-gray-300 flex items-start gap-2">
                  <span style={{ color: data.color }}>◆</span>
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="glass-card p-4">
            <h4 className="text-gold mb-3 text-sm font-bold">طرق التنشيط</h4>
            <ul className="space-y-2">
              {data.healing.map((s, i) => (
                <li key={i} className="text-sm text-gray-300 flex items-start gap-2">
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
   Pattern Breaking Card (Tab 4)
   ============================================================ */
function PatternBreakingCard({
  data,
  index,
  onClick,
}: {
  data: PatternBreaking;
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
            border: `1px solid ${data.color}50`,
          }}
        >
          {ICONS[data.icon] || <Sprout className="w-6 h-6" />}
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
      <h3 className="text-lg font-bold text-gold mb-2">{data.arabicName}</h3>
      <p className="text-xs text-gray-400 line-clamp-3 leading-relaxed">{data.description}</p>
    </motion.button>
  );
}

function PatternBreakingDialog({
  data,
  open,
  onOpenChange,
}: {
  data: PatternBreaking | null;
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  if (!data) return null;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl bg-[#0f0f1a] border-purple-500/30 text-white modal-scroll max-h-[90vh] overflow-x-hidden overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl text-gold flex items-center gap-2">
            {ICONS[data.icon]}
            {data.arabicName}
          </DialogTitle>
          <DialogDescription className="text-gray-400">المدة - {data.duration}</DialogDescription>
        </DialogHeader>
        <div className="space-y-4" >
          <div className="glass-card p-4">
            <p className="text-gray-300 leading-relaxed text-sm">{data.description}</p>
          </div>
          <div className="glass-card p-4">
            <h4 className="text-gold mb-3 text-sm font-bold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" /> الخطوات
            </h4>
            <ul className="space-y-2">
              {data.steps.map((s, i) => (
                <li key={i} className="text-sm text-gray-300 flex items-start gap-2">
                  <span
                    className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                    style={{ background: `${data.color}20`, color: data.color }}
                  >
                    {toArabicNumeral(i + 1)}
                  </span>
                  <span className="pt-0.5">{s}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="glass-card p-4 border-e-2" style={{ borderColor: data.color }}>
            <h4 className="text-gold mb-3 text-sm font-bold">الفوائد</h4>
            <ul className="space-y-2">
              {data.benefits.map((s, i) => (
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
   Tab 1: Cellular Memory
   ============================================================ */
function CellularTab() {
  const [selected, setSelected] = React.useState<CellularMemory | null>(null);
  return (
    <div className="space-y-6">
      <div className="glass-card p-4 text-sm text-gray-300 flex items-center gap-2">
        <Microscope className="w-5 h-5 text-purple-300 flex-shrink-0" />
        <p>
          الخلايا تحمل ذاكرة كل تجربة. علم التخلق يثبت أن التجارب تغير تعبير الجينات. هذا علم الأنماط الوراثية.
        </p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {CELLULAR_MEMORY.map((m, i) => (
          <CellularMemoryCard key={m.id} data={m} index={i} onClick={() => setSelected(m)} />
        ))}
      </div>
      <CellularMemoryDialog
        data={selected}
        open={!!selected}
        onOpenChange={(v) => !v && setSelected(null)}
      />
    </div>
  );
}

/* ============================================================
   Tab 2: Ancestral Memory
   ============================================================ */
function AncestralTab() {
  const [selected, setSelected] = React.useState<AncestralPattern | null>(null);
  return (
    <div className="space-y-6">
      <div className="glass-card p-4 text-sm text-gray-300 flex items-center gap-2">
        <Users className="w-5 h-5 text-purple-300 flex-shrink-0" />
        <p>
          الأنماط العائلية تنتقل عبر الأجيال. الصدمات والمواهب واللعنات تحملها روحك من أسلافك. مهمتك أن تكسر السلبي وتنشط الإيجابي.
        </p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {ANCESTRAL_PATTERNS.map((p, i) => (
          <AncestralPatternCard key={p.id} data={p} index={i} onClick={() => setSelected(p)} />
        ))}
      </div>
      <AncestralPatternDialog
        data={selected}
        open={!!selected}
        onOpenChange={(v) => !v && setSelected(null)}
      />
    </div>
  );
}

/* ============================================================
   Tab 3: Mitochondrial
   ============================================================ */
function MitochondrialTab() {
  const [selected, setSelected] = React.useState<MitochondrialInfo | null>(null);
  return (
    <div className="space-y-6">
      <div className="glass-card p-4 text-sm text-gray-300 flex items-center gap-2">
        <Zap className="w-5 h-5 text-purple-300 flex-shrink-0" />
        <p>
          الميتوكوندريا هي مولد الطاقة في الخلية. تنتقل من الأم فقط وتحمل ذاكرة السلالة الأمومية منذ حواء الكبرى.
        </p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {MITOCHONDRIAL_INFO.map((m, i) => (
          <MitochondrialCard key={m.id} data={m} index={i} onClick={() => setSelected(m)} />
        ))}
      </div>
      <MitochondrialDialog
        data={selected}
        open={!!selected}
        onOpenChange={(v) => !v && setSelected(null)}
      />
    </div>
  );
}

/* ============================================================
   Tab 4: Pattern Breaking
   ============================================================ */
function BreakingTab() {
  const [selected, setSelected] = React.useState<PatternBreaking | null>(null);
  const handleOpen = (data: PatternBreaking) => {
    setSelected(data);
    toast.info(`تقنية - ${data.arabicName}`);
  };
  return (
    <div className="space-y-6">
      <div className="glass-card p-4 text-sm text-gray-300 flex items-center gap-2">
        <Wind className="w-5 h-5 text-purple-300 flex-shrink-0" />
        <p>
          خمس تقنيات قوية لكسر الأنماط الوراثية السلبية. من الوعي إلى شفاء السلالة. اتبعها بترتيب وأنتصر على إرث الماضي.
        </p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {PATTERN_BREAKING.map((b, i) => (
          <PatternBreakingCard key={b.id} data={b} index={i} onClick={() => handleOpen(b)} />
        ))}
      </div>
      <PatternBreakingDialog
        data={selected}
        open={!!selected}
        onOpenChange={(v) => !v && setSelected(null)}
      />
    </div>
  );
}

/* ============================================================
   MAIN: GeneticPatternsSection
   ============================================================ */
export function GeneticPatternsSection() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8" >
      <SectionHeader section={sectionMeta}>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs">
          <span className="tag-chip flex items-center gap-1">
            <Microscope className="w-3 h-3 text-purple-300" /> الذاكرة الخلوية
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Users className="w-3 h-3 text-pink-300" /> ذاكرة الأجداد
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Zap className="w-3 h-3 text-yellow-300" /> الميتوكوندريا
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Sprout className="w-3 h-3 text-green-300" /> كسر الأنماط
          </span>
        </div>
      </SectionHeader>

      <Tabs dir="rtl" defaultValue="cellular" className="w-full">
        <TabsList className="glass-card p-1.5 h-auto flex flex-wrap gap-1 w-full justify-center">
          <TabsTrigger
            value="cellular"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Microscope className="w-4 h-4" />
            <span className="hidden sm:inline">الذاكرة الخلوية</span>
            <span className="sm:hidden">الخلوية</span>
          </TabsTrigger>
          <TabsTrigger
            value="ancestral"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Users className="w-4 h-4" />
            <span className="hidden sm:inline">ذاكرة الأجداد</span>
            <span className="sm:hidden">الأجداد</span>
          </TabsTrigger>
          <TabsTrigger
            value="mitochondrial"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Zap className="w-4 h-4" />
            <span className="hidden sm:inline">الميتوكوندريا</span>
            <span className="sm:hidden">الميتو</span>
          </TabsTrigger>
          <TabsTrigger
            value="breaking"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Sprout className="w-4 h-4" />
            <span className="hidden sm:inline">كسر الأنماط</span>
            <span className="sm:hidden">الكسر</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="cellular" className="mt-6">
          <CellularTab />
        </TabsContent>
        <TabsContent value="ancestral" className="mt-6">
          <AncestralTab />
        </TabsContent>
        <TabsContent value="mitochondrial" className="mt-6">
          <MitochondrialTab />
        </TabsContent>
        <TabsContent value="breaking" className="mt-6">
          <BreakingTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}
