'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import {
  Palette,
  Sun,
  Moon,
  Circle,
  Eye,
  Activity,
  Zap,
  Heart,
  Waves,
  Radio,
} from 'lucide-react';
import { SectionHeader } from '@/shared/ui/section-header';
import { getSection } from '@/shared/lib/sections-data';
import {
  SPECTRUM_BANDS,
  PERSONAL_SPECTRUMS,
  SPECTRUM_TECHNIQUES,
  toArabicNumeral,
  type SpectrumBand,
  type PersonalSpectrum,
} from '@/shared/lib/data/human-spectrum-data';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/shared/ui/tabs';
import { Badge } from '@/shared/ui/badge';

const sectionMeta = getSection('humanspectrum')!;

const BAND_ICONS: Record<string, React.ReactNode> = {
  infrared: <Sun className="w-5 h-5" />,
  microwave: <Heart className="w-5 h-5" />,
  radio: <Radio className="w-5 h-5" />,
  red: <Zap className="w-5 h-5" />,
  orange: <Sun className="w-5 h-5" />,
  yellow: <Circle className="w-5 h-5" />,
  green: <Heart className="w-5 h-5" />,
  blue: <Eye className="w-5 h-5" />,
  violet: <Moon className="w-5 h-5" />,
  ultraviolet: <Waves className="w-5 h-5" />,
};

function SpectrumBandCard({ band }: { band: SpectrumBand }) {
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
          background: `radial-gradient(circle at var(--gradient-origin), ${band.color}, transparent 70%)`,
        }}
      />
      <div className="flex items-center gap-3 mb-3">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center text-white"
          style={{
            background: `linear-gradient(135deg, ${band.color}, ${band.color}cc)`,
          }}
        >
          {BAND_ICONS[band.id] || <Activity className="w-5 h-5" />}
        </div>
        <div>
          <h3 className="text-base font-bold text-gold">{band.arabicName}</h3>
          <p className="text-[10px] text-gray-400">
            {band.frequency} | {band.wavelength}
          </p>
        </div>
      </div>

      <p className="text-xs text-gray-300 leading-relaxed mb-3">{band.description}</p>

      <div className="space-y-3">
        <div className="bg-purple-500/10 border border-purple-500/20 rounded-lg p-2.5">
          <p className="text-[10px] text-purple-300 font-bold mb-1">المعنى الروحي</p>
          <p className="text-xs text-gray-200">{band.spiritualMeaning}</p>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div className="bg-amber-500/10 border border-amber-500/20 rounded-lg p-2.5">
            <p className="text-[10px] text-amber-300 font-bold mb-1">الشاكرا</p>
            <p className="text-xs text-gray-200">{band.associatedChakra}</p>
          </div>
          <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-lg p-2.5">
            <p className="text-[10px] text-emerald-300 font-bold mb-1">المشاعر</p>
            <p className="text-xs text-gray-200">{band.associatedEmotion}</p>
          </div>
        </div>
        <div>
          <p className="text-[10px] text-orange-300 font-bold mb-1.5">طريقة الكشف</p>
          <p className="text-xs text-gray-300">{band.howToDetect}</p>
        </div>
        <div>
          <p className="text-[10px] text-emerald-300 font-bold mb-1.5">طرق التوازن</p>
          <ul className="space-y-1 text-xs text-gray-300">
            {band.howToBalance.map((b, i) => (
              <li key={i} className="flex items-start gap-1.5">
                <span className="text-emerald-400 mt-1">◆</span>
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
}

function SpectrumBandsTab() {
  return (
    <div>
      <div className="text-center mb-6">
        <p className="text-sm text-gray-300 max-w-3xl mx-auto leading-relaxed">
          كل خلية في جسدك تبث ترددا كهرومغناطيسيا. هذه الأطياف العشرة تشكل بصمتك الطاقية الفريدة. تعرف على ترددات جسدك الخفية.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {SPECTRUM_BANDS.map((band) => (
          <SpectrumBandCard key={band.id} band={band} />
        ))}
      </div>
    </div>
  );
}

function PersonalSpectrumCard({ spectrum }: { spectrum: PersonalSpectrum }) {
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
          background: `radial-gradient(circle at var(--gradient-origin), ${spectrum.dominantColor}, transparent 70%)`,
        }}
      />
      <div className="flex items-center gap-3 mb-3">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center text-white"
          style={{
            background: `linear-gradient(135deg, ${spectrum.dominantColor}, ${spectrum.dominantColor}cc)`,
          }}
        >
          <Palette className="w-5 h-5" />
        </div>
        <h3 className="text-base font-bold text-gold">{spectrum.arabicName}</h3>
      </div>

      <p className="text-xs text-gray-300 leading-relaxed mb-3">{spectrum.description}</p>

      <div className="space-y-3">
        <div>
          <p className="text-[10px] text-orange-300 font-bold mb-1.5">الصفات</p>
          <div className="flex flex-wrap gap-1.5">
            {spectrum.traits.map((t, i) => (
              <Badge
                key={i}
                className="text-[10px]"
                style={{
                  background: `${spectrum.dominantColor}20`,
                  borderColor: `${spectrum.dominantColor}40`,
                  color: '#e5e7eb',
                }}
              >
                {t}
              </Badge>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-lg p-2.5">
            <p className="text-[10px] text-emerald-300 font-bold mb-1.5">نقاط القوة</p>
            <ul className="space-y-1 text-xs text-gray-300">
              {spectrum.strengths.map((s, i) => (
                <li key={i} className="flex items-start gap-1.5">
                  <span className="text-emerald-400 mt-1">◆</span>
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-2.5">
            <p className="text-[10px] text-red-300 font-bold mb-1.5">التحديات</p>
            <ul className="space-y-1 text-xs text-gray-300">
              {spectrum.challenges.map((c, i) => (
                <li key={i} className="flex items-start gap-1.5">
                  <span className="text-red-400 mt-1">◆</span>
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="bg-purple-500/10 border border-purple-500/20 rounded-lg p-2.5">
          <p className="text-[10px] text-purple-300 font-bold mb-1.5">الأطياف المتوافقة</p>
          <div className="flex flex-wrap gap-1.5">
            {spectrum.compatibleSpectrums.map((cs, i) => (
              <Badge
                key={i}
                className="text-[10px] bg-purple-500/20 text-purple-200 border border-purple-500/30"
              >
                {cs}
              </Badge>
            ))}
          </div>
        </div>
        <div>
          <p className="text-[10px] text-amber-300 font-bold mb-1.5">نصائح حياتية</p>
          <ul className="space-y-1 text-xs text-gray-300">
            {spectrum.lifestyleTips.map((tip, i) => (
              <li key={i} className="flex items-start gap-1.5">
                <span className="text-amber-400 mt-1">◆</span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
}

function PersonalSpectrumsTab() {
  return (
    <div>
      <div className="text-center mb-6">
        <p className="text-sm text-gray-300 max-w-3xl mx-auto leading-relaxed">
          لكل إنسان بصمة طيفية فريدة. هذه الأنماط الشخصية تساعدك على فهم طيفك المهيمن وطرق توازنه وتطويره.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {PERSONAL_SPECTRUMS.map((spectrum) => (
          <PersonalSpectrumCard key={spectrum.id} spectrum={spectrum} />
        ))}
      </div>
    </div>
  );
}

function SpectrumTechniquesTab() {
  return (
    <div>
      <div className="text-center mb-6">
        <p className="text-sm text-gray-300 max-w-3xl mx-auto leading-relaxed">
          تقنيات عملية لتوازن وتنقية وتطوير أطيافك البشرية. مارسها بانضباط لتلاحظ تغير طيفك مع الوقت.
        </p>
      </div>
      <div className="space-y-4">
        {SPECTRUM_TECHNIQUES.map((technique, idx) => {
          const [title, ...bodyParts] = technique.split(':');
          const body = bodyParts.join(':');
          const colors = ['#a855f7', '#f97316', '#0ea5e9', '#22c55e', '#eab308', '#ec4899', '#06b6d4'];
          const accent = colors[idx % colors.length];
          return (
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
                  background: `radial-gradient(circle at var(--gradient-origin), ${accent}, transparent 70%)`,
                }}
              />
              <div className="flex items-start gap-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 text-white text-lg font-bold"
                  style={{
                    background: `linear-gradient(135deg, ${accent}, ${accent}cc)`,
                  }}
                >
                  {toArabicNumeral(idx + 1)}
                </div>
                <div className="flex-1">
                  <h3 className="text-sm font-bold text-gold mb-2">{title}</h3>
                  <p className="text-xs text-gray-300 leading-relaxed">{body.trim()}</p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

export function HumanSpectrumSection() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8" >
      <SectionHeader section={sectionMeta}>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs">
          <span className="tag-chip flex items-center gap-1">
            <Activity className="w-3 h-3 text-amber-300" /> أطياف الطاقة
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Palette className="w-3 h-3 text-purple-300" /> الأنماط الشخصية
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Zap className="w-3 h-3 text-emerald-300" /> تقنيات التوازن
          </span>
        </div>
      </SectionHeader>

      <Tabs dir="rtl" defaultValue="bands" className="w-full">
        <TabsList className="glass-card p-1.5 h-auto flex flex-wrap gap-1 w-full justify-center">
          <TabsTrigger
            value="bands"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Activity className="w-4 h-4" />
            <span className="hidden sm:inline">أطياف الطاقة</span>
            <span className="sm:hidden">الأطياف</span>
          </TabsTrigger>
          <TabsTrigger
            value="personal"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Palette className="w-4 h-4" />
            <span className="hidden sm:inline">الأنماط الشخصية</span>
            <span className="sm:hidden">الأنماط</span>
          </TabsTrigger>
          <TabsTrigger
            value="techniques"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Zap className="w-4 h-4" />
            <span className="hidden sm:inline">تقنيات التوازن</span>
            <span className="sm:hidden">التقنيات</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="bands" className="mt-6">
          <SpectrumBandsTab />
        </TabsContent>
        <TabsContent value="personal" className="mt-6">
          <PersonalSpectrumsTab />
        </TabsContent>
        <TabsContent value="techniques" className="mt-6">
          <SpectrumTechniquesTab />
        </TabsContent>
      </Tabs>

      <div className="mt-10 text-center text-[11px] text-gray-500 max-w-2xl mx-auto">
        الطيف البشري ليس مجرد ألوان تراها بل ترددات تحياها. كلما ارتفع ترددك اقتربت من نورك الحقيقي.
      </div>
    </div>
  );
}

