'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import {
  Sun,
  Globe,
  Radio,
  CalendarDays,
  Zap,
  Circle,
  Shield,
  Activity,
} from 'lucide-react';
import { SectionHeader } from '@/shared/ui/section-header';
import { getSection } from '@/shared/lib/sections-data';
import {
  SOLAR_STORMS,
  COSMIC_RADIATIONS,
  EARTH_EFFECTS,
  COSMIC_EVENTS,
  EVENT_TYPES,
  toArabicNumeral,
  type SolarStorm,
  type EarthEffect,
} from '@/shared/lib/data/cosmic-pulses-data';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/shared/ui/tabs';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/shared/ui/dialog';
import { Badge } from '@/shared/ui/badge';

const sectionMeta = getSection('cosmicpulses')!;

/* ============================================================
   Solar Storm Card (Tab 1)
   ============================================================ */
function SolarStormCard({
  storm,
  onClick,
}: {
  storm: SolarStorm;
  onClick: () => void;
}) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.4 }}
      whileHover={{ y: -6 }}
      onClick={onClick}
      className="glass-card p-5 text-start w-full relative overflow-hidden"
      
    >
      <div
        className="absolute -inset-1 -z-10 opacity-0 hover:opacity-30 blur-2xl transition-opacity duration-500"
        style={{
          background: 'radial-gradient(circle at center, #fb923c, transparent 70%)',
        }}
      />
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center">
          <Sun className="w-5 h-5 text-white" />
        </div>
        <div className="flex-1">
          <h3 className="text-base font-bold text-gold">{storm.arabicName}</h3>
          <p className="text-[10px] text-gray-400">{storm.arabicCategory}</p>
        </div>
      </div>
      <p className="text-xs text-gray-300 line-clamp-3 leading-relaxed mb-3">
        {storm.description}
      </p>
      <div className="flex items-center justify-between text-[10px]">
        <span className="text-amber-300/80 flex items-center gap-1">
          <Zap className="w-3 h-3" />
          {storm.arabicIntensity}
        </span>
        <span className="text-purple-300">اضغط للتفاصيل</span>
      </div>
    </motion.button>
  );
}

function SolarStormDialog({ storm, onOpenChange }: { storm: SolarStorm | null; onOpenChange: (v: boolean) => void }) {
  return (
    <Dialog open={!!storm} onOpenChange={onOpenChange}>
      <DialogContent className="glass-card modal-scroll max-w-2xl max-h-[85vh] overflow-x-hidden overflow-y-auto" dir="rtl">
        {storm && (
          <>
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold text-gradient-gold text-start">
                {storm.arabicName}
              </DialogTitle>
              <DialogDescription className="text-start text-gold/80">
                {storm.name} — {storm.arabicCategory}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-5 text-start">
              <div className="flex items-center gap-2">
                <Badge className="bg-orange-500/20 text-orange-200 border border-orange-500/30">
                  شدّة {storm.arabicIntensity}
                </Badge>
              </div>
              <p className="text-sm text-gray-200 leading-relaxed">{storm.description}</p>

              <div>
                <h4 className="text-gold font-bold mb-2 flex items-center gap-1.5">
                  <Activity className="w-4 h-4" /> الآثار الفيزيائية
                </h4>
                <ul className="space-y-1.5 text-xs text-gray-300">
                  {storm.effects.map((e, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-orange-400 mt-1">◆</span>
                      <span>{e}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-gold font-bold mb-2 flex items-center gap-1.5">
                  <Sun className="w-4 h-4" /> التأثيرات على الإنسان
                </h4>
                <ul className="space-y-1.5 text-xs text-gray-300">
                  {storm.humanEffects.map((e, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-purple-400 mt-1">◆</span>
                      <span>{e}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-gold font-bold mb-2 flex items-center gap-1.5">
                  <Shield className="w-4 h-4" /> ممارسات الحماية والمواءمة
                </h4>
                <ul className="space-y-1.5 text-xs text-gray-300">
                  {storm.protection.map((e, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-emerald-400 mt-1">◆</span>
                      <span>{e}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

function SolarStormsTab() {
  const [selected, setSelected] = React.useState<SolarStorm | null>(null);
  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {SOLAR_STORMS.map((storm) => (
          <SolarStormCard key={storm.id} storm={storm} onClick={() => setSelected(storm)} />
        ))}
      </div>
      <SolarStormDialog storm={selected} onOpenChange={(v) => !v && setSelected(null)} />
    </div>
  );
}

/* ============================================================
   Cosmic Radiation Tab (Tab 2)
   ============================================================ */
function CosmicRadiationTab() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
      {COSMIC_RADIATIONS.map((rad, idx) => (
        <motion.div
          key={rad.id}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: idx * 0.1 }}
          className="glass-card p-5 text-start relative overflow-hidden"
          
        >
          <div
            className="absolute -inset-1 -z-10 opacity-20 blur-2xl"
            style={{
              background: 'radial-gradient(circle at var(--gradient-origin), #7c3aed, transparent 70%)',
            }}
          />
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-violet-700 flex items-center justify-center">
              <Radio className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-base font-bold text-gold">{rad.arabicName}</h3>
              <p className="text-[10px] text-gray-400">
                المصدر: {rad.arabicSource}
              </p>
            </div>
          </div>
          <p className="text-xs text-gray-300 leading-relaxed mb-4">{rad.description}</p>
          <div className="space-y-3">
            <div className="bg-purple-500/10 border border-purple-500/20 rounded-lg p-3">
              <p className="text-[10px] text-purple-300 font-bold mb-1">الأثر على الوعي</p>
              <p className="text-xs text-gray-200 leading-relaxed">{rad.consciousnessEffect}</p>
            </div>
            <div className="bg-orange-500/10 border border-orange-500/20 rounded-lg p-3">
              <p className="text-[10px] text-orange-300 font-bold mb-1">الأثر الجسدي</p>
              <p className="text-xs text-gray-200 leading-relaxed">{rad.physicalEffect}</p>
            </div>
            <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-lg p-3">
              <p className="text-[10px] text-emerald-300 font-bold mb-1">الممارسة الروحية</p>
              <p className="text-xs text-gray-200 leading-relaxed">{rad.spiritualPractice}</p>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

/* ============================================================
   Earth Effects Tab (Tab 3)
   ============================================================ */
function EarthEffectCard({ effect }: { effect: EarthEffect }) {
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
          background: 'radial-gradient(circle at var(--gradient-origin), #22c55e, transparent 70%)',
        }}
      />
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-700 flex items-center justify-center">
          <Globe className="w-5 h-5 text-white" />
        </div>
        <div className="flex-1">
          <h3 className="text-base font-bold text-gold">{effect.arabicName}</h3>
          <p className="text-[10px] text-gray-400">
            التردّد: {effect.arabicFrequency}
          </p>
        </div>
      </div>
      <p className="text-xs text-gray-300 leading-relaxed mb-4">{effect.description}</p>

      <div className="space-y-3">
        <div>
          <p className="text-[10px] text-emerald-300 font-bold mb-1.5">الآثار الطاقية</p>
          <ul className="space-y-1 text-xs text-gray-300">
            {effect.effects.map((e, i) => (
              <li key={i} className="flex items-start gap-1.5">
                <span className="text-emerald-400 mt-1">◆</span>
                <span>{e}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-[10px] text-orange-300 font-bold mb-1.5">الأعراض على الإنسان</p>
          <ul className="space-y-1 text-xs text-gray-300">
            {effect.symptoms.map((e, i) => (
              <li key={i} className="flex items-start gap-1.5">
                <span className="text-orange-400 mt-1">◆</span>
                <span>{e}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-[10px] text-purple-300 font-bold mb-1.5">المواءمة والتوازن</p>
          <ul className="space-y-1 text-xs text-gray-300">
            {effect.alignment.map((e, i) => (
              <li key={i} className="flex items-start gap-1.5">
                <span className="text-purple-400 mt-1">◆</span>
                <span>{e}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
}

function EarthEffectsTab() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
      {EARTH_EFFECTS.map((effect) => (
        <EarthEffectCard key={effect.id} effect={effect} />
      ))}
    </div>
  );
}

/* ============================================================
   Cosmic Calendar Tab (Tab 4)
   ============================================================ */
function CosmicCalendarTab() {
  const [filter, setFilter] = React.useState<string>('all');
  const filtered = filter === 'all' ? COSMIC_EVENTS : COSMIC_EVENTS.filter((e) => e.type === filter);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
        <button
          onClick={() => setFilter('all')}
          className={`px-4 py-1.5 rounded-full text-xs transition-all ${
            filter === 'all'
              ? 'btn-gradient-purple text-white'
              : 'glass-card text-gray-300 hover:text-gold'
          }`}
        >
          الكل
        </button>
        {EVENT_TYPES.map((t) => (
          <button
            key={t.id}
            onClick={() => setFilter(t.id)}
            className={`px-4 py-1.5 rounded-full text-xs transition-all flex items-center gap-1.5 ${
              filter === t.id
                ? 'btn-gradient-purple text-white'
                : 'glass-card text-gray-300 hover:text-gold'
            }`}
          >
            <span
              className="w-2 h-2 rounded-full"
              style={{ background: t.color }}
            />
            {t.arabicName}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((event, idx) => {
          const typeMeta = EVENT_TYPES.find((t) => t.id === event.type);
          return (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="glass-card p-5 text-start relative overflow-hidden"
              
            >
              <div
                className="absolute -inset-1 -z-10 opacity-20 blur-2xl"
                style={{
                  background: `radial-gradient(circle at var(--gradient-origin), ${typeMeta?.color || '#f0c040'}, transparent 70%)`,
                }}
              />
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="text-2xl font-bold text-gradient-gold mb-1">
                    {event.arabicDate}
                  </div>
                  <h3 className="text-base font-bold text-gold">{event.arabicTitle}</h3>
                  <p className="text-[10px] text-gray-400">{event.title}</p>
                </div>
                <span
                  className="px-2.5 py-1 rounded-full text-[10px] font-bold"
                  style={{
                    background: `${typeMeta?.color || '#f0c040'}20`,
                    color: typeMeta?.color || '#f0c040',
                    border: `1px solid ${typeMeta?.color || '#f0c040'}40`,
                  }}
                >
                  {event.arabicType}
                </span>
              </div>
              <p className="text-xs text-gray-300 leading-relaxed mb-3">{event.description}</p>
              <div className="bg-purple-500/10 border border-purple-500/20 rounded-lg p-3">
                <p className="text-[10px] text-purple-300 font-bold mb-1 flex items-center gap-1">
                  <Circle className="w-3 h-3" /> شدّة {event.arabicIntensity}
                </p>
                <p className="text-xs text-gray-200 leading-relaxed">
                  <span className="text-gold">الممارسة الموصى بها: </span>
                  {event.recommendedPractice}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-8 text-center">
        <p className="text-xs text-gray-400">
          التقويم الكوني محدَّثٌ وفق الدورات الفلكية والشمسية. عد لتصفّحه دورياً لمتابعة الأبواب الطاقية القادمة.
        </p>
      </div>
    </div>
  );
}

/* ============================================================
   MAIN: CosmicPulsesSection
   ============================================================ */
export function CosmicPulsesSection() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8" >
      <SectionHeader section={sectionMeta}>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs">
          <span className="tag-chip flex items-center gap-1">
            <Sun className="w-3 h-3 text-orange-300" /> العواصف الشمسية
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Radio className="w-3 h-3 text-purple-300" /> الإشعاع الكوني
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Globe className="w-3 h-3 text-emerald-300" /> تأثير الأرض
          </span>
          <span className="tag-chip flex items-center gap-1">
            <CalendarDays className="w-3 h-3 text-amber-300" /> التقويم الكوني
          </span>
        </div>
      </SectionHeader>

      <Tabs dir="rtl" defaultValue="solar" className="w-full">
        <TabsList className="glass-card p-1.5 h-auto flex flex-wrap gap-1 w-full justify-center">
          <TabsTrigger
            value="solar"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Sun className="w-4 h-4" />
            <span className="hidden sm:inline">العواصف الشمسية</span>
            <span className="sm:hidden">الشمس</span>
          </TabsTrigger>
          <TabsTrigger
            value="radiation"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Radio className="w-4 h-4" />
            <span className="hidden sm:inline">الإشعاع الكوني</span>
            <span className="sm:hidden">الإشعاع</span>
          </TabsTrigger>
          <TabsTrigger
            value="earth"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Globe className="w-4 h-4" />
            <span className="hidden sm:inline">تأثير الأرض</span>
            <span className="sm:hidden">الأرض</span>
          </TabsTrigger>
          <TabsTrigger
            value="calendar"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <CalendarDays className="w-4 h-4" />
            <span className="hidden sm:inline">التقويم الكوني</span>
            <span className="sm:hidden">التقويم</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="solar" className="mt-6">
          <SolarStormsTab />
        </TabsContent>
        <TabsContent value="radiation" className="mt-6">
          <CosmicRadiationTab />
        </TabsContent>
        <TabsContent value="earth" className="mt-6">
          <EarthEffectsTab />
        </TabsContent>
        <TabsContent value="calendar" className="mt-6">
          <CosmicCalendarTab />
        </TabsContent>
      </Tabs>

      <div className="mt-10 text-center text-[11px] text-gray-500">
        عدد الأحداث الكونية المسجّلة: {toArabicNumeral(COSMIC_EVENTS.length)} حدث
      </div>
    </div>
  );
}

