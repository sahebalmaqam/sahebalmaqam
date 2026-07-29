'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import {
  Heart,
  Brain,
  Activity,
  Moon,
  Sun,
  Scroll,
  Flame,
  Snowflake,
  Circle,
} from 'lucide-react';
import { SectionHeader } from '@/shared/ui/section-header';
import { getSection } from '@/shared/lib/sections-data';
import {
  PLANET_BODY_MAP,
  ZODIAC_BODY_MAP,
  BODY_SYSTEMS,
  HEALING_RITUALS,
  type PlanetBody,
  type ZodiacBody,
  type BodySystem,
} from '@/shared/lib/data/astral-body-data';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/shared/ui/tabs';


const sectionMeta = getSection('astralbody')!;

const PLANET_ICONS: Record<string, React.ReactNode> = {
  Sun: <Sun className="w-5 h-5" />,
  Moon: <Moon className="w-5 h-5" />,
  Mercury: <Brain className="w-5 h-5" />,
  Venus: <Heart className="w-5 h-5" />,
  Mars: <Flame className="w-5 h-5" />,
  Jupiter: <Sun className="w-5 h-5" />,
  Saturn: <Snowflake className="w-5 h-5" />,
};

const PLANET_COLORS: Record<string, string> = {
  Sun: '#f0c040',
  Moon: '#a855f7',
  Mercury: '#06b6d4',
  Venus: '#22c55e',
  Mars: '#dc2626',
  Jupiter: '#3b82f6',
  Saturn: '#475569',
};

function PlanetBodyCard({ item }: { item: PlanetBody }) {
  const color = PLANET_COLORS[item.planet] || '#a855f7';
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
          {PLANET_ICONS[item.planet] || <Moon className="w-5 h-5 text-white" />}
        </div>
        <div>
          <h3 className="text-base font-bold text-gold">{item.arabicPlanet}</h3>
          <p className="text-[10px] text-gray-400">{item.planet}</p>
        </div>
      </div>

      <div className="space-y-3">
        <div>
          <p className="text-[10px] text-emerald-300 font-bold mb-1.5">الأعضاء التي يحكمها</p>
          <ul className="space-y-1 text-xs text-gray-300">
            {item.rules.map((r, i) => (
              <li key={i} className="flex items-start gap-1.5">
                <span className="text-emerald-400 mt-1">◆</span>
                <span>{r}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-[10px] text-rose-300 font-bold mb-1.5">الأمراض المرتبطة</p>
          <ul className="space-y-1 text-xs text-gray-300">
            {item.diseases.map((d, i) => (
              <li key={i} className="flex items-start gap-1.5">
                <span className="text-rose-400 mt-1">◆</span>
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-[10px] text-sky-300 font-bold mb-1.5">نهج الشفاء</p>
          <ul className="space-y-1 text-xs text-gray-300">
            {item.healingApproach.map((h, i) => (
              <li key={i} className="flex items-start gap-1.5">
                <span className="text-sky-400 mt-1">◆</span>
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="grid grid-cols-3 gap-2">
          <div className="bg-amber-500/10 border border-amber-500/20 rounded-lg p-2">
            <p className="text-[9px] text-amber-300 font-bold">اللون</p>
            <p className="text-[10px] text-gray-200">{item.color}</p>
          </div>
          <div className="bg-purple-500/10 border border-purple-500/20 rounded-lg p-2">
            <p className="text-[9px] text-purple-300 font-bold">المعدن</p>
            <p className="text-[10px] text-gray-200">{item.metal}</p>
          </div>
          <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-lg p-2">
            <p className="text-[9px] text-emerald-300 font-bold">العشب</p>
            <p className="text-[10px] text-gray-200">{item.herb}</p>
          </div>
        </div>
        <div className="bg-gold/10 border border-gold/20 rounded-lg p-3">
          <p className="text-[10px] text-gold font-bold mb-1 flex items-center gap-1">
            <Sun className="w-3 h-3" /> تأكيد الشفاء
          </p>
          <p className="text-xs text-gold italic">«{item.affirmation}»</p>
        </div>
      </div>
    </motion.div>
  );
}

function ZodiacBodyCard({ item }: { item: ZodiacBody }) {
  const zodiacColors: Record<string, string> = {
    'الحمل': '#dc2626',
    'الثور': '#22c55e',
    'الجوزاء': '#eab308',
    'السرطان': '#a855f7',
    'الأسد': '#f0c040',
    'العذراء': '#10b981',
    'الميزان': '#06b6d4',
    'العقرب': '#7c3aed',
    'القوس': '#3b82f6',
    'الجدي': '#475569',
    'الدلو': '#0ea5e9',
    'الحوت': '#6366f1',
  };
  const color = zodiacColors[item.arabicSign] || '#a855f7';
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
          background: `radial-gradient(circle at var(--gradient-origin), ${color}, transparent 70%)`,
        }}
      />
      <div className="flex items-center gap-3 mb-3">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold"
          style={{
            background: `linear-gradient(135deg, ${color}, ${color}cc)`,
          }}
        >
          <Circle className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-base font-bold text-gold">{item.arabicSign}</h3>
          <p className="text-[10px] text-gray-400">{item.sign}</p>
        </div>
      </div>

      <div className="space-y-3">
        <div>
          <p className="text-[10px] text-emerald-300 font-bold mb-1.5">أجزاء الجسد</p>
          <ul className="space-y-1 text-xs text-gray-300">
            {item.rulesBodyParts.map((p, i) => (
              <li key={i} className="flex items-start gap-1.5">
                <span className="text-emerald-400 mt-1">◆</span>
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-[10px] text-amber-300 font-bold mb-1.5">نقاط الضعف</p>
          <ul className="space-y-1 text-xs text-gray-300">
            {item.weakAreas.map((w, i) => (
              <li key={i} className="flex items-start gap-1.5">
                <span className="text-amber-400 mt-1">◆</span>
                <span>{w}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-lg p-2.5">
          <p className="text-[9px] text-emerald-300 font-bold mb-1">نصيحة صحية</p>
          <p className="text-xs text-gray-200">{item.healthTip}</p>
        </div>
        <div className="bg-purple-500/10 border border-purple-500/20 rounded-lg p-2.5">
          <p className="text-[9px] text-purple-300 font-bold mb-1">التمارين</p>
          <p className="text-xs text-gray-200">{item.exerciseType}</p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {item.foodMedicine.map((f) => (
            <span key={f} className="text-[10px] text-gray-200 px-2 py-0.5 rounded bg-sky-500/10 border border-sky-500/20">
              {f}
            </span>
          ))}
        </div>
        <div className="bg-amber-500/10 border border-amber-500/20 rounded-lg p-2">
          <p className="text-[9px] text-amber-300 font-bold mb-1">العلاج بالألوان</p>
          <p className="text-[10px] text-gray-200">{item.colorTherapy}</p>
        </div>
      </div>
    </motion.div>
  );
}

function BodySystemCard({ item }: { item: BodySystem }) {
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
          background: 'radial-gradient(circle at var(--gradient-origin), #10b981, transparent 70%)',
        }}
      />
      <div className="flex items-center gap-3 mb-3">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{
            background: 'linear-gradient(135deg, #10b981, #10b981cc)',
          }}
        >
          <Activity className="w-5 h-5 text-white" />
        </div>
        <div>
          <h3 className="text-base font-bold text-gold">{item.arabicName}</h3>
          <p className="text-[10px] text-gray-400">{item.rulingPlanet} - {item.rulingSign}</p>
        </div>
      </div>

      <p className="text-xs text-gray-300 leading-relaxed mb-3">{item.description}</p>

      <div className="space-y-3">
        <div>
          <p className="text-[10px] text-rose-300 font-bold mb-1.5">المشكلات الشائعة</p>
          <ul className="space-y-1 text-xs text-gray-300">
            {item.commonIssues.map((c, i) => (
              <li key={i} className="flex items-start gap-1.5">
                <span className="text-rose-400 mt-1">◆</span>
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-[10px] text-emerald-300 font-bold mb-1.5">الشفاء الطاقي</p>
          <ul className="space-y-1 text-xs text-gray-300">
            {item.energyHealing.map((h, i) => (
              <li key={i} className="flex items-start gap-1.5">
                <span className="text-emerald-400 mt-1">◆</span>
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
}

function PlanetBodyMapTab() {
  return (
    <div>
      <div className="text-center mb-6">
        <p className="text-sm text-gray-300 max-w-3xl mx-auto leading-relaxed">
          كل كوكب في المجموعة الشمسية يحكم أعضاء محددة في الجسد البشري. فهم هذه العلاقة يساعد في تشخيص الأمراض واختيار طرق الشفاء المناسبة.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {PLANET_BODY_MAP.map((item) => (
          <PlanetBodyCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}

function ZodiacBodyMapTab() {
  return (
    <div>
      <div className="text-center mb-6">
        <p className="text-sm text-gray-300 max-w-3xl mx-auto leading-relaxed">
          كل برج من الأبراج الاثني عشر يحكم أجزاء محددة من الجسد ويكشف نقاط القوة والضعف الصحية.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {ZODIAC_BODY_MAP.map((item) => (
          <ZodiacBodyCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}

function BodySystemsTab() {
  return (
    <div>
      <div className="text-center mb-6">
        <p className="text-sm text-gray-300 max-w-3xl mx-auto leading-relaxed">
          الأنظمة الحيوية في الجسد البشري، كل نظام يحكمه كوكب وبرج، مع المشكلات الشائعة وطرق الشفاء الطاقي.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {BODY_SYSTEMS.map((item) => (
          <BodySystemCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}

function HealingRitualsTab() {
  return (
    <div>
      <div className="text-center mb-6">
        <p className="text-sm text-gray-300 max-w-3xl mx-auto leading-relaxed">
          طقوس شفاء قديمة تمارس في أيام وأوقات محددة لتنقية الجسد واستعادة التوازن الطاقي.
        </p>
      </div>
      <div className="space-y-4">
        {HEALING_RITUALS.map((ritual, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.05 }}
            className="glass-card p-5 text-start relative overflow-hidden"
            
          >
            <div
              className="absolute -inset-1 -z-10 opacity-15 blur-2xl"
              style={{
                background: 'radial-gradient(circle at var(--gradient-origin), #a855f7, transparent 70%)',
              }}
            />
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-purple-500 to-violet-700 flex items-center justify-center flex-shrink-0">
                <Scroll className="w-4 h-4 text-white" />
              </div>
              <p className="text-xs text-gray-300 leading-relaxed">{ritual}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export function AstralBodySection() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8" >
      <SectionHeader section={sectionMeta}>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs">
          <span className="tag-chip flex items-center gap-1">
            <Sun className="w-3 h-3 text-amber-300" /> الكواكب والجسد
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Circle className="w-3 h-3 text-emerald-300" /> الأبراج والأعضاء
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Activity className="w-3 h-3 text-cyan-300" /> الأنظمة الحيوية
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Scroll className="w-3 h-3 text-purple-300" /> طقوس الشفاء
          </span>
        </div>
      </SectionHeader>

      <Tabs dir="rtl" defaultValue="planets" className="w-full">
        <TabsList className="glass-card p-1.5 h-auto flex flex-wrap gap-1 w-full justify-center">
          <TabsTrigger
            value="planets"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Sun className="w-4 h-4" />
            <span className="hidden sm:inline">الكواكب والجسد</span>
            <span className="sm:hidden">الكواكب</span>
          </TabsTrigger>
          <TabsTrigger
            value="zodiac"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Circle className="w-4 h-4" />
            <span className="hidden sm:inline">الأبراج والأعضاء</span>
            <span className="sm:hidden">الأبراج</span>
          </TabsTrigger>
          <TabsTrigger
            value="systems"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Activity className="w-4 h-4" />
            <span className="hidden sm:inline">الأنظمة الحيوية</span>
            <span className="sm:hidden">الأنظمة</span>
          </TabsTrigger>
          <TabsTrigger
            value="rituals"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Scroll className="w-4 h-4" />
            <span className="hidden sm:inline">طقوس الشفاء</span>
            <span className="sm:hidden">الطقوس</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="planets" className="mt-6">
          <PlanetBodyMapTab />
        </TabsContent>
        <TabsContent value="zodiac" className="mt-6">
          <ZodiacBodyMapTab />
        </TabsContent>
        <TabsContent value="systems" className="mt-6">
          <BodySystemsTab />
        </TabsContent>
        <TabsContent value="rituals" className="mt-6">
          <HealingRitualsTab />
        </TabsContent>
      </Tabs>

      <div className="mt-10 text-center text-[11px] text-gray-500 max-w-2xl mx-auto">
        الجسد ليس مجرد مادة، بل هو مرآة للكواكب والأبراج والطاقات الكونية. عندما تفهم جسدك الفلكي، تفهم لغته الخفية.
      </div>
    </div>
  );
}

