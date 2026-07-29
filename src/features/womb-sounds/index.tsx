'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import {
  Music,
  Volume2,
  Heart,
  Sun, Circle,
  Moon,
  Shield,
  Ear,
  Waves,
  Infinity,
  Timer,
  Brain,
  Activity,
  CircleDot,
} from 'lucide-react';
import { SectionHeader } from '@/shared/ui/section-header';
import { getSection } from '@/shared/lib/sections-data';
import {
  WOMB_FREQUENCIES,
  SOUND_THERAPIES,
  CYMATIC_PATTERNS,
  WOMB_AFFIRMATIONS,
  toArabicNumeral,
  type WombFrequency,
  type SoundTherapy,
  type CymaticPattern,
} from '@/shared/lib/data/womb-sounds-data';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/shared/ui/tabs';
import { Badge } from '@/shared/ui/badge';

const sectionMeta = getSection('wombsounds')!;

const FREQUENCY_COLORS: Record<string, string> = {
  'mothers-heartbeat': '#dc2626',
  'amniotic-resonance': '#06b6d4',
  'placenta-tones': '#fbbf24',
  'umbilical-chord': '#f97316',
  'uterine-rhythm': '#a855f7',
  'maternal-voice-filtered': '#0ea5e9',
  'fetal-brainwaves': '#6366f1',
  'contraction-wave': '#7c3aed',
  'twin-resonance': '#22c55e',
  'birth-cry-frequency': '#14b8a6',
};

function getFrequencyColor(id: string): string {
  return FREQUENCY_COLORS[id] || '#e11d48';
}

function WombFrequencyCard({ item }: { item: WombFrequency }) {
  const color = getFrequencyColor(item.id);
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
          <Music className="w-5 h-5 text-white" />
        </div>
        <div>
          <h3 className="text-base font-bold text-gold">{item.arabicName}</h3>
          <div className="flex items-center gap-2 mt-1">
            <Badge
              className="text-[10px]"
              style={{
                background: `${color}20`,
                color,
                borderColor: `${color}40`,
              }}
              variant="outline"
            >
              {toArabicNumeral(item.frequency)} هرتز
            </Badge>
            <span className="text-[10px] text-gray-400">{item.duration}</span>
          </div>
        </div>
      </div>

      <p className="text-xs text-gray-300 leading-relaxed mb-3">{item.description}</p>

      <div className="space-y-3">
        <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-lg p-2.5">
          <p className="text-[10px] text-emerald-300 font-bold mb-1 flex items-center gap-1">
            <Heart className="w-3 h-3" /> الاستخدام العلاجي
          </p>
          <p className="text-xs text-gray-200">{item.therapeuticUse}</p>
        </div>
        <div className="bg-amber-500/10 border border-amber-500/20 rounded-lg p-2.5">
          <p className="text-[10px] text-amber-300 font-bold mb-1 flex items-center gap-1">
            <Ear className="w-3 h-3" /> كيفية الاستماع
          </p>
          <p className="text-xs text-gray-200">{item.howToListen}</p>
        </div>
        <div className="bg-purple-500/10 border border-purple-500/20 rounded-lg p-3">
          <p className="text-[10px] text-purple-300 font-bold mb-1 flex items-center gap-1">
            <Brain className="w-3 h-3" /> الذاكرة المرتبطة
          </p>
          <p className="text-xs text-gray-300 italic">{item.associatedMemory}</p>
        </div>
      </div>
    </motion.div>
  );
}

function SoundTherapyCard({ item }: { item: SoundTherapy }) {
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
          background: `radial-gradient(circle at var(--gradient-origin), #e11d48, transparent 70%)`,
        }}
      />
      <div className="flex items-center gap-3 mb-3">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{
            background: `linear-gradient(135deg, #e11d48, #be123c)`,
          }}
        >
          <Activity className="w-5 h-5 text-white" />
        </div>
        <div>
          <h3 className="text-base font-bold text-gold">{item.arabicName}</h3>
          <div className="flex items-center gap-2 mt-1">
            <Badge
              className="text-[10px]"
              style={{
                background: '#e11d4820',
                color: '#e11d48',
                borderColor: '#e11d4840',
              }}
              variant="outline"
            >
              <Timer className="w-3 h-3 ms-1" />
              {item.duration}
            </Badge>
          </div>
        </div>
      </div>

      <p className="text-xs text-gray-300 leading-relaxed mb-3">{item.description}</p>

      <div className="flex flex-wrap gap-1.5 mb-3">
        {item.frequencies.map((freq) => (
          <Badge
            key={freq}
            className="text-[10px]"
            style={{
              background: '#a855f720',
              color: '#a855f7',
              borderColor: '#a855f740',
            }}
            variant="outline"
          >
            {toArabicNumeral(freq)} هرتز
          </Badge>
        ))}
      </div>

      <div className="space-y-3">
        <div>
          <p className="text-[10px] text-amber-300 font-bold mb-1.5 flex items-center gap-1">
            <Circle className="w-3 h-3" /> خطوات الجلسة
          </p>
          <ul className="space-y-1 text-xs text-gray-300">
            {item.procedure.map((step, i) => (
              <li key={i} className="flex items-start gap-1.5">
                <span className="text-amber-400 mt-1 flex-shrink-0">{toArabicNumeral(i + 1)}.</span>
                <span>{step}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-lg p-2.5">
          <p className="text-[10px] text-emerald-300 font-bold mb-1 flex items-center gap-1">
            <Sun className="w-3 h-3" /> الفوائد
          </p>
          <ul className="space-y-0.5 text-xs text-gray-200">
            {item.benefits.map((b, i) => (
              <li key={i} className="flex items-start gap-1.5">
                <span className="text-emerald-400">◆</span>
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-2.5">
          <p className="text-[10px] text-red-300 font-bold mb-1 flex items-center gap-1">
            <Shield className="w-3 h-3" /> موانع الاستخدام
          </p>
          <ul className="space-y-0.5 text-xs text-gray-300">
            {item.contraindications.map((c, i) => (
              <li key={i} className="flex items-start gap-1.5">
                <span className="text-red-400">◆</span>
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
}

function CymaticPatternCard({ item }: { item: CymaticPattern }) {
  const color = item.color;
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
          <CircleDot className="w-5 h-5 text-white" />
        </div>
        <div>
          <h3 className="text-base font-bold text-gold">{item.arabicName}</h3>
          <Badge
            className="text-[10px] mt-1"
            style={{
              background: `${color}20`,
              color,
              borderColor: `${color}40`,
            }}
            variant="outline"
          >
            {toArabicNumeral(item.frequency)} هرتز
          </Badge>
        </div>
      </div>

      <p className="text-xs text-gray-300 leading-relaxed mb-3">{item.description}</p>

      <div className="space-y-3">
        <div
          className="rounded-lg p-2.5 border"
          style={{
            background: `${color}10`,
            borderColor: `${color}30`,
          }}
        >
          <p className="text-[10px] font-bold mb-1" style={{ color }}>
            <Waves className="w-3 h-3 inline ms-1" />
            الشكل الهندسي
          </p>
          <p className="text-xs text-gray-200">{item.shapeDescription}</p>
        </div>
        <div className="bg-purple-500/10 border border-purple-500/20 rounded-lg p-2.5">
          <p className="text-[10px] text-purple-300 font-bold mb-1 flex items-center gap-1">
            <Infinity className="w-3 h-3" /> المعنى الروحي
          </p>
          <p className="text-xs text-gray-200">{item.spiritualMeaning}</p>
        </div>
        <div className="bg-amber-500/10 border border-amber-500/20 rounded-lg p-2.5">
          <p className="text-[10px] text-amber-300 font-bold mb-1 flex items-center gap-1">
            <Moon className="w-3 h-3" /> استخدامه في التأمل
          </p>
          <p className="text-xs text-gray-200">{item.meditationUse}</p>
        </div>
      </div>
    </motion.div>
  );
}

function WombFrequenciesTab() {
  return (
    <div>
      <div className="text-center mb-6">
        <p className="text-sm text-gray-300 max-w-3xl mx-auto leading-relaxed">
          الترددات الرحمية هي أول ذبذبات صوتية يختبرها الجنين في الرحم. كل تردد يحمل ذاكرة شفائية
          تعيد برمجة الجهاز العصبي على الأمان والحب البدائي.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {WOMB_FREQUENCIES.map((item) => (
          <WombFrequencyCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}

function SoundTherapiesTab() {
  return (
    <div>
      <div className="text-center mb-6">
        <p className="text-sm text-gray-300 max-w-3xl mx-auto leading-relaxed">
          بروتوكولات علاجية صوتية متكاملة تستخدم الترددات الرحمية لشفاء الصدمات المبكرة وإعادة
          الاتصال بذاكرة الرحم الأولى.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {SOUND_THERAPIES.map((item) => (
          <SoundTherapyCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}

function CymaticPatternsTab() {
  return (
    <div>
      <div className="text-center mb-6">
        <p className="text-sm text-gray-300 max-w-3xl mx-auto leading-relaxed">
          الأنماط السيماتيكية هي التجسيد البصري للترددات الرحمية. كل تردد يخلق شكلا هندسيا مقدسا
          يعكس النظام الخفي للكون.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {CYMATIC_PATTERNS.map((item) => (
          <CymaticPatternCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}

function WombAffirmationsTab() {
  return (
    <div>
      <div className="text-center mb-6">
        <p className="text-sm text-gray-300 max-w-3xl mx-auto leading-relaxed">
          تأكيدات رحمية تعيد كتابة الذاكرة الأولى وترمم العلاقة مع الحياة. كررها وأنت تستمع
          للترددات الرحمية لتعميق الأثر.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {WOMB_AFFIRMATIONS.map((affirmation, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: (idx % 10) * 0.05 }}
            className="glass-card p-4 text-center relative overflow-hidden group hover:border-rose-500/30 transition-colors"
            
          >
            <div
              className="absolute -inset-1 -z-10 opacity-10 blur-2xl group-hover:opacity-20 transition-opacity"
              style={{
                background: `radial-gradient(circle at center, #e11d48, transparent 70%)`,
              }}
            />
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-2"
              style={{
                background: `linear-gradient(135deg, #e11d4820, #be123c20)`,
              }}
            >
              <Circle className="w-3.5 h-3.5 text-rose-300" />
            </div>
            <p className="text-sm text-gray-200 leading-relaxed">&quot;{affirmation}&quot;</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export function WombSoundsSection() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8" >
      <SectionHeader section={sectionMeta}>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs">
          <span className="tag-chip flex items-center gap-1">
            <Volume2 className="w-3 h-3 text-rose-300" /> الترددات الرحمية
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Activity className="w-3 h-3 text-purple-300" /> العلاج الصوتي
          </span>
          <span className="tag-chip flex items-center gap-1">
            <CircleDot className="w-3 h-3 text-cyan-300" /> الأنماط السيماتيكية
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Circle className="w-3 h-3 text-amber-300" /> التأكيدات الرحمية
          </span>
        </div>
      </SectionHeader>

      <Tabs dir="rtl" defaultValue="frequencies" className="w-full">
        <TabsList className="glass-card p-1.5 h-auto flex flex-wrap gap-1 w-full justify-center">
          <TabsTrigger
            value="frequencies"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Volume2 className="w-4 h-4" />
            <span className="hidden sm:inline">الترددات الرحمية</span>
            <span className="sm:hidden">الترددات</span>
          </TabsTrigger>
          <TabsTrigger
            value="therapies"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Activity className="w-4 h-4" />
            <span className="hidden sm:inline">العلاج الصوتي</span>
            <span className="sm:hidden">العلاج</span>
          </TabsTrigger>
          <TabsTrigger
            value="cymatic"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <CircleDot className="w-4 h-4" />
            <span className="hidden sm:inline">الأنماط السيماتيكية</span>
            <span className="sm:hidden">السيماتيكية</span>
          </TabsTrigger>
          <TabsTrigger
            value="affirmations"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Sun className="w-4 h-4" />
            <span className="hidden sm:inline">التأكيدات الرحمية</span>
            <span className="sm:hidden">التأكيدات</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="frequencies" className="mt-6">
          <WombFrequenciesTab />
        </TabsContent>
        <TabsContent value="therapies" className="mt-6">
          <SoundTherapiesTab />
        </TabsContent>
        <TabsContent value="cymatic" className="mt-6">
          <CymaticPatternsTab />
        </TabsContent>
        <TabsContent value="affirmations" className="mt-6">
          <WombAffirmationsTab />
        </TabsContent>
      </Tabs>

      <div className="mt-10 text-center text-[11px] text-gray-500 max-w-2xl mx-auto">
        الرحم هو أول معبد سمعي للإنسان. الأصوات التي سمعتها هناك برمجت وجودك كله. استعد ذاكرة
        الأمان الأولى لتعيش في سلام مع ذاتك ومع الكون.
      </div>
    </div>
  );
}

