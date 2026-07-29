'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import {
  Clock,
  Calendar,
  AlertTriangle,
  Sun, Circle,
  BookOpen,
  Lightbulb,
  CheckCircle2,
  Calculator,
  Zap,
  ShieldAlert,
} from 'lucide-react';
import { SectionHeader } from '@/shared/ui/section-header';
import { getSection } from '@/shared/lib/sections-data';
import {
  ELECTIONAL_PRINCIPLES,
  ACTION_TYPES,
  PLANETARY_DAYS,
  PLANETARY_HOURS,
  TIMING_WARNINGS,
  toArabicNumeral,
  type ElectionalPrinciple,
  type ActionType,
  type TimingWarning,
} from '@/shared/lib/data/electional-data';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/shared/ui/tabs';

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

const sectionMeta = getSection('electional')!;

/* ============================================================
   Principle Card (Tab 1)
   ============================================================ */
function PrincipleCard({
  data,
  index,
  onClick,
}: {
  data: ElectionalPrinciple;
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
        <Sun className="w-5 h-5" style={{ color: data.color }} />
      </div>
      <h3 className="text-lg font-bold text-gold mb-2">{data.arabicName}</h3>
      <p className="text-xs text-gray-400 line-clamp-3 leading-relaxed">{data.description}</p>
    </motion.button>
  );
}

function PrincipleDialog({
  data,
  open,
  onOpenChange,
}: {
  data: ElectionalPrinciple | null;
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
            <h4 className="text-gold mb-2 text-sm font-bold flex items-center gap-2">
              <Lightbulb className="w-4 h-4" /> التطبيق
            </h4>
            <p className="text-gray-300 text-sm leading-relaxed">{data.application}</p>
          </div>
          <div className="glass-card p-4 border-e-2" style={{ borderColor: data.color }}>
            <h4 className="text-gold mb-2 text-sm font-bold">مثال</h4>
            <p className="text-gray-200 text-sm leading-relaxed">{data.example}</p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

/* ============================================================
   Electional Calculator (Tab 2)
   ============================================================ */
function ElectionalCalculator() {
  const [actionId, setActionId] = React.useState<string>('');
  const [date, setDate] = React.useState<string>('');
  const [result, setResult] = React.useState<{
    action: ActionType;
    rating: string;
    color: string;
    dayName: string;
    ratingNum: number;
  } | null>(null);

  const DAYS = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
  const PLANET_BY_DAY: Record<string, string> = {
    '0': 'الشمس',
    '1': 'القمر',
    '2': 'المريخ',
    '3': 'عطارد',
    '4': 'المشتري',
    '5': 'الزهرة',
    '6': 'زحل',
  };


  const calculate = () => {
    if (!actionId || !date) {
      toast.error('اختر نوع العمل والتاريخ');
      return;
    }
    const action = ACTION_TYPES.find((a) => a.id === actionId);
    if (!action) return;
    const d = new Date(date);
    const dayIdx = d.getDay();
    const dayName = DAYS[dayIdx]!;
    const planet = PLANET_BY_DAY[String(dayIdx)]!;

    let ratingNum = 50;
    const notes: string[] = [];

    if (action.bestDay.includes(dayName)) {
      ratingNum += 30;
      notes.push('التطابق مع اليوم المثالي');
    } else {
      ratingNum -= 10;
      notes.push('يوم غير مثالي للعمل');
    }

    const dayPlanetary = PLANETARY_DAYS.find((p) => p.arabicName === dayName);
    if (dayPlanetary) {
      const hasMatch = dayPlanetary.bestFor.some((b) =>
        action.arabicName.includes(b.split(' ')[0]!) || b.includes(action.arabicName.split(' ')[0]!)
      );
      if (hasMatch) {
        ratingNum += 15;
        notes.push('الطاقة الكوكبية مناسبة');
      }
    }

    const moonPhase = (d.getDate() <= 7) ? 'متزايد' : (d.getDate() <= 14) ? 'مكتمل' : (d.getDate() <= 21) ? 'متناقص' : 'جديد';
    if (action.id === 'business' || action.id === 'marriage' || action.id === 'study') {
      if (moonPhase === 'متزايد' || moonPhase === 'مكتمل') {
        ratingNum += 10;
        notes.push(`القمر ${moonPhase} مناسب`);
      } else {
        ratingNum -= 10;
        notes.push(`القمر ${moonPhase} غير مثالي`);
      }
    } else if (action.id === 'healing' || action.id === 'construction') {
      if (moonPhase === 'متناقص') {
        ratingNum += 10;
        notes.push('القمر المتناقص مناسب للتطهير');
      }
    }

    if (ratingNum > 100) ratingNum = 100;
    if (ratingNum < 0) ratingNum = 0;

    let rating = '';
    let color = '#22c55e';
    if (ratingNum >= 80) {
      rating = 'وقت ممتاز';
      color = '#22c55e';
    } else if (ratingNum >= 60) {
      rating = 'وقت جيد';
      color = '#f0c040';
    } else if (ratingNum >= 40) {
      rating = 'وقت متوسط';
      color = '#f97316';
    } else {
      rating = 'وقت غير مناسب';
      color = '#dc2626';
    }

    const finalRating = `${rating} - كوكب اليوم ${planet} - ${notes.join('، ')}`;
    setResult({ action, rating: finalRating, color, dayName, ratingNum });
    toast.success('تم حساب التقييم');
  };

  return (
    <div className="space-y-6" >
      <div className="glass-card p-4 text-sm text-gray-300 flex items-center gap-2">
        <Calculator className="w-5 h-5 text-purple-300 flex-shrink-0" />
        <p>
          اختر نوع العمل والتاريخ لتحصل على تقييم مدى ملاءمة الوقت. يستند التقييم إلى طاقة اليوم الكوكبي وطور القمر.
        </p>
      </div>

      <div className="glass-card p-6 space-y-4">
        <div>
          <label className="block text-gold text-sm font-bold mb-2">نوع العمل</label>
          <select
            value={actionId}
            onChange={(e) => setActionId(e.target.value)}
            className="w-full glass-input p-3 rounded-xl text-white"
            style={{ background: 'rgba(15,15,30,0.6)' }}
          >
            <option value="">اختر نوع العمل</option>
            {ACTION_TYPES.map((a) => (
              <option key={a.id} value={a.id} style={{ background: '#0f0f1a' }}>
                {a.arabicName}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-gold text-sm font-bold mb-2">التاريخ</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full glass-input p-3 rounded-xl text-white"
            style={{ background: 'rgba(15,15,30,0.6)' }}
          />
        </div>
        <Button
          onClick={calculate}
          disabled={!actionId || !date}
          className="btn-gradient-purple w-full py-3 disabled:opacity-40"
        >
          <Sun className="w-4 h-4 ms-2" />
          احسب التقييم
        </Button>
      </div>

      {result && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-6"
          style={{ borderColor: `${result.color}50` }}
        >
          <div className="text-center mb-4">
            <div
              className="w-20 h-20 rounded-full mx-auto mb-3 flex items-center justify-center text-3xl font-bold"
              style={{
                background: `linear-gradient(135deg, ${result.color}40, ${result.color}20)`,
                boxShadow: `0 0 30px ${result.color}40`,
                border: `2px solid ${result.color}`,
                color: result.color,
              }}
            >
              {toArabicNumeral(result.ratingNum)}
            </div>
            <h3 className="text-2xl font-bold text-gold mb-1">تقييم الوقت</h3>
            <p className="text-sm text-gray-400">لعمل {result.action.arabicName}</p>
          </div>
          <div
            className="rounded-xl p-4 mb-4"
            style={{ background: `${result.color}15`, border: `1px solid ${result.color}40` }}
          >
            <p className="text-gray-200 text-sm leading-relaxed text-center">{result.rating}</p>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            <div className="glass-card p-3">
              <p className="text-xs text-gray-400 mb-1">البرج المثالي</p>
              <p className="text-gold text-sm font-bold">{result.action.bestSign}</p>
            </div>
            <div className="glass-card p-3">
              <p className="text-xs text-gray-400 mb-1">الساعة المثالية</p>
              <p className="text-gold text-sm font-bold">{result.action.bestHour}</p>
            </div>
            <div className="glass-card p-3">
              <p className="text-xs text-gray-400 mb-1">المحاذير</p>
              <p className="text-red-300 text-sm">{result.action.avoid}</p>
            </div>
            <div className="glass-card p-3">
              <p className="text-xs text-gray-400 mb-1">يوم أسبوعك</p>
              <p className="text-gold text-sm font-bold">{result.dayName}</p>
            </div>
          </div>
        </motion.div>
      )}

      <div>
        <h3 className="text-lg font-bold text-gold mb-3">دليل أنواع الأعمال</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {ACTION_TYPES.map((a) => (
            <div key={a.id} className="glass-card p-3">
              <h4 className="text-gold text-sm font-bold mb-2">{a.arabicName}</h4>
              <p className="text-[11px] text-gray-400 mb-2">الأفضل - {a.bestDay}</p>
              <Badge
                className="text-[10px]"
                style={{
                  background: `${a.color}20`,
                  color: a.color,
                  border: `1px solid ${a.color}40`,
                }}
              >
                {a.bestHour}
              </Badge>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   Planetary Days Tab (Tab 3)
   ============================================================ */
function PlanetaryDaysTab() {
  return (
    <div className="space-y-6">
      <div className="glass-card p-4 text-sm text-gray-300 flex items-center gap-2">
        <Calendar className="w-5 h-5 text-purple-300 flex-shrink-0" />
        <p>
          كل يوم من أيام الأسبوع يحكمه كوكب. طاقة الكوكب تسري في اليوم. اختر اليوم المناسب لنوع عملك.
        </p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {PLANETARY_DAYS.map((day, idx) => (
          <motion.div
            key={day.id}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: '-30px' }}
            transition={{ duration: 0.4, delay: idx * 0.05 }}
            className="glass-card p-5 relative overflow-hidden"
            style={{ borderColor: `${day.color}30` }}
          >
            <div
              className="absolute -inset-1 -z-10 opacity-10 blur-2xl"
              style={{ background: `radial-gradient(circle at center, ${day.color}, transparent 70%)` }}
            />
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xl font-bold text-gold">{day.arabicName}</h3>
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center"
                style={{
                  background: `linear-gradient(135deg, ${day.color}40, ${day.color}20)`,
                  border: `1px solid ${day.color}50`,
                }}
              >
                <span style={{ color: day.color }} className="text-xs font-bold">
                  {day.englishName.slice(0, 3)}
                </span>
              </div>
            </div>
            <Badge
              className="mb-3 text-[11px]"
              style={{
                background: `${day.color}20`,
                color: day.color,
                border: `1px solid ${day.color}40`,
              }}
            >
              كوكب اليوم - {day.planet}
            </Badge>
            <div className="mb-3">
              <p className="text-[11px] text-gray-400 mb-1">الأفضل لـ</p>
              <ul className="space-y-1">
                {day.bestFor.slice(0, 4).map((b, i) => (
                  <li key={i} className="text-xs text-gray-300 flex items-start gap-1.5">
                    <span style={{ color: day.color }}>◆</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="border-t border-white/10 pt-2">
              <p className="text-[11px] text-red-300 mb-1">تجنب</p>
              <p className="text-xs text-gray-400">{day.avoid.join('، ')}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div>
        <h3 className="text-xl font-bold text-gold mb-4 flex items-center gap-2">
          <Clock className="w-5 h-5" /> الساعات الكوكبية
        </h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {PLANETARY_HOURS.map((h, i) => (
            <motion.div
              key={h.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.04 }}
              className="glass-card p-4"
              style={{ borderColor: `${h.color}30` }}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center mb-2"
                style={{ background: `${h.color}20`, border: `1px solid ${h.color}40` }}
              >
                <Zap className="w-4 h-4" style={{ color: h.color }} />
              </div>
              <h4 className="text-gold text-sm font-bold mb-1">{h.arabicName}</h4>
              <p className="text-[11px] text-gray-400 mb-2">{h.planet}</p>
              <ul className="space-y-1">
                {h.bestFor.map((b, j) => (
                  <li key={j} className="text-[11px] text-gray-300 flex items-start gap-1">
                    <span style={{ color: h.color }}>◆</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   Warnings Tab (Tab 4)
   ============================================================ */
function WarningsTab() {
  const [selected, setSelected] = React.useState<TimingWarning | null>(null);
  return (
    <div className="space-y-6">
      <div className="glass-card p-4 text-sm text-gray-300 flex items-center gap-2">
        <ShieldAlert className="w-5 h-5 text-red-300 flex-shrink-0" />
        <p>
          محاذير التوقيت فترات تستنفر فيها الحذر. تجنب البدء بأعمال جديدة. انتظر حتى يزول التحذير.
        </p>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        {TIMING_WARNINGS.map((w, i) => (
          <motion.button
            key={w.id}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: '-30px' }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            whileHover={{ y: -6, scale: 1.02 }}
            onClick={() => setSelected(w)}
            className="group glass-card p-5 text-start relative overflow-hidden w-full"
            
          >
            <div
              className="absolute -inset-1 -z-10 opacity-0 group-hover:opacity-30 blur-2xl transition-opacity duration-500"
              style={{
                background: `radial-gradient(circle at center, ${w.color}, transparent 70%)`,
              }}
            />
            <div className="flex items-start gap-3 mb-3">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{
                  background: `${w.color}20`,
                  border: `1px solid ${w.color}50`,
                }}
              >
                <AlertTriangle className="w-5 h-5" style={{ color: w.color }} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gold mb-1">{w.arabicName}</h3>
                <p className="text-[11px] text-gray-400">{w.duration}</p>
              </div>
            </div>
            <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed">{w.description}</p>
          </motion.button>
        ))}
      </div>

      <Dialog open={!!selected} onOpenChange={(v) => !v && setSelected(null)}>
        <DialogContent className="max-w-2xl bg-[#0f0f1a] border-purple-500/30 text-white modal-scroll max-h-[90vh] overflow-x-hidden overflow-y-auto">
          {selected && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl text-gold flex items-center gap-2">
                  <AlertTriangle className="w-6 h-6" style={{ color: selected.color }} />
                  {selected.arabicName}
                </DialogTitle>
                <DialogDescription className="text-gray-400">{selected.duration}</DialogDescription>
              </DialogHeader>
              <div className="space-y-4" >
                <div className="glass-card p-4">
                  <p className="text-gray-300 leading-relaxed text-sm">{selected.description}</p>
                </div>
                <div className="glass-card p-4">
                  <h4 className="text-gold mb-3 text-sm font-bold flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4" /> التأثيرات
                  </h4>
                  <ul className="space-y-2">
                    {selected.effects.map((s, i) => (
                      <li key={i} className="text-sm text-gray-300 flex items-start gap-2">
                        <span style={{ color: selected.color }}>◆</span>
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="glass-card p-4 border-e-2" style={{ borderColor: selected.color }}>
                  <h4 className="text-gold mb-3 text-sm font-bold flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" /> ماذا تفعل
                  </h4>
                  <ul className="space-y-2">
                    {selected.whatToDo.map((s, i) => (
                      <li key={i} className="text-sm text-gray-200 flex items-start gap-2">
                        <span style={{ color: selected.color }}>✦</span>
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

/* ============================================================
   Tab 1: Principles
   ============================================================ */
function PrinciplesTab() {
  const [selected, setSelected] = React.useState<ElectionalPrinciple | null>(null);
  return (
    <div className="space-y-6">
      <div className="glass-card p-4 text-sm text-gray-300 flex items-center gap-2">
        <BookOpen className="w-5 h-5 text-purple-300 flex-shrink-0" />
        <p>
          مبادئ التوقيت الفلكي خمسة. كل مبدأ عامل في نجاح عملك. اجمعها لتحصل على التوقيت المثالي.
        </p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {ELECTIONAL_PRINCIPLES.map((p, i) => (
          <PrincipleCard key={p.id} data={p} index={i} onClick={() => setSelected(p)} />
        ))}
      </div>
      <PrincipleDialog
        data={selected}
        open={!!selected}
        onOpenChange={(v) => !v && setSelected(null)}
      />
    </div>
  );
}

/* ============================================================
   MAIN: ElectionalSection
   ============================================================ */
export function ElectionalSection() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8" >
      <SectionHeader section={sectionMeta}>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs">
          <span className="tag-chip flex items-center gap-1">
            <Circle className="w-3 h-3 text-yellow-300" /> المبادئ
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Calculator className="w-3 h-3 text-cyan-300" /> حاسبة الوقت
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Calendar className="w-3 h-3 text-pink-300" /> أيام القوة
          </span>
          <span className="tag-chip flex items-center gap-1">
            <ShieldAlert className="w-3 h-3 text-red-300" /> المحاذير
          </span>
        </div>
      </SectionHeader>

      <Tabs dir="rtl" defaultValue="principles" className="w-full">
        <TabsList className="glass-card p-1.5 h-auto flex flex-wrap gap-1 w-full justify-center">
          <TabsTrigger
            value="principles"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <BookOpen className="w-4 h-4" />
            <span className="hidden sm:inline">المبادئ</span>
            <span className="sm:hidden">المبادئ</span>
          </TabsTrigger>
          <TabsTrigger
            value="calculator"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Calculator className="w-4 h-4" />
            <span className="hidden sm:inline">حاسبة الوقت المثالي</span>
            <span className="sm:hidden">الحاسبة</span>
          </TabsTrigger>
          <TabsTrigger
            value="days"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Calendar className="w-4 h-4" />
            <span className="hidden sm:inline">أيام القوة</span>
            <span className="sm:hidden">الأيام</span>
          </TabsTrigger>
          <TabsTrigger
            value="warnings"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <ShieldAlert className="w-4 h-4" />
            <span className="hidden sm:inline">محاذير التوقيت</span>
            <span className="sm:hidden">المحاذير</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="principles" className="mt-6">
          <PrinciplesTab />
        </TabsContent>
        <TabsContent value="calculator" className="mt-6">
          <ElectionalCalculator />
        </TabsContent>
        <TabsContent value="days" className="mt-6">
          <PlanetaryDaysTab />
        </TabsContent>
        <TabsContent value="warnings" className="mt-6">
          <WarningsTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}
