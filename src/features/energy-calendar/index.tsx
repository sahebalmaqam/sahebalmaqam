'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import {
  Calendar,
  Moon,
  Zap,
  ListChecks,
  Sun,
  Heart,
  Coins,
  Activity,
  Plane,
  Palette,
  Compass,
  CheckCircle2,
  Lightbulb,
} from 'lucide-react';
import { SectionHeader } from '@/shared/ui/section-header';
import { getSection } from '@/shared/lib/sections-data';
import {
  MOON_PHASES,
  DAILY_ENERGY_CALENDAR,
  POWER_DAYS,
  WEEKLY_PLANS,
  ENERGY_CALENDAR_FACTS,
  type PowerDay,
  type WeekPlanTemplate,
} from '@/shared/lib/data/energy-calendar-data';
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

const sectionMeta = getSection('energycalendar')!;

const ACTIVITY_ICONS: Record<PowerDay['activityType'], React.ReactNode> = {
  love: <Heart className="w-5 h-5" />,
  money: <Coins className="w-5 h-5" />,
  health: <Activity className="w-5 h-5" />,
  travel: <Plane className="w-5 h-5" />,
  spiritual: <Sun className="w-5 h-5" />,
  creativity: <Palette className="w-5 h-5" />,
};

const ACTIVITY_LABELS: Record<PowerDay['activityType'], string> = {
  love: 'الحب',
  money: 'المال',
  health: 'الصحة',
  travel: 'السفر',
  spiritual: 'الروحانية',
  creativity: 'الإبداع',
};

/* ============================================================
   Tab 1: Monthly Calendar
   ============================================================ */
function MonthlyCalendarTab() {
  const levelConfig = {
    strong: { label: 'قوية', color: '#22c55e', bg: 'bg-emerald-500/20', border: 'border-emerald-500/50' },
    medium: { label: 'متوسطة', color: '#f59e0b', bg: 'bg-amber-500/20', border: 'border-amber-500/50' },
    weak: { label: 'منخفضة', color: '#dc2626', bg: 'bg-rose-500/20', border: 'border-rose-500/50' },
  };

  return (
    <div className="space-y-6">
      <div className="glass-card p-4 text-sm text-gray-300 flex items-center gap-2" >
        <Calendar className="w-5 h-5 text-purple-300 flex-shrink-0" />
        <p>تقويم الشهر القمري ثلاثين يوما. كل يوم يحمل طاقة مختلفة وفق طور القمر. الألوان الثلاثة تشير لقوة الطاقة.</p>
      </div>

      {/* Legend */}
      <div className="glass-card p-4">
        <div className="grid grid-cols-3 gap-3" >
          {(['strong', 'medium', 'weak'] as const).map((lvl) => (
            <div key={lvl} className={cn('flex items-center gap-2 p-2 rounded-lg border', levelConfig[lvl].bg, levelConfig[lvl].border)}>
              <div className="w-3 h-3 rounded-full" style={{ background: levelConfig[lvl].color }} />
              <span className="text-xs text-gray-200">طاقة {levelConfig[lvl].label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="glass-card p-4">
        <div className="grid grid-cols-5 sm:grid-cols-6 md:grid-cols-10 gap-2" >
          {DAILY_ENERGY_CALENDAR.map((day, i) => (
            <motion.div
              key={day.day}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.01 }}
              className={cn(
                'aspect-square rounded-lg border p-1.5 flex flex-col items-center justify-center text-center relative overflow-hidden',
                levelConfig[day.energyLevel].bg,
                levelConfig[day.energyLevel].border
              )}
              title={`${day.moonPhase} - ${day.advice}`}
            >
              <span className="text-base leading-none">{day.moonPhaseIcon}</span>
              <span className="text-[10px] sm:text-xs text-gold font-bold mt-1">{day.arabicDay}</span>
              <span className="text-[8px] sm:text-[9px] text-gray-400 leading-tight mt-0.5 hidden sm:block">{day.mood}</span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Facts */}
      <div>
        <h2 className="text-2xl font-bold text-gold mb-4 flex items-center gap-2" >
          <Moon className="w-6 h-6" /> حقائق عن دورة القمر
        </h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {ENERGY_CALENDAR_FACTS.map((f, i) => (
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
   Tab 2: Moon Phases
   ============================================================ */
function MoonPhaseCard({ data, index, onClick }: { data: typeof MOON_PHASES[number]; index: number; onClick: () => void }) {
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
        style={{ background: `radial-gradient(circle at center, ${data.color}, transparent 70%)` }}
      />
      <div
        className="w-14 h-14 rounded-2xl flex items-center justify-center mb-3"
        style={{
          background: `linear-gradient(135deg, ${data.color}40, ${data.color}20)`,
          border: `1px solid ${data.color}50`,
          boxShadow: `0 0 20px ${data.color}40`,
        }}
      >
        <Moon className="w-6 h-6" style={{ color: data.color }} />
      </div>
      <h3 className="text-lg font-bold text-gold mb-1">{data.arabicName}</h3>
      <p className="text-xs text-purple-300 mb-2">{data.englishName} - {data.duration}</p>
      <p className="text-xs text-gray-400 line-clamp-3 leading-relaxed">{data.description}</p>
      <Badge className="mt-3 text-[10px]" style={{ background: `${data.color}20`, color: data.color, border: `1px solid ${data.color}40` }}>
        {data.energy.slice(0, 40)}...
      </Badge>
    </motion.button>
  );
}

function MoonPhaseDialog({ data, open, onOpenChange }: { data: typeof MOON_PHASES[number] | null; open: boolean; onOpenChange: (v: boolean) => void }) {
  if (!data) return null;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl bg-[#0f0f1a] border-purple-500/30 text-white modal-scroll max-h-[90vh] overflow-x-hidden overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl text-gold flex items-center gap-2">
            <Moon className="w-6 h-6" style={{ color: data.color }} />
            {data.arabicName}
          </DialogTitle>
          <DialogDescription className="text-gray-400">{data.englishName} - {data.duration}</DialogDescription>
        </DialogHeader>
        <div className="space-y-4" >
          <div className="glass-card p-4">
            <p className="text-gray-300 leading-relaxed text-sm">{data.description}</p>
          </div>
          <div className="glass-card p-4 border-e-2" style={{ borderColor: data.color }}>
            <h4 className="text-gold mb-2 text-sm font-bold">طاقته</h4>
            <p className="text-gray-200 text-sm leading-relaxed">{data.energy}</p>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="glass-card p-4">
              <h4 className="text-gold mb-3 text-sm font-bold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" /> الأفضل له
              </h4>
              <ul className="space-y-2">
                {data.bestFor.map((b, i) => (
                  <li key={i} className="text-xs text-gray-300 flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" style={{ color: data.color }} />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="glass-card p-4">
              <h4 className="text-gold mb-3 text-sm font-bold flex items-center gap-2">
                <Lightbulb className="w-4 h-4" /> تجنب
              </h4>
              <ul className="space-y-2">
                {data.avoid.map((a, i) => (
                  <li key={i} className="text-xs text-gray-300 flex items-start gap-2">
                    <span className="text-rose-400 mt-0.5">✕</span>
                    <span>{a}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="glass-card p-4">
            <h4 className="text-gold mb-3 text-sm font-bold flex items-center gap-2">
              <Sun className="w-4 h-4" /> الطقوس الموصى بها
            </h4>
            <ul className="space-y-2">
              {data.rituals.map((r, i) => (
                <li key={i} className="text-xs text-gray-300 flex items-start gap-2">
                  <span className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold" style={{ background: `${data.color}30`, color: data.color }}>
                    {['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'][i]}
                  </span>
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function MoonPhasesTab() {
  const [selected, setSelected] = React.useState<typeof MOON_PHASES[number] | null>(null);
  return (
    <div className="space-y-6">
      <div className="glass-card p-4 text-sm text-gray-300 flex items-center gap-2" >
        <Moon className="w-5 h-5 text-purple-300 flex-shrink-0" />
        <p>ثمانية أطوار قمرية. كل طور يحمل طاقة مختلفة وممارسات خاصة. اضغط على أي طور لرؤية التفاصيل الكاملة.</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {MOON_PHASES.map((p, i) => (
          <MoonPhaseCard key={p.id} data={p} index={i} onClick={() => setSelected(p)} />
        ))}
      </div>

      <MoonPhaseDialog data={selected} open={!!selected} onOpenChange={(v) => !v && setSelected(null)} />
    </div>
  );
}

/* ============================================================
   Tab 3: Power Days
   ============================================================ */
function PowerDayCard({ data, index }: { data: PowerDay; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="glass-card p-5 text-start relative overflow-hidden"
      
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
          <span style={{ color: data.color }}>{ACTIVITY_ICONS[data.activityType]}</span>
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-bold text-gold">{data.arabicDay}</h3>
          <p className="text-xs text-gray-400">{data.moonPhase}</p>
        </div>
        <Badge className="text-[10px]" style={{ background: `${data.color}20`, color: data.color, border: `1px solid ${data.color}40` }}>
          {ACTIVITY_LABELS[data.activityType]}
        </Badge>
      </div>
      <h4 className="text-sm font-bold text-purple-200 mb-2">{data.activity}</h4>
      <p className="text-xs text-gray-300 leading-relaxed mb-3">{data.reason}</p>
      <div className="glass-card p-3 bg-white/5 border-e-2" style={{ borderColor: data.color }}>
        <h4 className="text-xs text-gold mb-1 font-bold flex items-center gap-1">
          <Lightbulb className="w-3 h-3" /> التوصية
        </h4>
        <p className="text-xs text-gray-200 leading-relaxed">{data.recommendation}</p>
      </div>
    </motion.div>
  );
}

function PowerDaysTab() {
  return (
    <div className="space-y-6">
      <div className="glass-card p-4 text-sm text-gray-300 flex items-center gap-2" >
        <Zap className="w-5 h-5 text-yellow-300 flex-shrink-0" />
        <p>أفضل أيام الشهر القمري لكل نشاط. اختر اليوم المناسب لنشاطك واحصل على دعم طاقة القمر.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {POWER_DAYS.map((d, i) => (
          <PowerDayCard key={d.id} data={d} index={i} />
        ))}
      </div>
    </div>
  );
}

/* ============================================================
   Tab 4: Weekly Plan
   ============================================================ */
function WeeklyPlanCard({ plan, index, onClick }: { plan: WeekPlanTemplate; index: number; onClick: () => void }) {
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
        style={{ background: `radial-gradient(circle at center, ${plan.days[0]!.color}, transparent 70%)` }}
      />
      <div className="flex items-center gap-3 mb-3">
        <div
          className="w-14 h-14 rounded-2xl flex items-center justify-center"
          style={{
            background: `linear-gradient(135deg, ${plan.days[0]!.color}40, ${plan.days[0]!.color}20)`,
            border: `1px solid ${plan.days[0]!.color}50`,
            boxShadow: `0 0 20px ${plan.days[0]!.color}40`,
          }}
        >
          <Compass className="w-6 h-6" style={{ color: plan.days[0]!.color }} />
        </div>
        <h3 className="text-lg font-bold text-gold">{plan.arabicPhase}</h3>
      </div>
      <p className="text-xs text-gray-400 line-clamp-3 leading-relaxed mb-3">{plan.summary}</p>
      <div className="flex flex-wrap gap-1.5">
        {plan.days.slice(0, 4).map((d, i) => (
          <span key={i} className="text-[10px] py-1 px-2 rounded-lg" style={{ background: `${d.color}15`, color: d.color, border: `1px solid ${d.color}30` }}>
            {d.arabicDay}
          </span>
        ))}
      </div>
    </motion.button>
  );
}

function WeeklyPlanDialog({ plan, open, onOpenChange }: { plan: WeekPlanTemplate | null; open: boolean; onOpenChange: (v: boolean) => void }) {
  if (!plan) return null;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl bg-[#0f0f1a] border-purple-500/30 text-white modal-scroll max-h-[90vh] overflow-x-hidden overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl text-gold flex items-center gap-2">
            <Compass className="w-6 h-6" style={{ color: plan.days[0]!.color }} />
            {plan.arabicPhase}
          </DialogTitle>
          <DialogDescription className="text-gray-400">خطة سبعة أيام طاقية</DialogDescription>
        </DialogHeader>
        <div className="space-y-4" >
          <div className="glass-card p-4">
            <p className="text-gray-300 leading-relaxed text-sm">{plan.summary}</p>
          </div>
          <div className="space-y-3">
            {plan.days.map((d, i) => (
              <div key={i} className="glass-card p-4 border-e-2" style={{ borderColor: d.color }}>
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-gold font-bold text-sm flex items-center gap-2">
                    <span className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold" style={{ background: `${d.color}30`, color: d.color }}>
                      {['0', '1', '2', '3', '4', '5', '6'][i]}
                    </span>
                    {d.arabicDay}
                  </h4>
                  <Badge className="text-[10px]" style={{ background: `${d.color}20`, color: d.color, border: `1px solid ${d.color}40` }}>
                    {d.phase}
                  </Badge>
                </div>
                <p className="text-xs text-purple-200 mb-2 font-bold">{d.focus}</p>
                <ul className="space-y-1.5 mb-2">
                  {d.activities.map((a, j) => (
                    <li key={j} className="text-xs text-gray-300 flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" style={{ color: d.color }} />
                      <span>{a}</span>
                    </li>
                  ))}
                </ul>
                <div className="glass-card p-2 bg-white/5">
                  <p className="text-xs text-gold italic">«{d.intention}»</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function WeeklyPlanTab() {
  const [selected, setSelected] = React.useState<WeekPlanTemplate | null>(null);
  return (
    <div className="space-y-6">
      <div className="glass-card p-4 text-sm text-gray-300 flex items-center gap-2" >
        <ListChecks className="w-5 h-5 text-purple-300 flex-shrink-0" />
        <p>خطط أسبوعية جاهزة لكل طور قمري. اختر الخطة التي تناسب الطور الحالي واتبعها يوما بيوم.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        {WEEKLY_PLANS.map((p, i) => (
          <WeeklyPlanCard key={p.id} plan={p} index={i} onClick={() => setSelected(p)} />
        ))}
      </div>

      <WeeklyPlanDialog plan={selected} open={!!selected} onOpenChange={(v) => !v && setSelected(null)} />
    </div>
  );
}

/* ============================================================
   MAIN: EnergyCalendarSection
   ============================================================ */
export function EnergyCalendarSection() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8" >
      <SectionHeader section={sectionMeta}>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs">
          <span className="tag-chip flex items-center gap-1">
            <Calendar className="w-3 h-3 text-purple-300" /> تقويم الشهر
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Moon className="w-3 h-3 text-yellow-300" /> دورات القمر
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Zap className="w-3 h-3 text-emerald-300" /> أيام القوة
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Compass className="w-3 h-3 text-cyan-300" /> خطة الأسبوع
          </span>
        </div>
      </SectionHeader>

      <Tabs dir="rtl" defaultValue="month" className="w-full">
        <TabsList className="glass-card p-1.5 h-auto flex flex-wrap gap-1 w-full justify-center">
          <TabsTrigger value="month" className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple">
            <Calendar className="w-4 h-4" />
            <span className="hidden sm:inline">تقويم الشهر</span>
            <span className="sm:hidden">التقويم</span>
          </TabsTrigger>
          <TabsTrigger value="phases" className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple">
            <Moon className="w-4 h-4" />
            <span className="hidden sm:inline">دورات القمر</span>
            <span className="sm:hidden">الأطوار</span>
          </TabsTrigger>
          <TabsTrigger value="power" className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple">
            <Zap className="w-4 h-4" />
            <span className="hidden sm:inline">أيام القوة</span>
            <span className="sm:hidden">القوة</span>
          </TabsTrigger>
          <TabsTrigger value="plan" className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple">
            <Compass className="w-4 h-4" />
            <span className="hidden sm:inline">خطة الأسبوع</span>
            <span className="sm:hidden">الخطة</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="month" className="mt-6"><MonthlyCalendarTab /></TabsContent>
        <TabsContent value="phases" className="mt-6"><MoonPhasesTab /></TabsContent>
        <TabsContent value="power" className="mt-6"><PowerDaysTab /></TabsContent>
        <TabsContent value="plan" className="mt-6"><WeeklyPlanTab /></TabsContent>
      </Tabs>
    </div>
  );
}
