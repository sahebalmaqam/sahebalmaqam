'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Wind,
  Gem,
  Music,
  Heart,
  Droplet,
  Flame,
  Moon,
  Grid3x3,
  Leaf,
  TreePine,
  Shield,
  Wand2,
  CandlestickChart,
  BookOpen,
  Sun, Circle,
  Clock,
  Wrench,
  CheckCircle2,
  ChevronLeft,
  RefreshCw,
  Info,
} from 'lucide-react';
import { SectionHeader } from '@/shared/ui/section-header';
import { getSection } from '@/shared/lib/sections-data';
import {
  CLEANSING_TECHNIQUES,
  CLEANSING_ARTICLES,
  CLEANSING_TOOLS,
  RITUAL_TARGETS,
  getTechniqueById,
  type CleansingTechnique,
  type CleansingArticle,
  type CleansingTool,
} from '@/shared/lib/data/energy-cleansing-data';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/shared/ui/tabs';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/ui/select';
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

const sectionMeta = getSection('energycleansing')!;

/* Icon map */
const ICONS: Record<string, React.ReactNode> = {
  Wind: <Wind className="w-5 h-5" />,
  Gem: <Gem className="w-5 h-5" />,
  Music: <Music className="w-5 h-5" />,
  Heart: <Heart className="w-5 h-5" />,
  Droplet: <Droplet className="w-5 h-5" />,
  Flame: <Flame className="w-5 h-5" />,
  Moon: <Moon className="w-5 h-5" />,
  Grid3x3: <Grid3x3 className="w-5 h-5" />,
  Leaf: <Leaf className="w-5 h-5" />,
  TreePine: <TreePine className="w-5 h-5" />,
  Shield: <Shield className="w-5 h-5" />,
  Wand2: <Wand2 className="w-5 h-5" />,
  CandlestickChart: <CandlestickChart className="w-5 h-5" />,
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
  data: CleansingTechnique;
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
          <Clock className="w-3 h-3" /> {data.duration}
        </span>
        <span className="flex items-center gap-1">
          <Wrench className="w-3 h-3" /> {data.tools.length} أدوات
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
  data: CleansingTechnique | null;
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
              {ICONS[data.icon] ?? <Circle className="w-7 h-7" />}
            </div>
            <div>
              <DialogTitle className="text-2xl text-gold">{data.name}</DialogTitle>
              <DialogDescription className="text-gray-400 text-sm">
                صعوبة: {data.difficulty} · المدة: {data.duration}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-4" >
          <div className="glass-card p-4">
            <p className="text-gray-300 leading-relaxed text-sm">{data.description}</p>
          </div>

          <div>
            <h4 className="text-gold font-semibold mb-3 text-sm flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" /> خطوات التطهير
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
                    {['1', '2', '3', '4', '5', '6', '7', '8'][i] ?? i + 1}
                  </span>
                  <span className="leading-relaxed pt-1">{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="grid md:grid-cols-2 gap-3">
            <div className="glass-card p-4 border-purple-500/20">
              <h4 className="text-purple-300 font-semibold mb-2 text-sm flex items-center gap-2">
                <Wrench className="w-4 h-4" /> الأدوات المطلوبة
              </h4>
              <ul className="space-y-1.5">
                {data.tools.map((tool, i) => (
                  <li key={i} className="text-xs text-gray-300 flex items-start gap-2">
                    <span className="text-purple-300 mt-0.5">◆</span>
                    <span>{tool}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="glass-card p-4 border-emerald-500/20">
              <h4 className="text-emerald-300 font-semibold mb-2 text-sm flex items-center gap-2">
                <Sun className="w-4 h-4" /> الأنسب لـ
              </h4>
              <div className="flex flex-wrap gap-2">
                {data.bestFor.map((b) => (
                  <span key={b} className="tag-chip text-xs">{b}</span>
                ))}
              </div>
              <div className="mt-3 flex items-center gap-2 text-xs text-gray-400">
                <Clock className="w-3.5 h-3.5" /> {data.duration}
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

/* ============================================================
   Article Card
   ============================================================ */
function ArticleCard({
  data,
  index,
  onClick,
}: {
  data: CleansingArticle;
  index: number;
  onClick: () => void;
}) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -4 }}
      onClick={onClick}
      className="group glass-card p-5 text-start w-full"
      
    >
      <Badge className="bg-purple-500/20 text-purple-200 border-purple-500/30 text-[10px] mb-3">
        {data.category}
      </Badge>
      <h3 className="text-lg font-bold text-gold mb-2 group-hover:text-yellow-300 transition-colors">
        {data.title}
      </h3>
      <p className="text-xs text-gray-400 leading-relaxed line-clamp-3">{data.excerpt}</p>
      <span className="inline-flex items-center gap-1 text-xs text-purple-300 mt-3 group-hover:gap-2 transition-all">
        اقرأ المزيد <ChevronLeft className="w-3 h-3 rtl:rotate-180" />
      </span>
    </motion.button>
  );
}

function ArticleDialog({
  data,
  open,
  onOpenChange,
}: {
  data: CleansingArticle | null;
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  if (!data) return null;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl bg-[#0f0f1a] border-purple-500/30 text-white modal-scroll max-h-[90vh] overflow-x-hidden overflow-y-auto">
        <DialogHeader>
          <Badge className="bg-purple-500/20 text-purple-200 border-purple-500/30 text-[10px] mb-2 w-fit">
            {data.category}
          </Badge>
          <DialogTitle className="text-2xl text-gold">{data.title}</DialogTitle>
          <DialogDescription className="text-gray-400 text-sm">{data.excerpt}</DialogDescription>
        </DialogHeader>
        <div className="space-y-3" >
          {data.content.map((para, i) => (
            <p key={i} className="text-sm text-gray-300 leading-relaxed">{para}</p>
          ))}
          <div className="glass-card p-4 border-yellow-500/20 mt-4">
            <h4 className="text-yellow-300 font-semibold mb-2 text-sm flex items-center gap-2">
              <Sun className="w-4 h-4" /> النقاط الأساسية
            </h4>
            <ul className="space-y-1.5">
              {data.keyPoints.map((p, i) => (
                <li key={i} className="text-xs text-gray-300 flex items-start gap-2">
                  <span className="text-yellow-300 mt-0.5">◆</span>
                  <span>{p}</span>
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
   Tool Card
   ============================================================ */
function ToolCard({ data, index }: { data: CleansingTool; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -4 }}
      className="group glass-card p-5 text-start"
      
    >
      <div className="flex items-start gap-3 mb-3">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center text-white flex-shrink-0"
          style={{
            background: `linear-gradient(135deg, ${data.color}40, ${data.color}20)`,
            boxShadow: `0 0 15px ${data.color}40`,
            border: `1px solid ${data.color}50`,
          }}
        >
          {ICONS[data.icon] ?? <Gem className="w-5 h-5" />}
        </div>
        <div>
          <h3 className="text-lg font-bold text-gold group-hover:text-yellow-300 transition-colors">
            {data.name}
          </h3>
          <span className="text-[11px] text-gray-500">{data.type}</span>
        </div>
      </div>
      <p className="text-xs text-gray-400 leading-relaxed mb-3">{data.description}</p>
      <div className="space-y-2">
        <h4 className="text-[11px] text-purple-300 font-semibold">الخصائص</h4>
        <div className="flex flex-wrap gap-1.5">
          {data.properties.map((p) => (
            <span key={p} className="tag-chip text-[10px] py-0.5 px-2">{p}</span>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-1 gap-2 mt-3">
        <div className="glass-card p-2.5 border-emerald-500/10">
          <span className="text-[10px] text-emerald-300 font-semibold block mb-1">طريقة الاستخدام</span>
          <p className="text-[11px] text-gray-400 leading-relaxed">{data.usage}</p>
        </div>
        <div className="glass-card p-2.5 border-yellow-500/10">
          <span className="text-[10px] text-yellow-300 font-semibold block mb-1">العناية</span>
          <p className="text-[11px] text-gray-400 leading-relaxed">{data.care}</p>
        </div>
      </div>
    </motion.div>
  );
}

/* ============================================================
   Interactive Ritual Tab
   ============================================================ */
function RitualTab() {
  const [targetId, setTargetId] = React.useState<string>('');
  const [techniqueId, setTechniqueId] = React.useState<string>('');
  const [generated, setGenerated] = React.useState(false);

  const target = RITUAL_TARGETS.find((t) => t.id === targetId);
  const technique = getTechniqueById(techniqueId);

  const generate = () => {
    if (!targetId || !techniqueId) {
      toast.error('اختر الهدف والتقنية أولا');
      return;
    }
    setGenerated(true);
    toast.success('تم بناء طقسك التطهيري');
  };

  const reset = () => {
    setTargetId('');
    setTechniqueId('');
    setGenerated(false);
  };

  return (
    <div className="space-y-5" >
      <div className="glass-card p-6 glow-border">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl btn-gradient-purple flex items-center justify-center">
            <Sun className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-gold">طقسك التطهيري المخصص</h3>
            <p className="text-xs text-gray-400">اختر ما تريد تطهيره والتقنية المناسبة لتحصل على دليلك خطوة بخطوة</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="text-xs text-purple-300 font-semibold block mb-2">ماذا تريد أن تطهر</label>
            <Select value={targetId} onValueChange={setTargetId}>
              <SelectTrigger className="glass-input text-start">
                <SelectValue placeholder="اختر الهدف من التطهير" />
              </SelectTrigger>
              <SelectContent className="bg-[#0f0f1a] border-purple-500/30" >
                {RITUAL_TARGETS.map((t) => (
                  <SelectItem key={t.id} value={t.id} className="text-white focus:bg-purple-500/20">
                    {t.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {target && (
              <p className="text-[11px] text-gray-500 mt-2 leading-relaxed">{target.description}</p>
            )}
          </div>

          <div>
            <label className="text-xs text-purple-300 font-semibold block mb-2">اختر التقنية</label>
            <Select
              value={techniqueId}
              onValueChange={setTechniqueId}
              disabled={!targetId}
            >
              <SelectTrigger className="glass-input text-start disabled:opacity-50">
                <SelectValue placeholder={targetId ? 'اختر التقنية' : 'اختر الهدف أولا'} />
              </SelectTrigger>
              <SelectContent className="bg-[#0f0f1a] border-purple-500/30" >
                {(target ? target.recommendedTechniques : []).map((id) => {
                  const t = getTechniqueById(id);
                  if (!t) return null;
                  return (
                    <SelectItem key={t.id} value={t.id} className="text-white focus:bg-purple-500/20">
                      {t.name} · {t.difficulty}
                    </SelectItem>
                  );
                })}
              </SelectContent>
            </Select>
            {technique && (
              <p className="text-[11px] text-gray-500 mt-2 leading-relaxed line-clamp-2">{technique.description}</p>
            )}
          </div>
        </div>

        <div className="flex gap-2 mt-4">
          <Button onClick={generate} className="btn-gradient-purple text-white flex-1" disabled={!targetId || !techniqueId}>
            <Sun className="w-4 h-4 ms-2" /> أنشئ الطقس
          </Button>
          <Button onClick={reset} variant="outline" className="border-purple-500/30 text-purple-200">
            <RefreshCw className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {generated && target && technique && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="glass-card p-6 glow-border"
          >
            <div className="flex items-center gap-3 mb-4 pb-4 border-b border-purple-500/20">
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center text-white"
                style={{
                  background: `linear-gradient(135deg, ${technique.color}50, ${technique.color}20)`,
                  boxShadow: `0 0 25px ${technique.color}50`,
                  border: `1px solid ${technique.color}60`,
                }}
              >
                {ICONS[technique.icon] ?? <Circle className="w-6 h-6" />}
              </div>
              <div>
                <h3 className="text-xl font-bold text-gold">
                  طقس تطهير {target.label} بـ {technique.name}
                </h3>
                <p className="text-xs text-gray-400">
                  المدة: {technique.duration} · الصعوبة: {technique.difficulty}
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4 mb-5">
              <div className="glass-card p-3 border-purple-500/10">
                <span className="text-[10px] text-purple-300 font-semibold block">النية</span>
                <p className="text-xs text-gray-300 mt-1 leading-relaxed">
                  أنوي تطهير {target.label} من كل طاقة لا تناسبه واستعادة نقائه الأصلي
                </p>
              </div>
              <div className="glass-card p-3 border-yellow-500/10">
                <span className="text-[10px] text-yellow-300 font-semibold block">التوقيت</span>
                <p className="text-xs text-gray-300 mt-1 leading-relaxed">
                  {technique.duration}
                </p>
              </div>
              <div className="glass-card p-3 border-emerald-500/10">
                <span className="text-[10px] text-emerald-300 font-semibold block">الخاتمة</span>
                <p className="text-xs text-gray-300 mt-1 leading-relaxed">
                  اشكر الطاقة واغلق الهالة بماء بارد
                </p>
              </div>
            </div>

            <h4 className="text-gold font-semibold mb-3 text-sm flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" /> الخطوات المخصصة
            </h4>
            <ol className="space-y-2.5">
              {technique.steps.map((step, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 text-sm text-gray-300 glass-card p-3"
                >
                  <span
                    className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold"
                    style={{
                      background: `${technique.color}30`,
                      color: technique.color,
                      border: `1px solid ${technique.color}50`,
                    }}
                  >
                    {['1', '2', '3', '4', '5', '6', '7', '8'][i] ?? i + 1}
                  </span>
                  <span className="leading-relaxed pt-1">{step}</span>
                </li>
              ))}
            </ol>

            <div className="glass-card p-4 border-yellow-500/20 mt-4">
              <h4 className="text-yellow-300 font-semibold mb-2 text-sm flex items-center gap-2">
                <Wrench className="w-4 h-4" /> الأدوات المطلوبة
              </h4>
              <div className="flex flex-wrap gap-2">
                {technique.tools.map((t) => (
                  <span key={t} className="tag-chip text-xs">{t}</span>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ============================================================
   Main Section
   ============================================================ */
export function EnergyCleansingSection() {
  const [selectedTechnique, setSelectedTechnique] = React.useState<CleansingTechnique | null>(null);
  const [techniqueOpen, setTechniqueOpen] = React.useState(false);
  const [selectedArticle, setSelectedArticle] = React.useState<CleansingArticle | null>(null);
  const [articleOpen, setArticleOpen] = React.useState(false);

  const openTechnique = (t: CleansingTechnique) => {
    setSelectedTechnique(t);
    setTechniqueOpen(true);
  };
  const openArticle = (a: CleansingArticle) => {
    setSelectedArticle(a);
    setArticleOpen(true);
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl" >
      <SectionHeader section={sectionMeta}>
        <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
          <span className="tag-chip flex items-center gap-1">
            <Wind className="w-3 h-3 text-emerald-300" /> 8 تقنيات
          </span>
          <span className="tag-chip flex items-center gap-1">
            <BookOpen className="w-3 h-3 text-purple-300" /> 6 مقالات
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Gem className="w-3 h-3 text-yellow-300" /> 8 أدوات
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Circle className="w-3 h-3 text-pink-300" /> طقس مخصص
          </span>
        </div>
      </SectionHeader>

      <Tabs dir="rtl" defaultValue="techniques" className="w-full">
        <TabsList className="glass-card p-1.5 h-auto flex flex-wrap gap-1 w-full justify-center">
          <TabsTrigger
            value="techniques"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Wind className="w-4 h-4" />
            <span className="hidden sm:inline">تقنيات التطهير</span>
            <span className="sm:hidden">التقنيات</span>
          </TabsTrigger>
          <TabsTrigger
            value="guide"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <BookOpen className="w-4 h-4" />
            <span className="hidden sm:inline">دليل التطهير</span>
            <span className="sm:hidden">الدليل</span>
          </TabsTrigger>
          <TabsTrigger
            value="ritual"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Sun className="w-4 h-4" />
            <span className="hidden sm:inline">طقس التطهير</span>
            <span className="sm:hidden">الطقس</span>
          </TabsTrigger>
          <TabsTrigger
            value="tools"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Gem className="w-4 h-4" />
            <span className="hidden sm:inline">الأدوات</span>
            <span className="sm:hidden">الأدوات</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="techniques" className="mt-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {CLEANSING_TECHNIQUES.map((tech, i) => (
              <TechniqueCard
                key={tech.id}
                data={tech}
                index={i}
                onClick={() => openTechnique(tech)}
              />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="guide" className="mt-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {CLEANSING_ARTICLES.map((article, i) => (
              <ArticleCard
                key={article.id}
                data={article}
                index={i}
                onClick={() => openArticle(article)}
              />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="ritual" className="mt-6">
          <RitualTab />
        </TabsContent>

        <TabsContent value="tools" className="mt-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CLEANSING_TOOLS.map((tool, i) => (
              <ToolCard key={tool.id} data={tool} index={i} />
            ))}
          </div>
        </TabsContent>
      </Tabs>

      <TechniqueDialog data={selectedTechnique} open={techniqueOpen} onOpenChange={setTechniqueOpen} />
      <ArticleDialog data={selectedArticle} open={articleOpen} onOpenChange={setArticleOpen} />

      <div className="mt-12 glass-card p-5 flex items-start gap-3" >
        <Info className="w-5 h-5 text-yellow-300 flex-shrink-0 mt-0.5" />
        <p className="text-xs text-gray-400 leading-relaxed">
          التطهير الطاقي ممارسة روحية داعمة للصحة النفسية والجسدية. إنه ليس بديلا عن الاستشارة الطبية أو النفسية المتخصصة. مارس باعتدال ونية صافية، وأوقف أي طقس يسبب لك انزعاجا.
        </p>
      </div>
    </div>
  );
}

