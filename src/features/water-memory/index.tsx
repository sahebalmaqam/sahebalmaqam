'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import {
  Droplet,
  Microscope,
  Sun, Circle,
  Heart,
  Brain,
  Lightbulb,
  CheckCircle2,
  GlassWater,
} from 'lucide-react';
import { SectionHeader } from '@/shared/ui/section-header';
import { getSection } from '@/shared/lib/sections-data';
import {
  EMOTO_RESEARCH,
  WATER_PROGRAMMING,
  BODY_WATER,
  WATER_RECIPES,
  toArabicNumeral,
  type EmotoResearch,
  type WaterProgramming,
  type BodyWater,
  type WaterRecipe,
} from '@/shared/lib/data/water-memory-data';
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

const sectionMeta = getSection('watermemory')!;

/* ============================================================
   Emoto Research Card (Tab 1)
   ============================================================ */
function EmotoCard({ data, index }: { data: EmotoResearch; index: number }) {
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
          className="w-12 h-12 rounded-xl flex items-center justify-center mb-3"
          style={{
            background: `linear-gradient(135deg, ${data.color}40, ${data.color}20)`,
            border: `1px solid ${data.color}50`,
          }}
        >
          <Microscope className="w-5 h-5" style={{ color: data.color }} />
        </div>
        <h3 className="text-lg font-bold text-gold mb-2">{data.arabicName}</h3>
        <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed">{data.experiment}</p>
      </motion.button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-2xl bg-[#0f0f1a] border-purple-500/30 text-white modal-scroll max-h-[90vh] overflow-x-hidden overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl text-gold flex items-center gap-2">
              <Microscope className="w-6 h-6" style={{ color: data.color }} />
              {data.arabicName}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4" >
            <div className="glass-card p-4">
              <h4 className="text-gold mb-2 text-sm font-bold">التجربة</h4>
              <p className="text-gray-300 text-sm leading-relaxed">{data.experiment}</p>
            </div>
            <div className="glass-card p-4">
              <h4 className="text-gold mb-2 text-sm font-bold">النتيجة</h4>
              <p className="text-gray-300 text-sm leading-relaxed">{data.finding}</p>
            </div>
            <div className="glass-card p-4 border-e-2" style={{ borderColor: data.color }}>
              <h4 className="text-gold mb-2 text-sm font-bold flex items-center gap-2">
                <Lightbulb className="w-4 h-4" /> الإحاطة الروحية
              </h4>
              <p className="text-gray-200 text-sm leading-relaxed">{data.insight}</p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

/* ============================================================
   Water Programming Card (Tab 2)
   ============================================================ */
function ProgrammingCard({
  data,
  index,
  onClick,
}: {
  data: WaterProgramming;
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
          border: `1px solid ${data.color}50`,
        }}
      >
        <Sun className="w-6 h-6" />
      </div>
      <h3 className="text-lg font-bold text-gold mb-2">{data.arabicName}</h3>
      <p className="text-xs text-gray-400 line-clamp-3 leading-relaxed">{data.description}</p>
    </motion.button>
  );
}

function ProgrammingDialog({
  data,
  open,
  onOpenChange,
}: {
  data: WaterProgramming | null;
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  if (!data) return null;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl bg-[#0f0f1a] border-purple-500/30 text-white modal-scroll max-h-[90vh] overflow-x-hidden overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl text-gold flex items-center gap-2">
            <Sun className="w-6 h-6" style={{ color: data.color }} />
            {data.arabicName}
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4" >
          <div className="glass-card p-4">
            <p className="text-gray-300 leading-relaxed text-sm">{data.description}</p>
          </div>
          <div className="glass-card p-4">
            <h4 className="text-gold mb-2 text-sm font-bold">الطريقة</h4>
            <p className="text-gray-300 text-sm leading-relaxed">{data.method}</p>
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
            <h4 className="text-gold mb-3 text-sm font-bold">نصائح</h4>
            <ul className="space-y-2">
              {data.tips.map((s, i) => (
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
   Body Water Card (Tab 3)
   ============================================================ */
function BodyWaterCard({
  data,
  index,
  onClick,
}: {
  data: BodyWater;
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
          className="w-12 h-12 rounded-xl flex items-center justify-center"
          style={{
            background: `linear-gradient(135deg, ${data.color}40, ${data.color}20)`,
            border: `1px solid ${data.color}50`,
          }}
        >
          <Droplet className="w-5 h-5" style={{ color: data.color }} />
        </div>
        <Badge
          className="text-[10px]"
          style={{
            background: `${data.color}20`,
            color: data.color,
            border: `1px solid ${data.color}40`,
          }}
        >
          {data.percentage}
        </Badge>
      </div>
      <h3 className="text-lg font-bold text-gold mb-2">{data.arabicName}</h3>
      <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed">{data.description}</p>
    </motion.button>
  );
}

function BodyWaterDialog({
  data,
  open,
  onOpenChange,
}: {
  data: BodyWater | null;
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  if (!data) return null;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl bg-[#0f0f1a] border-purple-500/30 text-white modal-scroll max-h-[90vh] overflow-x-hidden overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl text-gold flex items-center gap-2">
            <Droplet className="w-6 h-6" style={{ color: data.color }} />
            {data.arabicName}
          </DialogTitle>
          <DialogDescription className="text-gray-400">نسبة الماء - {data.percentage}</DialogDescription>
        </DialogHeader>
        <div className="space-y-4" >
          <div className="glass-card p-4">
            <p className="text-gray-300 leading-relaxed text-sm">{data.description}</p>
          </div>
          <div className="glass-card p-4">
            <h4 className="text-gold mb-2 text-sm font-bold flex items-center gap-2">
              <Brain className="w-4 h-4" /> الوظيفة
            </h4>
            <p className="text-gray-300 text-sm leading-relaxed">{data.function}</p>
          </div>
          <div className="glass-card p-4 border-e-2" style={{ borderColor: data.color }}>
            <h4 className="text-gold mb-2 text-sm font-bold flex items-center gap-2">
              <Lightbulb className="w-4 h-4" /> تأثير الأفكار
            </h4>
            <p className="text-gray-200 text-sm leading-relaxed">{data.thoughtEffect}</p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

/* ============================================================
   Water Recipe Card (Tab 4)
   ============================================================ */
function RecipeCard({ data, index }: { data: WaterRecipe; index: number }) {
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
          className="w-14 h-14 rounded-2xl flex items-center justify-center mb-3 text-white"
          style={{
            background: `linear-gradient(135deg, ${data.color}40, ${data.color}20)`,
            border: `1px solid ${data.color}50`,
          }}
        >
          <GlassWater className="w-6 h-6" />
        </div>
        <h3 className="text-lg font-bold text-gold mb-1">{data.arabicName}</h3>
        <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed mb-2">{data.purpose}</p>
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
      </motion.button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-2xl bg-[#0f0f1a] border-purple-500/30 text-white modal-scroll max-h-[90vh] overflow-x-hidden overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl text-gold flex items-center gap-2">
              <GlassWater className="w-6 h-6" style={{ color: data.color }} />
              {data.arabicName}
            </DialogTitle>
            <DialogDescription className="text-gray-400">{data.purpose}</DialogDescription>
          </DialogHeader>
          <div className="space-y-4" >
            <div className="glass-card p-4">
              <h4 className="text-gold mb-3 text-sm font-bold">المكونات</h4>
              <ul className="space-y-2">
                {data.ingredients.map((s, i) => (
                  <li key={i} className="text-sm text-gray-300 flex items-start gap-2">
                    <span style={{ color: data.color }}>◆</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="glass-card p-4">
              <h4 className="text-gold mb-3 text-sm font-bold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" /> طريقة التحضير
              </h4>
              <ul className="space-y-2">
                {data.instructions.map((s, i) => (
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
              <h4 className="text-gold mb-3 text-sm font-bold flex items-center gap-2">
                <Sun className="w-4 h-4" /> التأكيدات
              </h4>
              <ul className="space-y-2">
                {data.affirmations.map((s, i) => (
                  <li key={i} className="text-sm text-gray-200 flex items-start gap-2">
                    <span style={{ color: data.color }}>✦</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="glass-card p-3 text-center">
              <p className="text-xs text-gray-400">المدة الموصى بها</p>
              <p className="text-gold font-bold text-sm mt-1">{data.duration}</p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

/* ============================================================
   Tabs
   ============================================================ */
function EmotoTab() {
  return (
    <div className="space-y-6">
      <div className="glass-card p-4 text-sm text-gray-300 flex items-center gap-2">
        <Microscope className="w-5 h-5 text-purple-300 flex-shrink-0" />
        <p>
          ماسارو إيموتو باحث ياباني أثبت أن الماء يحمل ذاكرة. الكلمات والموسيقى والدعاء تغير بنية بلورات الماء.
        </p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {EMOTO_RESEARCH.map((r, i) => (
          <EmotoCard key={r.id} data={r} index={i} />
        ))}
      </div>
    </div>
  );
}

function ProgrammingTab() {
  const [selected, setSelected] = React.useState<WaterProgramming | null>(null);
  const handleOpen = (data: WaterProgramming) => {
    setSelected(data);
    toast.info(`طريقة - ${data.arabicName}`);
  };
  return (
    <div className="space-y-6">
      <div className="glass-card p-4 text-sm text-gray-300 flex items-center gap-2">
        <Sun className="w-5 h-5 text-purple-300 flex-shrink-0" />
        <p>
          خمس طرق لبرمجة الماء. الكلمات والأحجار والشمس والقمر والنية والصوت. اختر ما يناسبك واشرب ماءك مبرمجا.
        </p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {WATER_PROGRAMMING.map((p, i) => (
          <ProgrammingCard key={p.id} data={p} index={i} onClick={() => handleOpen(p)} />
        ))}
      </div>
      <ProgrammingDialog
        data={selected}
        open={!!selected}
        onOpenChange={(v) => !v && setSelected(null)}
      />
    </div>
  );
}

function BodyTab() {
  const [selected, setSelected] = React.useState<BodyWater | null>(null);
  return (
    <div className="space-y-6">
      <div className="glass-card p-4 text-sm text-gray-300 flex items-center gap-2">
        <Heart className="w-5 h-5 text-purple-300 flex-shrink-0" />
        <p>
          جسدك سبعون في المئة ماء. كل فكرة تطبع ماء خلاياك. الأفكار الإيجابية تنظم بلورات الماء والسلبية تشوهها.
        </p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {BODY_WATER.map((b, i) => (
          <BodyWaterCard key={b.id} data={b} index={i} onClick={() => setSelected(b)} />
        ))}
      </div>
      <BodyWaterDialog
        data={selected}
        open={!!selected}
        onOpenChange={(v) => !v && setSelected(null)}
      />
    </div>
  );
}

function RecipesTab() {
  return (
    <div className="space-y-6">
      <div className="glass-card p-4 text-sm text-gray-300 flex items-center gap-2">
        <GlassWater className="w-5 h-5 text-purple-300 flex-shrink-0" />
        <p>
          ست وصفات لماء مبرمج. ماء الحب والشفاء والوفرة والسلام والحماية والوضوح. اختر ما يناسب حاجتك واتبع الخطوات.
        </p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {WATER_RECIPES.map((r, i) => (
          <RecipeCard key={r.id} data={r} index={i} />
        ))}
      </div>
    </div>
  );
}

/* ============================================================
   MAIN: WaterMemorySection
   ============================================================ */
export function WaterMemorySection() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8" >
      <SectionHeader section={sectionMeta}>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs">
          <span className="tag-chip flex items-center gap-1">
            <Microscope className="w-3 h-3 text-purple-300" /> أبحاث إيموتو
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Circle className="w-3 h-3 text-pink-300" /> برمجة الماء
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Heart className="w-3 h-3 text-yellow-300" /> الماء والجسد
          </span>
          <span className="tag-chip flex items-center gap-1">
            <GlassWater className="w-3 h-3 text-cyan-300" /> وصفات الماء
          </span>
        </div>
      </SectionHeader>

      <Tabs dir="rtl" defaultValue="emoto" className="w-full">
        <TabsList className="glass-card p-1.5 h-auto flex flex-wrap gap-1 w-full justify-center">
          <TabsTrigger
            value="emoto"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Microscope className="w-4 h-4" />
            <span className="hidden sm:inline">أبحاث إيموتو</span>
            <span className="sm:hidden">إيموتو</span>
          </TabsTrigger>
          <TabsTrigger
            value="programming"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Sun className="w-4 h-4" />
            <span className="hidden sm:inline">برمجة الماء</span>
            <span className="sm:hidden">البرمجة</span>
          </TabsTrigger>
          <TabsTrigger
            value="body"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Heart className="w-4 h-4" />
            <span className="hidden sm:inline">الماء والجسد</span>
            <span className="sm:hidden">الجسد</span>
          </TabsTrigger>
          <TabsTrigger
            value="recipes"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <GlassWater className="w-4 h-4" />
            <span className="hidden sm:inline">وصفات الماء المبرمج</span>
            <span className="sm:hidden">الوصفات</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="emoto" className="mt-6">
          <EmotoTab />
        </TabsContent>
        <TabsContent value="programming" className="mt-6">
          <ProgrammingTab />
        </TabsContent>
        <TabsContent value="body" className="mt-6">
          <BodyTab />
        </TabsContent>
        <TabsContent value="recipes" className="mt-6">
          <RecipesTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}
