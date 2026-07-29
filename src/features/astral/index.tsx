'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import {
  Rocket,
  Layers,
  Compass,
  HelpCircle,
  Circle,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Eye,
  Activity,
  BookOpen,
  Moon,
  Target,
  RotateCw,
  Waves,
  Info,
  PenLine,
} from 'lucide-react';
import { SectionHeader } from '@/shared/ui/section-header';
import { getSection } from '@/shared/lib/sections-data';
import {
  ASTRAL_TECHNIQUES,
  ASTRAL_PLANES,
  ASTRAL_PREPARATION,
  ASTRAL_FAQ,
  type AstralTechnique,
  type AstralPlane,
} from '@/shared/lib/data/astral-data';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/shared/ui/tabs';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/shared/ui/accordion';
import { Badge } from '@/shared/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/shared/ui/dialog';
import { cn, toArabicNumeral } from '@/shared/lib/utils';

const sectionMeta = getSection('astral')!;

const ICONS: Record<string, React.ReactNode> = {
  Rope: <Rocket className="w-5 h-5" />,
  RotateCw: <RotateCw className="w-5 h-5" />,
  Target: <Target className="w-5 h-5" />,
  Eye: <Eye className="w-5 h-5" />,
  Moon: <Moon className="w-5 h-5" />,
  Activity: <Activity className="w-5 h-5" />,
  Waves: <Waves className="w-5 h-5" />,
};

const DIFFICULTY_COLORS: Record<string, string> = {
  'مبتدئ': 'text-emerald-300 border-emerald-500/30 bg-emerald-500/10',
  'متوسط': 'text-yellow-300 border-yellow-500/30 bg-yellow-500/10',
  'متقدم': 'text-rose-300 border-rose-500/30 bg-rose-500/10',
};

/* ============================================================
   Technique Card
   ============================================================ */
function TechniqueCard({
  data,
  index,
  onClick,
}: {
  data: AstralTechnique;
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
          {ICONS[data.icon] ?? <Rocket className="w-5 h-5" />}
        </div>
        <Badge className={cn('border text-[10px]', DIFFICULTY_COLORS[data.difficulty])}>
          {data.difficulty}
        </Badge>
      </div>
      <h3 className="text-xl font-bold text-gold mb-2 group-hover:text-yellow-300 transition-colors">
        {data.name}
      </h3>
      <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed">
        {data.description}
      </p>
      <div className="flex items-center gap-3 mt-3 text-[11px] text-gray-500">
        <span className="flex items-center gap-1">
          <Activity className="w-3 h-3" /> {data.steps.length} خطوات
        </span>
        <span className="flex items-center gap-1">
          <ShieldCheck className="w-3 h-3" /> {data.safetyNotes.length} تنبيهات
        </span>
      </div>
    </motion.button>
  );
}

/* ============================================================
   Technique Detail Dialog
   ============================================================ */
function TechniqueDialog({
  data,
  open,
  onOpenChange,
}: {
  data: AstralTechnique | null;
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
              className="w-16 h-16 rounded-2xl flex items-center justify-center text-white"
              style={{
                background: `linear-gradient(135deg, ${data.color}40, ${data.color}20)`,
                boxShadow: `0 0 25px ${data.color}50`,
                border: `1px solid ${data.color}60`,
              }}
            >
              {ICONS[data.icon] ?? <Rocket className="w-7 h-7" />}
            </div>
            <div>
              <DialogTitle className="text-2xl text-gold">{data.name}</DialogTitle>
              <DialogDescription className="text-gray-400 text-sm">
                صعوبة: {data.difficulty}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-4" >
          <div className="glass-card p-4">
            <p className="text-gray-300 leading-relaxed text-sm">{data.description}</p>
          </div>

          <div className="glass-card p-4 border-purple-500/20">
            <h4 className="text-purple-300 font-semibold mb-2 text-sm flex items-center gap-2">
              <Compass className="w-4 h-4" /> التحضير
            </h4>
            <ul className="space-y-1.5">
              {data.preparation.map((p, i) => (
                <li key={i} className="text-xs text-gray-300 flex items-start gap-2">
                  <span className="text-purple-300 mt-0.5">◆</span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-gold font-semibold mb-3 text-sm flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" /> خطوات التقنية
            </h4>
            <ol className="space-y-2">
              {data.steps.map((step, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 text-xs text-gray-300 glass-card p-3"
                >
                  <span
                    className="flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold"
                    style={{
                      background: `${data.color}30`,
                      color: data.color,
                      border: `1px solid ${data.color}50`,
                    }}
                  >
                    {toArabicNumeral(i + 1)}
                  </span>
                  <span className="leading-relaxed pt-1">{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="glass-card p-4 border-yellow-500/20">
            <h4 className="text-yellow-300 font-semibold mb-2 text-sm flex items-center gap-2">
              <Eye className="w-4 h-4" /> ماذا تتوقع
            </h4>
            <p className="text-xs text-gray-300 leading-relaxed">{data.whatToExpect}</p>
          </div>

          <div className="glass-card p-4 border-rose-500/20">
            <h4 className="text-rose-300 font-semibold mb-2 text-sm flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" /> ملاحظات الأمان
            </h4>
            <ul className="space-y-1.5">
              {data.safetyNotes.map((note, i) => (
                <li key={i} className="text-xs text-gray-300 flex items-start gap-2">
                  <span className="text-rose-300 mt-0.5">◆</span>
                  <span>{note}</span>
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
   Plane Card
   ============================================================ */
function PlaneCard({ data, index }: { data: AstralPlane; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -4 }}
      className="group glass-card p-5 text-start relative overflow-hidden"
      
    >
      <div
        className="absolute -top-10 -end-10 w-32 h-32 rounded-full opacity-20 group-hover:opacity-40 blur-2xl transition-opacity"
        style={{ background: data.color }}
      />
      <div className="flex items-start gap-3 mb-3 relative">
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
          <h3 className="text-lg font-bold text-gold group-hover:text-yellow-300 transition-colors">
            {data.name}
          </h3>
        </div>
      </div>
      <p className="text-xs text-gray-400 leading-relaxed mb-3 relative">{data.description}</p>

      <div className="space-y-3 relative">
        <div>
          <h4 className="text-purple-300 font-semibold mb-1.5 text-[11px]">السكان</h4>
          <div className="flex flex-wrap gap-1.5">
            {data.inhabitants.map((inh) => (
              <span key={inh} className="tag-chip text-[10px] py-0.5 px-2">{inh}</span>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-yellow-300 font-semibold mb-1.5 text-[11px]">الخصائص</h4>
          <ul className="space-y-1">
            {data.characteristics.map((c, i) => (
              <li key={i} className="text-[11px] text-gray-400 flex items-start gap-2">
                <span className="text-yellow-300 mt-0.5">◆</span>
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="glass-card p-3 border-emerald-500/10">
          <h4 className="text-emerald-300 font-semibold mb-1 text-[11px] flex items-center gap-2">
            <Compass className="w-3.5 h-3.5" /> كيف تدخل
          </h4>
          <p className="text-[11px] text-gray-400 leading-relaxed">{data.howToAccess}</p>
        </div>
      </div>
    </motion.div>
  );
}

/* ============================================================
   Preparation Card
   ============================================================ */
function PrepCard({
  data,
  index,
}: {
  data: typeof ASTRAL_PREPARATION[number];
  index: number;
}) {
  const ICON_MAP: Record<string, React.ReactNode> = {
    'التحضير الجسدي': <Activity className="w-5 h-5" />,
    'التحضير العقلي': <BookOpen className="w-5 h-5" />,
    'الحماية': <ShieldCheck className="w-5 h-5" />,
    'التجذر': <Layers className="w-5 h-5" />,
    'النية': <Target className="w-5 h-5" />,
    'التوثيق': <PenLine className="w-5 h-5" />,
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -4 }}
      className="glass-card p-5 text-start"
      
    >
      <div className="flex items-center gap-3 mb-3">
        <div className="w-11 h-11 rounded-xl btn-gradient-purple flex items-center justify-center text-white flex-shrink-0">
          {ICON_MAP[data.category] ?? <Circle className="w-5 h-5" />}
        </div>
        <div className="flex-1">
          <Badge className="bg-purple-500/20 text-purple-200 border-purple-500/30 text-[10px] mb-1">
            {data.category}
          </Badge>
          <h3 className="text-lg font-bold text-gold">{data.title}</h3>
        </div>
      </div>
      <p className="text-xs text-gray-400 leading-relaxed mb-3">{data.description}</p>
      <ul className="space-y-1.5 mb-3">
        {data.practices.map((p, i) => (
          <li key={i} className="text-[11px] text-gray-300 flex items-start gap-2">
            <span className="text-emerald-300 mt-0.5">◆</span>
            <span className="leading-relaxed">{p}</span>
          </li>
        ))}
      </ul>
      <div className="flex items-center gap-2 text-[11px] text-gray-500">
        <Clock className="w-3 h-3" /> {data.duration}
      </div>
    </motion.div>
  );
}

/* ============================================================
   FAQ Tab
   ============================================================ */
function FAQTab() {
  return (
    <div className="space-y-4" >
      <div className="glass-card p-5 glow-border">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl btn-gradient-purple flex items-center justify-center">
            <HelpCircle className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-gold">الأسئلة الشائعة عن الإسقاط النجمي</h3>
            <p className="text-xs text-gray-400">إجابات صادقة عن أكثر ما يشغل الممارسين والمهتمين</p>
          </div>
        </div>
      </div>

      <Accordion type="single" collapsible className="space-y-3">
        {ASTRAL_FAQ.map((faq, i) => (
          <motion.div
            key={faq.id}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: i * 0.03 }}
          >
            <AccordionItem
              value={faq.id}
              className="glass-card border-none rounded-2xl overflow-hidden px-2"
            >
              <AccordionTrigger className="text-start hover:no-underline px-4 py-4 group">
                <div className="flex items-start gap-3 text-start flex-1">
                  <span className="flex-shrink-0 w-7 h-7 rounded-lg bg-purple-500/20 text-purple-300 flex items-center justify-center text-xs font-bold border border-purple-500/30">
                    {toArabicNumeral(i + 1)}
                  </span>
                  <span className="text-sm font-semibold text-gold group-hover:text-yellow-300 transition-colors text-start">
                    {faq.question}
                  </span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-4 pb-4 pt-2">
                <p className="text-xs text-gray-300 leading-relaxed text-start pe-10">
                  {faq.answer}
                </p>
              </AccordionContent>
            </AccordionItem>
          </motion.div>
        ))}
      </Accordion>
    </div>
  );
}

/* ============================================================
   Main Section
   ============================================================ */
export function AstralSection() {
  const [selectedTechnique, setSelectedTechnique] = React.useState<AstralTechnique | null>(null);
  const [techOpen, setTechOpen] = React.useState(false);

  const openTech = (t: AstralTechnique) => {
    setSelectedTechnique(t);
    setTechOpen(true);
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl" >
      <SectionHeader section={sectionMeta}>
        <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
          <span className="tag-chip flex items-center gap-1">
            <Rocket className="w-3 h-3 text-purple-300" /> 7 تقنيات
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Layers className="w-3 h-3 text-yellow-300" /> 5 مستويات
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Compass className="w-3 h-3 text-emerald-300" /> 6 محاور تحضير
          </span>
          <span className="tag-chip flex items-center gap-1">
            <HelpCircle className="w-3 h-3 text-pink-300" /> 16 سؤالا
          </span>
        </div>
      </SectionHeader>

      <Tabs dir="rtl" defaultValue="techniques" className="w-full">
        <TabsList className="glass-card p-1.5 h-auto flex flex-wrap gap-1 w-full justify-center">
          <TabsTrigger
            value="techniques"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Rocket className="w-4 h-4" />
            <span className="hidden sm:inline">التقنيات</span>
            <span className="sm:hidden">التقنيات</span>
          </TabsTrigger>
          <TabsTrigger
            value="planes"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Layers className="w-4 h-4" />
            <span className="hidden sm:inline">المستويات</span>
            <span className="sm:hidden">المستويات</span>
          </TabsTrigger>
          <TabsTrigger
            value="prep"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Compass className="w-4 h-4" />
            <span className="hidden sm:inline">الاستعداد</span>
            <span className="sm:hidden">الاستعداد</span>
          </TabsTrigger>
          <TabsTrigger
            value="faq"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <HelpCircle className="w-4 h-4" />
            <span className="hidden sm:inline">الأسئلة الشائعة</span>
            <span className="sm:hidden">الأسئلة</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="techniques" className="mt-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {ASTRAL_TECHNIQUES.map((tech, i) => (
              <TechniqueCard
                key={tech.id}
                data={tech}
                index={i}
                onClick={() => openTech(tech)}
              />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="planes" className="mt-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {ASTRAL_PLANES.map((plane, i) => (
              <PlaneCard key={plane.id} data={plane} index={i} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="prep" className="mt-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {ASTRAL_PREPARATION.map((prep, i) => (
              <PrepCard key={prep.id} data={prep} index={i} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="faq" className="mt-6">
          <FAQTab />
        </TabsContent>
      </Tabs>

      <TechniqueDialog data={selectedTechnique} open={techOpen} onOpenChange={setTechOpen} />

      <div className="mt-12 glass-card p-5 flex items-start gap-3 border-rose-500/20" >
        <Info className="w-5 h-5 text-rose-300 flex-shrink-0 mt-0.5" />
        <p className="text-xs text-gray-400 leading-relaxed">
          الإسقاط النجمي تجربة روحية عميقة تحتاج استعدادا وحماية. ليست لعبة ولا تجرّبها بدافع الفضول فقط. إن كنت تعاني من اضطراب نفسي أو صدمة غير معالجة استشر مختصا قبل البدء. الحبل الفضي يحفظ عودتك لكن الوعي والنية يحفظان سلامتك.
        </p>
      </div>
    </div>
  );
}

