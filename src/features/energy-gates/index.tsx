'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import {
  Globe2,
  MapPin,
  Triangle,
  Compass,
  Sun,
  Map,
  Landmark,
  Mountain,
  Layers,
} from 'lucide-react';
import { SectionHeader } from '@/shared/ui/section-header';
import { getSection } from '@/shared/lib/sections-data';
import {
  LEY_LINES,
  SACRED_SITES,
  ENERGY_TRIANGLES,
  EARTH_VORTICES,
  ENERGY_GUIDE_STEPS,
  toArabicNumeral,
  type LeyLine,
  type SacredSite,
} from '@/shared/lib/data/energy-gates-data';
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

const sectionMeta = getSection('energygates')!;

/* ============================================================
   Ley Lines Tab (Tab 1)
   ============================================================ */
function LeyLineCard({ line }: { line: LeyLine }) {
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
          background: 'radial-gradient(circle at var(--gradient-origin), #2dd4bf, transparent 70%)',
        }}
      />
      <div className="flex items-center gap-3 mb-3">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-teal-500 to-cyan-700 flex items-center justify-center">
          <Layers className="w-6 h-6 text-white" />
        </div>
        <div className="flex-1">
          <h3 className="text-base font-bold text-gold">{line.arabicName}</h3>
          <p className="text-[10px] text-gray-400">
            {line.name} — {line.arabicRegion}
          </p>
        </div>
      </div>
      <p className="text-xs text-gray-300 leading-relaxed mb-3">{line.description}</p>

      <div className="space-y-3">
        <div>
          <p className="text-[10px] text-teal-300 font-bold mb-1.5">المواقع المقدّسة على الخط</p>
          <div className="flex items-center gap-1.5 flex-wrap">
            {line.arabicSacredSites.map((site, i) => (
              <span
                key={i}
                className="px-2 py-0.5 rounded-full text-[10px] bg-teal-500/15 text-teal-200 border border-teal-500/30"
              >
                {site}
              </span>
            ))}
          </div>
        </div>
        <div className="bg-purple-500/10 border border-purple-500/20 rounded-lg p-3">
          <p className="text-[10px] text-purple-300 font-bold mb-1 flex items-center gap-1">
            <Sun className="w-3 h-3" /> الأهمية الطاقية
          </p>
          <p className="text-xs text-gray-200 leading-relaxed">{line.significance}</p>
        </div>
      </div>
    </motion.div>
  );
}

function LeyLinesTab() {
  return (
    <div>
      <div className="text-center mb-6">
        <p className="text-sm text-gray-300">
          خطوطٌ طاقية خفيّة تربط بين الأماكن المقدّسة على وجه الأرض. اكتشف أكبر هذه الخطوط وأسرارها.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {LEY_LINES.map((line) => (
          <LeyLineCard key={line.id} line={line} />
        ))}
      </div>
    </div>
  );
}

/* ============================================================
   Sacred Sites Tab (Tab 2)
   ============================================================ */
function SacredSiteCard({
  site,
  onClick,
}: {
  site: SacredSite;
  onClick: () => void;
}) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      whileHover={{ y: -6 }}
      onClick={onClick}
      className="glass-card p-5 text-start w-full relative overflow-hidden"
      
    >
      <div
        className="absolute -inset-1 -z-10 opacity-0 hover:opacity-30 blur-2xl transition-opacity duration-500"
        style={{
          background: 'radial-gradient(circle at center, #f0c040, transparent 70%)',
        }}
      />
      <div className="flex items-center gap-3 mb-3">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-orange-700 flex items-center justify-center">
          <Landmark className="w-6 h-6 text-white" />
        </div>
        <div className="flex-1">
          <h3 className="text-base font-bold text-gold">{site.arabicName}</h3>
          <p className="text-[10px] text-gray-400 flex items-center gap-1">
            <MapPin className="w-3 h-3" />
            {site.arabicCountry} — {site.arabicAge}
          </p>
        </div>
      </div>
      <p className="text-xs text-gray-300 line-clamp-3 leading-relaxed mb-3">{site.description}</p>
      <div className="flex items-center justify-between text-[10px]">
        <span className="text-amber-300/80">{site.arabicType}</span>
        <span className="text-purple-300">اضغط للتفاصيل</span>
      </div>
    </motion.button>
  );
}

function SacredSiteDialog({ site, onOpenChange }: { site: SacredSite | null; onOpenChange: (v: boolean) => void }) {
  return (
    <Dialog open={!!site} onOpenChange={onOpenChange}>
      <DialogContent className="glass-card modal-scroll max-w-2xl max-h-[85vh] overflow-x-hidden overflow-y-auto" dir="rtl">
        {site && (
          <>
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold text-gradient-gold text-start">
                {site.arabicName}
              </DialogTitle>
              <DialogDescription className="text-start text-gold/80">
                {site.name} — {site.arabicCountry}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-5 text-start">
              <div className="flex items-center gap-2 flex-wrap">
                <Badge className="bg-amber-500/20 text-amber-200 border border-amber-500/30">
                  {site.arabicType}
                </Badge>
                <Badge className="bg-purple-500/20 text-purple-200 border border-purple-500/30">
                  العمر: {site.arabicAge}
                </Badge>
                <Badge className="bg-emerald-500/20 text-emerald-200 border border-emerald-500/30">
                  <MapPin className="w-3 h-3 ms-1" />
                  {site.coordinates}
                </Badge>
              </div>

              <p className="text-sm text-gray-200 leading-relaxed">{site.description}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="bg-orange-500/10 border border-orange-500/20 rounded-lg p-3">
                  <p className="text-[10px] text-orange-300 font-bold mb-1">نوع الطاقة</p>
                  <p className="text-xs text-gray-200">{site.arabicEnergyType}</p>
                </div>
                <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-lg p-3">
                  <p className="text-[10px] text-emerald-300 font-bold mb-1">الأهمية الطاقية</p>
                  <p className="text-xs text-gray-200 leading-relaxed">{site.significance}</p>
                </div>
              </div>

              <div>
                <h4 className="text-gold font-bold mb-2 flex items-center gap-1.5">
                  <Compass className="w-4 h-4" /> نصائح للزائر
                </h4>
                <ul className="space-y-1.5 text-xs text-gray-300">
                  {site.visitorTips.map((tip, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-amber-400 mt-1">◆</span>
                      <span>{tip}</span>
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

function SacredSitesTab() {
  const [selected, setSelected] = React.useState<SacredSite | null>(null);
  return (
    <div>
      <div className="text-center mb-6">
        <p className="text-sm text-gray-300">
          أماكنٌ تمتلك طاقةً مركّزة استثنائية، كانت عبر التاريخ مراكز للحجّ والتأمّل والاتصال الروحي.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {SACRED_SITES.map((site) => (
          <SacredSiteCard key={site.id} site={site} onClick={() => setSelected(site)} />
        ))}
      </div>
      <SacredSiteDialog site={selected} onOpenChange={(v) => !v && setSelected(null)} />
    </div>
  );
}

/* ============================================================
   Energy Triangles Tab (Tab 3)
   ============================================================ */
function TrianglesTab() {
  return (
    <div>
      <div className="text-center mb-6">
        <p className="text-sm text-gray-300">
          مثلّثاتٌ طاقية تربط ثلاث نقاطٍ مقدّسة، تشكّل حقولاً طاقية قوية فيما بينها.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
        {ENERGY_TRIANGLES.map((tri, idx) => (
          <motion.div
            key={tri.id}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.1 }}
            className="glass-card p-5 text-start relative overflow-hidden"
            
          >
            <div
              className="absolute -inset-1 -z-10 opacity-20 blur-2xl"
              style={{
                background: 'radial-gradient(circle at var(--gradient-origin), #a855f7, transparent 70%)',
              }}
            />
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-fuchsia-700 flex items-center justify-center">
                <Triangle className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-base font-bold text-gold">{tri.arabicName}</h3>
                <p className="text-[10px] text-gray-400">{tri.arabicType}</p>
              </div>
            </div>

            {/* Triangle visualization */}
            <div className="flex justify-center mb-4 mt-4">
              <svg viewBox="0 0 200 160" className="w-40 h-32">
                <defs>
                  <linearGradient id={`grad-${tri.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#a855f7" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#f0c040" stopOpacity="0.4" />
                  </linearGradient>
                </defs>
                <polygon
                  points="100,15 185,140 15,140"
                  fill="none"
                  stroke={`url(#grad-${tri.id})`}
                  strokeWidth="2"
                />
                {tri.arabicVertices.map((_, i) => {
                  const points = [
                    { x: 100, y: 15 },
                    { x: 185, y: 140 },
                    { x: 15, y: 140 },
                  ];
                  return (
                    <circle
                      key={i}
                      cx={points[i]!.x}
                      cy={points[i]!.y}
                      r="5"
                      fill="#f0c040"
                      opacity="0.9"
                    />
                  );
                })}
              </svg>
            </div>

            <div className="space-y-2 mb-3">
              {tri.arabicVertices.map((v, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 text-xs text-gray-200"
                >
                  <span className="w-5 h-5 rounded-full bg-purple-500/30 text-purple-200 flex items-center justify-center text-[10px] font-bold">
                    {toArabicNumeral(i + 1)}
                  </span>
                  {v}
                </div>
              ))}
            </div>

            <p className="text-xs text-gray-300 leading-relaxed mb-3">{tri.description}</p>
            <div className="bg-purple-500/10 border border-purple-500/20 rounded-lg p-3">
              <p className="text-[10px] text-purple-300 font-bold mb-1">الخاصية الطاقية</p>
              <p className="text-xs text-gray-200">{tri.arabicEnergyProperty}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Earth Vortices */}
      <div className="text-center mb-6">
        <h3 className="text-xl font-bold text-gradient-gold mb-2">دوّامات الأرض</h3>
        <p className="text-xs text-gray-400">نقاطٌ مركّزة تدور فيها الطاقة الأرضية</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {EARTH_VORTICES.map((v, idx) => (
          <motion.div
            key={v.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.05 }}
            className="glass-card p-4 text-start"
            
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-rose-500 to-purple-700 flex items-center justify-center mb-3">
              <Mountain className="w-5 h-5 text-white" />
            </div>
            <h4 className="text-sm font-bold text-gold mb-1">{v.arabicName}</h4>
            <p className="text-[10px] text-gray-400 mb-2">{v.arabicCountry}</p>
            <p className="text-[11px] text-gray-300 line-clamp-3 mb-2">{v.description}</p>
            <p className="text-[10px] text-purple-300">
              <span className="text-gray-500">جودة الطاقة: </span>
              {v.arabicEnergyQuality}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ============================================================
   Energy Map Tab (Tab 4)
   ============================================================ */
function EnergyMapTab() {
  const isRtl = typeof document !== 'undefined' && document.documentElement.dir === 'rtl';
  return (
    <div>
      <div className="text-center mb-6">
        <p className="text-sm text-gray-300">
          دليلٌ تفاعلي للعثور على الأماكن الطاقية قريباً منك وتطوير حساسيتك الطاقية خطوةً بخطوة.
        </p>
      </div>

      <div className="relative mb-8">
        <div className="glass-card p-6 relative overflow-hidden">
          <div
            className="absolute inset-0 opacity-20"
            style={{
              background: 'radial-gradient(circle at center, #2dd4bf, transparent 70%)',
            }}
          />
          <div className="relative text-center">
            <Map className="w-12 h-12 mx-auto text-teal-300 mb-3" />
            <h3 className="text-xl font-bold text-gradient-gold mb-2">خريطتك الطاقية الشخصية</h3>
            <p className="text-xs text-gray-300 max-w-2xl mx-auto leading-relaxed">
              الطاقة الأرضية ليست في الأماكن البعيدة وحدها، بل في كل مكانٍ حولك. تعلّم كيف تشعر بها وترسم خريطتك الخاصة.
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {ENERGY_GUIDE_STEPS.map((step, idx) => (
          <motion.div
            key={step.id}
            initial={{ opacity: 0, x: isRtl ? -20 : 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.08 }}
            className="glass-card p-5 text-start relative"
            
          >
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-teal-500 to-cyan-700 flex items-center justify-center text-white text-xl font-bold">
                  {toArabicNumeral(step.step)}
                </div>
                {idx < ENERGY_GUIDE_STEPS.length - 1 && (
                  <div className="w-0.5 h-8 bg-gradient-to-b from-teal-500/40 to-transparent mx-auto mt-2" />
                )}
              </div>
              <div className="flex-1">
                <h3 className="text-base font-bold text-gold mb-1">{step.arabicTitle}</h3>
                <p className="text-xs text-gray-300 leading-relaxed mb-2">{step.description}</p>
                <div className="bg-teal-500/10 border border-teal-500/20 rounded-lg p-3 mt-2">
                  <p className="text-[10px] text-teal-300 font-bold mb-1">نصيحة عملية</p>
                  <p className="text-xs text-gray-200">{step.arabicPracticalTip}</p>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-8 glass-card p-4 text-center">
        <Globe2 className="w-8 h-8 mx-auto text-purple-300 mb-2" />
        <p className="text-xs text-gray-300 leading-relaxed">
          تذكّر أن الأرض حيّةٌ تنبض. كل خطوةٍ حافيةٍ على عشبها هي حوارٌ صامت بينك وبينها. أصغِ لردّها.
        </p>
      </div>
    </div>
  );
}

/* ============================================================
   MAIN: EnergyGatesSection
   ============================================================ */
export function EnergyGatesSection() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8" >
      <SectionHeader section={sectionMeta}>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs">
          <span className="tag-chip flex items-center gap-1">
            <Layers className="w-3 h-3 text-teal-300" /> خطوط لي
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Landmark className="w-3 h-3 text-amber-300" /> الأماكن المقدّسة
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Triangle className="w-3 h-3 text-purple-300" /> المثلّثات الطاقية
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Map className="w-3 h-3 text-emerald-300" /> خريطة الطاقة
          </span>
        </div>
      </SectionHeader>

      <Tabs dir="rtl" defaultValue="ley" className="w-full">
        <TabsList className="glass-card p-1.5 h-auto flex flex-wrap gap-1 w-full justify-center">
          <TabsTrigger
            value="ley"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Layers className="w-4 h-4" />
            <span className="hidden sm:inline">خطوط لي</span>
            <span className="sm:hidden">لي</span>
          </TabsTrigger>
          <TabsTrigger
            value="sites"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Landmark className="w-4 h-4" />
            <span className="hidden sm:inline">الأماكن المقدّسة</span>
            <span className="sm:hidden">المواقع</span>
          </TabsTrigger>
          <TabsTrigger
            value="triangles"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Triangle className="w-4 h-4" />
            <span className="hidden sm:inline">المثلّثات الطاقية</span>
            <span className="sm:hidden">المثلّثات</span>
          </TabsTrigger>
          <TabsTrigger
            value="map"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Map className="w-4 h-4" />
            <span className="hidden sm:inline">خريطة الطاقة</span>
            <span className="sm:hidden">الخريطة</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="ley" className="mt-6">
          <LeyLinesTab />
        </TabsContent>
        <TabsContent value="sites" className="mt-6">
          <SacredSitesTab />
        </TabsContent>
        <TabsContent value="triangles" className="mt-6">
          <TrianglesTab />
        </TabsContent>
        <TabsContent value="map" className="mt-6">
          <EnergyMapTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}

