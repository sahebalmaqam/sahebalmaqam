'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import { Clock, CalendarDays, Sun, Moon, Shield, Globe, Zap } from 'lucide-react';
import { SectionHeader } from '@/shared/ui/section-header';
import { getSection } from '@/shared/lib/sections-data';
import {
  TIME_GATES,
  TIME_PORTALS,
  TRANSIT_PRACTICES,
  TIME_GATE_DATES,
  toArabicNumeral,
  type TimeGate,
  type TimePortal,
  type TransitPractice,
  type TimeGateDate,
} from '@/shared/lib/data/time-gates-data';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/shared/ui/tabs';
import { Badge } from '@/shared/ui/badge';

const sectionMeta = getSection('timegates')!;

const GATE_ICONS: Record<string, React.ReactNode> = {
  'solar-eclipse': <Sun className="w-5 h-5" />,
  'lunar-eclipse': <Moon className="w-5 h-5" />,
  'summer-solstice': <Sun className="w-5 h-5" />,
  'winter-solstice': <Moon className="w-5 h-5" />,
  'spring-equinox': <Sun className="w-5 h-5" />,
  'autumn-equinox': <Sun className="w-5 h-5" />,
};

function TimeGateCard({ gate }: { gate: TimeGate }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="glass-card p-5 text-start relative overflow-hidden"
      
    >
      <div
        className="absolute -inset-1 -z-10 opacity-20 blur-2xl"
        style={{
          background: `radial-gradient(circle at var(--gradient-origin), ${gate.color}, transparent 70%)`,
        }}
      />
      <div className="flex items-center gap-3 mb-3">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{
            background: `linear-gradient(135deg, ${gate.color}, ${gate.color}cc)`,
          }}
        >
          {GATE_ICONS[gate.id] || <Clock className="w-5 h-5 text-white" />}
        </div>
        <div>
          <h3 className="text-base font-bold text-gold">{gate.arabicName}</h3>
          <p className="text-[10px] text-gray-400">{gate.astrologicalEvent}</p>
        </div>
      </div>

      <p className="text-xs text-gray-300 leading-relaxed mb-3">{gate.description}</p>

      <div className="space-y-3">
        <div className="bg-purple-500/10 border border-purple-500/20 rounded-lg p-2.5">
          <p className="text-[10px] text-purple-300 font-bold mb-1">الفرصة الروحية</p>
          <p className="text-xs text-gray-200">{gate.spiritualOpportunity}</p>
        </div>

        <div className="flex items-center gap-2 text-[11px] text-cyan-300">
          <Clock className="w-3 h-3" />
          <span>{gate.duration}</span>
        </div>

        <div>
          <p className="text-[10px] text-orange-300 font-bold mb-1.5">الممارسات</p>
          <ul className="space-y-1 text-xs text-gray-300">
            {gate.practices.map((p, i) => (
              <li key={i} className="flex items-start gap-1.5">
                <span className="text-orange-400 mt-1">◆</span>
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-amber-500/10 border border-amber-500/20 rounded-lg p-2.5">
          <p className="text-[10px] text-amber-300 font-bold mb-1 flex items-center gap-1">
            <Shield className="w-3 h-3" /> تحذير
          </p>
          <p className="text-xs text-gray-200">{gate.warning}</p>
        </div>
      </div>
    </motion.div>
  );
}

function TimePortalCard({ portal }: { portal: TimePortal }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="glass-card p-5 text-start relative overflow-hidden"
      
    >
      <div
        className="absolute -inset-1 -z-10 opacity-15 blur-2xl"
        style={{
          background: `radial-gradient(circle at var(--gradient-origin), #6366f1, transparent 70%)`,
        }}
      />
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-gradient-to-br from-indigo-500 to-cyan-500">
          <Globe className="w-5 h-5 text-white" />
        </div>
        <div>
          <h3 className="text-base font-bold text-gold">{portal.arabicName}</h3>
          <p className="text-[10px] text-gray-400">{portal.dimension}</p>
        </div>
      </div>

      <p className="text-xs text-gray-300 leading-relaxed mb-3">{portal.description}</p>

      <div className="space-y-3">
        <div className="bg-cyan-500/10 border border-cyan-500/20 rounded-lg p-2.5">
          <p className="text-[10px] text-cyan-300 font-bold mb-1">طريقة الوصول</p>
          <p className="text-xs text-gray-200">{portal.accessMethod}</p>
        </div>

        <div>
          <p className="text-[10px] text-purple-300 font-bold mb-1.5">التجارب</p>
          <ul className="space-y-1 text-xs text-gray-300">
            {portal.experiences.map((e, i) => (
              <li key={i} className="flex items-start gap-1.5">
                <span className="text-purple-400 mt-1">◆</span>
                <span>{e}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-[10px] text-emerald-300 font-bold mb-1.5">التحضير</p>
          <ul className="space-y-1 text-xs text-gray-300">
            {portal.preparation.map((p, i) => (
              <li key={i} className="flex items-start gap-1.5">
                <span className="text-emerald-400 mt-1">◆</span>
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
}

function TransitPracticeCard({ practice }: { practice: TransitPractice }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="glass-card p-5 text-start relative overflow-hidden"
      
    >
      <div
        className="absolute -inset-1 -z-10 opacity-15 blur-2xl"
        style={{
          background: `radial-gradient(circle at var(--gradient-origin), #f0c040, transparent 70%)`,
        }}
      />
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-gradient-to-br from-amber-400 to-yellow-600">
          <Sun className="w-5 h-5 text-white" />
        </div>
        <div>
          <h3 className="text-base font-bold text-gold">{practice.arabicName}</h3>
          <p className="text-[10px] text-gray-400">{practice.bestTiming}</p>
        </div>
      </div>

      <p className="text-xs text-gray-300 leading-relaxed mb-3">{practice.description}</p>

      <div className="space-y-3">
        <div className="flex items-center gap-2 text-[11px] text-cyan-300">
          <Clock className="w-3 h-3" />
          <span>{practice.duration}</span>
        </div>

        <div>
          <p className="text-[10px] text-orange-300 font-bold mb-1.5">الخطوات</p>
          <ul className="space-y-1 text-xs text-gray-300">
            {practice.steps.map((s, i) => (
              <li key={i} className="flex items-start gap-1.5">
                <span className="w-5 h-5 rounded-full bg-amber-500/20 text-amber-300 text-[10px] flex items-center justify-center flex-shrink-0 mt-0.5">
                  {toArabicNumeral(i + 1)}
                </span>
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-[10px] text-emerald-300 font-bold mb-1.5">علامات النجاح</p>
          <ul className="space-y-1 text-xs text-gray-300">
            {practice.signsOfSuccess.map((s, i) => (
              <li key={i} className="flex items-start gap-1.5">
                <span className="text-emerald-400 mt-1">◆</span>
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
}

function TimeGateDateCard({ item }: { item: TimeGateDate }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="glass-card p-5 text-start relative overflow-hidden"
      
    >
      <div
        className="absolute -inset-1 -z-10 opacity-15 blur-2xl"
        style={{
          background: `radial-gradient(circle at var(--gradient-origin), #06b6d4, transparent 70%)`,
        }}
      />
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-gradient-to-br from-cyan-500 to-blue-600">
          <CalendarDays className="w-5 h-5 text-white" />
        </div>
        <div>
          <h3 className="text-base font-bold text-gold">{item.arabicEventName}</h3>
          <p className="text-[10px] text-gray-400">{item.arabicDate}</p>
        </div>
      </div>

      <div className="flex items-center gap-2 mb-2">
        <Badge className="bg-indigo-500/20 text-indigo-200 border border-indigo-500/30 text-[10px]">
          {item.arabicGateType}
        </Badge>
        <span className="text-[10px] text-gray-500">{item.eventName}</span>
      </div>

      <p className="text-xs text-gray-300 leading-relaxed mb-3">{item.description}</p>

      <div className="bg-purple-500/10 border border-purple-500/20 rounded-lg p-2.5">
        <p className="text-[10px] text-purple-300 font-bold mb-1 flex items-center gap-1">
          <Zap className="w-3 h-3" /> الأهمية
        </p>
        <p className="text-xs text-gray-200">{item.significance}</p>
      </div>
    </motion.div>
  );
}

function TimeGatesTab() {
  return (
    <div>
      <div className="text-center mb-6">
        <p className="text-sm text-gray-300 max-w-3xl mx-auto leading-relaxed">
          البوابات الزمنية هي لحظات فلكية استثنائية تفتح فيها نافذة بين العوالم،
          تسمح بعبور الطاقات وإعادة ضبط مسارات الحياة.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {TIME_GATES.map((gate) => (
          <TimeGateCard key={gate.id} gate={gate} />
        ))}
      </div>
    </div>
  );
}

function TimePortalsTab() {
  return (
    <div>
      <div className="text-center mb-6">
        <p className="text-sm text-gray-300 max-w-3xl mx-auto leading-relaxed">
          بوابات الأبعاد الزمنية تسمح بالسفر عبر طبقات الزمن المختلفة،
          من الحياة الماضية إلى الذات المستقبلية إلى سجلات الأكاشا.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {TIME_PORTALS.map((portal) => (
          <TimePortalCard key={portal.id} portal={portal} />
        ))}
      </div>
    </div>
  );
}

function TransitPracticesTab() {
  return (
    <div>
      <div className="text-center mb-6">
        <p className="text-sm text-gray-300 max-w-3xl mx-auto leading-relaxed">
          ممارسات متقدمة لعبور البوابات الزمنية بوعي وأمان،
          من تأمل السفر عبر الزمن إلى قراءة سجلات الأكاشا.
        </p>
      </div>
      <div className="space-y-5">
        {TRANSIT_PRACTICES.map((practice, _idx) => (
          <TransitPracticeCard key={practice.id} practice={practice} />
        ))}
      </div>
    </div>
  );
}

function TimeGateDatesTab() {
  return (
    <div>
      <div className="text-center mb-6">
        <p className="text-sm text-gray-300 max-w-3xl mx-auto leading-relaxed">
          التواريخ الكونية القادمة لأهم البوابات الزمنية الفلكية،
          خطط لطقوسك وممارساتك وفق هذه التواريخ.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {TIME_GATE_DATES.map((item) => (
          <TimeGateDateCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}

export function TimeGatesSection() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8" >
      <SectionHeader section={sectionMeta}>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs">
          <span className="tag-chip flex items-center gap-1">
            <Clock className="w-3 h-3 text-indigo-300" /> بوابات الأحداث
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Globe className="w-3 h-3 text-cyan-300" /> أبعاد زمنية
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Sun className="w-3 h-3 text-amber-300" /> ممارسات العبور
          </span>
          <span className="tag-chip flex items-center gap-1">
            <CalendarDays className="w-3 h-3 text-emerald-300" /> التواريخ
          </span>
        </div>
      </SectionHeader>

      <Tabs dir="rtl" defaultValue="gates" className="w-full">
        <TabsList className="glass-card p-1.5 h-auto flex flex-wrap gap-1 w-full justify-center">
          <TabsTrigger
            value="gates"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Clock className="w-4 h-4" />
            <span className="hidden sm:inline">البوابات الزمنية</span>
            <span className="sm:hidden">البوابات</span>
          </TabsTrigger>
          <TabsTrigger
            value="portals"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Globe className="w-4 h-4" />
            <span className="hidden sm:inline">الأبعاد الزمنية</span>
            <span className="sm:hidden">الأبعاد</span>
          </TabsTrigger>
          <TabsTrigger
            value="practices"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Sun className="w-4 h-4" />
            <span className="hidden sm:inline">ممارسات العبور</span>
            <span className="sm:hidden">الممارسات</span>
          </TabsTrigger>
          <TabsTrigger
            value="dates"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <CalendarDays className="w-4 h-4" />
            <span className="hidden sm:inline">تواريخ البوابات</span>
            <span className="sm:hidden">التواريخ</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="gates" className="mt-6">
          <TimeGatesTab />
        </TabsContent>
        <TabsContent value="portals" className="mt-6">
          <TimePortalsTab />
        </TabsContent>
        <TabsContent value="practices" className="mt-6">
          <TransitPracticesTab />
        </TabsContent>
        <TabsContent value="dates" className="mt-6">
          <TimeGateDatesTab />
        </TabsContent>
      </Tabs>

      <div className="mt-10 text-center text-[11px] text-gray-500 max-w-2xl mx-auto">
        الزمن ليس خطا مستقيما بل بوابة تفتح كلما اتسع وعيك،
        كل لحظة تحمل في طياتها كل الأزمنة.
      </div>
    </div>
  );
}

