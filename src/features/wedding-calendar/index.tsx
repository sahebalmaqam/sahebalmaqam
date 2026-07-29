'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import { CalendarDays, Heart, Sun, Moon, Shield, Activity, Circle } from 'lucide-react';
import { SectionHeader } from '@/shared/ui/section-header';
import { getSection } from '@/shared/lib/sections-data';
import {
  WEDDING_MONTHS,
  ZODIAC_COMPATIBILITY,
  WEDDING_TIPS,
  toArabicNumeral,
  type WeddingMonth,
  type ZodiacCompatibility,
} from '@/shared/lib/data/wedding-calendar-data';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/shared/ui/tabs';
import { Badge } from '@/shared/ui/badge';


const sectionMeta = getSection('weddingcalendar')!;

const ELEMENT_COLORS: Record<string, string> = {
  نار: '#ef4444',
  تراب: '#d97706',
  هواء: '#06b6d4',
  ماء: '#3b82f6',
};

const ELEMENT_ICONS: Record<string, React.ReactNode> = {
  نار: <Activity className="w-5 h-5" />,
  تراب: <Shield className="w-5 h-5" />,
  هواء: <Sun className="w-5 h-5" />,
  ماء: <Moon className="w-5 h-5" />,
};

function MonthCard({ month }: { month: WeddingMonth }) {
  const color = ELEMENT_COLORS[month.element] || '#e11d48';
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.4 }}
      className="glass-card p-5 text-start w-full relative overflow-hidden"
      
    >
      <div
        className="absolute -inset-1 -z-10 opacity-20 blur-2xl"
        style={{
          background: `radial-gradient(circle at var(--gradient-origin), ${color}, transparent 70%)`,
        }}
      />
      <div className="flex items-center gap-3 mb-3">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{
            background: `linear-gradient(135deg, ${color}, ${color}cc)`,
          }}
        >
          {ELEMENT_ICONS[month.element] || <CalendarDays className="w-5 h-5 text-white" />}
        </div>
        <div className="flex-1">
          <h3 className="text-base font-bold text-gold">{month.arabicName}</h3>
          <p className="text-[10px] text-gray-400">حاكم: {month.rulingPlanet} — عنصر: {month.element}</p>
        </div>
        <div className="text-center">
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-sm"
            style={{
              background: `conic-gradient(${color} ${month.overallScore * 3.6}deg, #1e1e2e ${month.overallScore * 3.6}deg)`,
            }}
          >
            <span className="bg-gray-900 w-10 h-10 rounded-full flex items-center justify-center">
              {toArabicNumeral(month.overallScore)}
            </span>
          </div>
          <p className="text-[9px] text-gray-400 mt-1">درجة</p>
        </div>
      </div>
      <p className="text-xs text-gray-300 leading-relaxed mb-3">{month.description}</p>
      <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-lg p-3 mb-3">
        <p className="text-[10px] text-emerald-300 font-bold mb-1.5 flex items-center gap-1">
          <Sun className="w-3 h-3" /> أفضل أيام الزواج
        </p>
        <ul className="space-y-1 text-xs text-gray-300">
          {month.bestDays.map((d) => (
            <li key={d.day} className="flex items-start gap-1.5">
              <span className="text-emerald-400 mt-1">◆</span>
              <span>اليوم {toArabicNumeral(d.day)} (درجة {toArabicNumeral(d.score)}) — {d.reason}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-3">
        <p className="text-[10px] text-red-300 font-bold mb-1.5">أيام يجب تجنبها</p>
        <ul className="space-y-1 text-xs text-gray-300">
          {month.avoidDays.map((d) => (
            <li key={d.day} className="flex items-start gap-1.5">
              <span className="text-red-400 mt-1">◆</span>
              <span>اليوم {toArabicNumeral(d.day)} — {d.reason}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-3 bg-purple-500/10 border border-purple-500/20 rounded-lg p-2.5">
        <p className="text-[10px] text-purple-300 font-bold mb-1">{month.loveEnergy}</p>
      </div>
    </motion.div>
  );
}

function WeddingMonthsTab() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      {WEDDING_MONTHS.map((month) => (
        <MonthCard key={month.id} month={month} />
      ))}
    </div>
  );
}

function CompatibilityCard({ pair }: { pair: ZodiacCompatibility }) {
  const scoreColor = pair.score >= 90 ? '#22c55e' : pair.score >= 80 ? '#f0c040' : pair.score >= 70 ? '#f97316' : '#ef4444';
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.4 }}
      className="glass-card p-5 text-start w-full relative overflow-hidden"
      
    >
      <div
        className="absolute -inset-1 -z-10 opacity-20 blur-2xl"
        style={{
          background: `radial-gradient(circle at var(--gradient-origin), ${scoreColor}, transparent 70%)`,
        }}
      />
      <div className="flex items-center gap-3 mb-3">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-rose-500 to-pink-600 flex items-center justify-center">
            <Heart className="w-4 h-4 text-white" />
          </div>
          <div>
            <h3 className="text-base font-bold text-gold">{pair.sign1} + {pair.sign2}</h3>
          </div>
        </div>
        <div className="me-auto text-center">
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-sm"
            style={{
              background: `conic-gradient(${scoreColor} ${pair.score * 3.6}deg, #1e1e2e ${pair.score * 3.6}deg)`,
            }}
          >
            <span className="bg-gray-900 w-10 h-10 rounded-full flex items-center justify-center">
              {toArabicNumeral(pair.score)}
            </span>
          </div>
          <p className="text-[9px] text-gray-400 mt-1">توافق</p>
        </div>
      </div>
      <p className="text-xs text-gray-300 leading-relaxed mb-3">{pair.marriagePotential}</p>
      <div className="space-y-2">
        <div>
          <p className="text-[10px] text-emerald-300 font-bold mb-1">نقاط القوة</p>
          <ul className="space-y-0.5 text-xs text-gray-300">
            {pair.strengths.map((s, i) => (
              <li key={i} className="flex items-start gap-1.5">
                <span className="text-emerald-400 mt-1">◆</span>
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-[10px] text-red-300 font-bold mb-1">التحديات</p>
          <ul className="space-y-0.5 text-xs text-gray-300">
            {pair.challenges.map((c, i) => (
              <li key={i} className="flex items-start gap-1.5">
                <span className="text-red-400 mt-1">◆</span>
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {pair.bestSeasons.map((season) => (
          <Badge key={season} className="bg-rose-500/20 text-rose-200 border border-rose-500/30 text-[10px]">
            {season}
          </Badge>
        ))}
      </div>
    </motion.div>
  );
}

function CompatibilityTab() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
      {ZODIAC_COMPATIBILITY.map((pair, idx) => (
        <CompatibilityCard key={idx} pair={pair} />
      ))}
    </div>
  );
}

function TipsTab() {
  const isRtl = true;

  return (
    <div className="space-y-3">
      {WEDDING_TIPS.map((tip, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, x: isRtl ? -10 : 10 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.3, delay: idx * 0.03 }}
          className="glass-card p-4 text-start relative overflow-hidden"
          
        >
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-rose-500 to-pink-600 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
              {toArabicNumeral(idx + 1)}
            </div>
            <p className="text-xs text-gray-200 leading-relaxed">{tip}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

export function WeddingCalendarSection() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8" >
      <SectionHeader section={sectionMeta}>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs">
          <span className="tag-chip flex items-center gap-1">
            <CalendarDays className="w-3 h-3 text-rose-300" /> أشهر الزواج
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Heart className="w-3 h-3 text-pink-300" /> توافق الأبراج
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Circle className="w-3 h-3 text-amber-300" /> نصائح الزواج
          </span>
        </div>
      </SectionHeader>

      <Tabs dir="rtl" defaultValue="months" className="w-full">
        <TabsList className="glass-card p-1.5 h-auto flex flex-wrap gap-1 w-full justify-center">
          <TabsTrigger
            value="months"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <CalendarDays className="w-4 h-4" />
            <span className="hidden sm:inline">أشهر الزواج</span>
            <span className="sm:hidden">الأشهر</span>
          </TabsTrigger>
          <TabsTrigger
            value="compatibility"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Heart className="w-4 h-4" />
            <span className="hidden sm:inline">توافق الأبراج</span>
            <span className="sm:hidden">التوافق</span>
          </TabsTrigger>
          <TabsTrigger
            value="tips"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Circle className="w-4 h-4" />
            <span className="hidden sm:inline">نصائح الزواج</span>
            <span className="sm:hidden">النصائح</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="months" className="mt-6">
          <WeddingMonthsTab />
        </TabsContent>
        <TabsContent value="compatibility" className="mt-6">
          <CompatibilityTab />
        </TabsContent>
        <TabsContent value="tips" className="mt-6">
          <TipsTab />
        </TabsContent>
      </Tabs>

      <div className="mt-10 text-center text-[11px] text-gray-500">
        عدد أشهر الزواج: {toArabicNumeral(WEDDING_MONTHS.length)} — توافقات: {toArabicNumeral(ZODIAC_COMPATIBILITY.length)} — نصائح: {toArabicNumeral(WEDDING_TIPS.length)}
      </div>
    </div>
  );
}

