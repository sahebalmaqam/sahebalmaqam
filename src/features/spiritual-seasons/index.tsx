'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sun,
  Moon,
  CalendarDays,
  Leaf,
  Wind,
  Snowflake,
  BookOpen,
  Wand2,
  Sunrise,
} from 'lucide-react';
import { SectionHeader } from '@/shared/ui/section-header';
import { getSection } from '@/shared/lib/sections-data';
import {
  SOLSTICES_EQUINOXES,
  MOON_PHASES,
  SPIRITUAL_MONTHS,
  SEASON_RITUALS,
  toArabicNumeral,
  type SolsticeEquinox,
  type MoonPhase,
  type SeasonRitual,
} from '@/shared/lib/data/spiritual-seasons-data';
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

const sectionMeta = getSection('spiritualseasons')!;

const SEASON_ICONS: Record<string, React.ReactNode> = {
  spring: <Leaf className="w-5 h-5" />,
  summer: <Sun className="w-5 h-5" />,
  autumn: <Wind className="w-5 h-5" />,
  winter: <Snowflake className="w-5 h-5" />,
};

/* ============================================================
   Solstices & Equinoxes Tab (Tab 1)
   ============================================================ */
function SolsticeCard({
  item,
  onClick,
}: {
  item: SolsticeEquinox;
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
          background: `radial-gradient(circle at center, ${item.colors[0]}, transparent 70%)`,
        }}
      />
      <div className="flex items-center gap-3 mb-3">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center"
          style={{
            background: `linear-gradient(135deg, ${item.colors[0]}, ${item.colors[1]})`,
          }}
        >
          {SEASON_ICONS[item.id.split('-')[0]!] || <Sun className="w-5 h-5 text-white" />}
        </div>
        <div className="flex-1">
          <h3 className="text-base font-bold text-gold">{item.arabicName}</h3>
          <p className="text-[10px] text-gray-400">
            {item.arabicDate} • {item.arabicTheme}
          </p>
        </div>
      </div>
      <p className="text-xs text-gray-300 line-clamp-3 leading-relaxed mb-3">{item.energyGate}</p>
      <div className="flex items-center gap-1.5 flex-wrap">
        {item.arabicColors.map((c, i) => (
          <span
            key={i}
            className="px-2 py-0.5 rounded-full text-[9px] font-bold"
            style={{
              background: `${item.colors[i]}30`,
              color: item.colors[i],
              border: `1px solid ${item.colors[i]}50`,
            }}
          >
            {c}
          </span>
        ))}
      </div>
    </motion.button>
  );
}

function SolsticeDialog({ item, onOpenChange }: { item: SolsticeEquinox | null; onOpenChange: (v: boolean) => void }) {
  return (
    <Dialog open={!!item} onOpenChange={onOpenChange}>
      <DialogContent className="glass-card modal-scroll max-w-2xl max-h-[85vh] overflow-x-hidden overflow-y-auto" dir="rtl">
        {item && (
          <>
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold text-gradient-gold text-start">
                {item.arabicName}
              </DialogTitle>
              <DialogDescription className="text-start text-gold/80">
                {item.englishName} — {item.arabicDate}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-5 text-start">
              <div className="bg-purple-500/10 border border-purple-500/20 rounded-lg p-3">
                <p className="text-[10px] text-purple-300 font-bold mb-1">البوابة الطاقية</p>
                <p className="text-xs text-gray-200 leading-relaxed">{item.energyGate}</p>
              </div>
              <p className="text-sm text-gray-200 leading-relaxed">{item.description}</p>
              <div>
                <h4 className="text-gold font-bold mb-2 flex items-center gap-1.5">
                  <Sun className="w-4 h-4" /> المعنى الروحي
                </h4>
                <p className="text-xs text-gray-300 leading-relaxed">{item.spiritualMeaning}</p>
              </div>
              <div>
                <h4 className="text-gold font-bold mb-2 flex items-center gap-1.5">
                  <Wand2 className="w-4 h-4" /> الممارسات المقدّسة
                </h4>
                <ul className="space-y-1.5 text-xs text-gray-300">
                  {item.practices.map((p, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-amber-400 mt-1">◆</span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[10px] text-gray-400">ألوان الموسم:</span>
                {item.arabicColors.map((c, i) => (
                  <span
                    key={i}
                    className="px-2 py-0.5 rounded-full text-[10px] font-bold"
                    style={{
                      background: `${item.colors[i]}30`,
                      color: item.colors[i],
                      border: `1px solid ${item.colors[i]}50`,
                    }}
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

function SolsticesTab() {
  const [selected, setSelected] = React.useState<SolsticeEquinox | null>(null);
  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {SOLSTICES_EQUINOXES.map((item) => (
          <SolsticeCard key={item.id} item={item} onClick={() => setSelected(item)} />
        ))}
      </div>
      <SolsticeDialog item={selected} onOpenChange={(v) => !v && setSelected(null)} />
    </div>
  );
}

/* ============================================================
   Moon Cycles Tab (Tab 2)
   ============================================================ */
function MoonPhaseCard({ phase }: { phase: MoonPhase }) {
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
          background: 'radial-gradient(circle at var(--gradient-origin), #a855f7, transparent 70%)',
        }}
      />
      <div className="flex items-center gap-3 mb-3">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-400 to-violet-700 flex items-center justify-center">
          <Moon className="w-6 h-6 text-white" />
        </div>
        <div className="flex-1">
          <h3 className="text-base font-bold text-gold">{phase.arabicName}</h3>
          <p className="text-[10px] text-gray-400">
            {phase.englishName} • {phase.arabicPhase}
          </p>
        </div>
      </div>
      <p className="text-xs text-purple-200 italic mb-3">طاقة المرحلة: {phase.energy}</p>
      <p className="text-xs text-gray-300 leading-relaxed mb-3">{phase.description}</p>

      <div className="space-y-3">
        <div>
          <p className="text-[10px] text-amber-300 font-bold mb-1.5">الطقوس المقترحة</p>
          <ul className="space-y-1 text-xs text-gray-300">
            {phase.rituals.map((r, i) => (
              <li key={i} className="flex items-start gap-1.5">
                <span className="text-amber-400 mt-1">◆</span>
                <span>{r}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-[10px] text-purple-300 font-bold mb-1.5">أفضل ما يمكنك فعله</p>
          <div className="flex items-center gap-1.5 flex-wrap">
            {phase.bestFor.map((b, i) => (
              <span
                key={i}
                className="px-2 py-0.5 rounded-full text-[10px] bg-purple-500/15 text-purple-200 border border-purple-500/30"
              >
                {b}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function MoonCyclesTab() {
  return (
    <div>
      <div className="text-center mb-6">
        <p className="text-sm text-gray-300">
          للقمر أطوارٌ ثمانية، كلٌّ منها يحمل طاقةً فريدة. تعلّم كيف توائم نواياك وممارساتك مع دورته الكاملة.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {MOON_PHASES.map((phase) => (
          <MoonPhaseCard key={phase.id} phase={phase} />
        ))}
      </div>
    </div>
  );
}

/* ============================================================
   Spiritual Calendar Tab (Tab 3)
   ============================================================ */
function SpiritualCalendarTab() {
  return (
    <div>
      <div className="text-center mb-6">
        <p className="text-sm text-gray-300">
          لكل شهرٍ في السنة طاقةٌ وموضوعٌ مركزي. اكتشف الخيط الروحي الذي يمرّ في شهور السنة الاثني عشر.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {SPIRITUAL_MONTHS.map((month, idx) => (
          <motion.div
            key={month.id}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.05 }}
            className="glass-card p-5 text-start relative overflow-hidden"
            
          >
            <div
              className="absolute -inset-1 -z-10 opacity-15 blur-2xl"
              style={{
                background: `radial-gradient(circle at var(--gradient-origin), ${month.id === 'dec' || month.id === 'jan' || month.id === 'nov' ? '#475569' : month.id === 'jun' || month.id === 'jul' || month.id === 'aug' ? '#f0c040' : '#22c55e'}, transparent 70%)`,
              }}
            />
            <div className="flex items-center justify-between mb-3">
              <div>
                <div className="text-3xl font-bold text-gradient-gold mb-1">
                  {toArabicNumeral(idx + 1)}
                </div>
                <h3 className="text-base font-bold text-gold">{month.arabicMonth}</h3>
                <p className="text-[10px] text-gray-400">{month.month}</p>
              </div>
              <CalendarDays className="w-8 h-8 text-purple-300/50" />
            </div>
            <p className="text-xs text-amber-200/80 font-bold mb-1.5">{month.arabicTheme}</p>
            <p className="text-[11px] text-purple-200 italic mb-2">{month.energy}</p>
            <p className="text-xs text-gray-300 leading-relaxed mb-3">{month.description}</p>

            <div className="space-y-2">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-[9px] text-gray-400">التركيز:</span>
                {month.focus.map((f, i) => (
                  <span
                    key={i}
                    className="px-1.5 py-0.5 rounded-full text-[9px] bg-purple-500/15 text-purple-200"
                  >
                    {f}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ============================================================
   Seasonal Rituals Tab (Tab 4)
   ============================================================ */
function RitualCard({ ritual }: { ritual: SeasonRitual }) {
  const [expanded, setExpanded] = React.useState(false);
  const icon = SEASON_ICONS[ritual.id];
  const colorMap: Record<string, string> = {
    spring: '#22c55e',
    summer: '#f0c040',
    autumn: '#92400e',
    winter: '#475569',
  };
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
          background: `radial-gradient(circle at var(--gradient-origin), ${colorMap[ritual.id]}, transparent 70%)`,
        }}
      />
      <div className="flex items-center gap-3 mb-3">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center text-white"
          style={{
            background: `linear-gradient(135deg, ${colorMap[ritual.id]}, ${colorMap[ritual.id]}cc)`,
          }}
        >
          {icon}
        </div>
        <div className="flex-1">
          <h3 className="text-base font-bold text-gold">{ritual.ritual}</h3>
          <p className="text-[10px] text-gray-400">
            {ritual.arabicSeason} • {ritual.arabicTheme}
          </p>
        </div>
      </div>
      <p className="text-xs text-gray-300 leading-relaxed mb-3">{ritual.description}</p>

      <div className="flex items-center gap-1.5 flex-wrap mb-3">
        <span className="text-[10px] text-gray-400">المكوّنات:</span>
        {ritual.arabicIngredients.map((ing, i) => (
          <span
            key={i}
            className="px-2 py-0.5 rounded-full text-[9px] bg-amber-500/15 text-amber-200 border border-amber-500/30"
          >
            {ing}
          </span>
        ))}
      </div>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="mt-3">
              <p className="text-[10px] text-purple-300 font-bold mb-2">خطوات الطقس</p>
              <ol className="space-y-2 text-xs text-gray-300">
                {ritual.steps.map((step, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span
                      className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold flex-shrink-0"
                      style={{
                        background: `${colorMap[ritual.id]}30`,
                        color: colorMap[ritual.id],
                        border: `1px solid ${colorMap[ritual.id]}50`,
                      }}
                    >
                      {toArabicNumeral(i + 1)}
                    </span>
                    <span className="pt-0.5">{step}</span>
                  </li>
                ))}
              </ol>
              <div className="mt-3 bg-purple-500/10 border border-purple-500/20 rounded-lg p-3">
                <p className="text-[10px] text-purple-300 font-bold mb-1">تأكيد الطقس</p>
                <p className="text-xs text-gold italic">«{ritual.affirmation}»</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setExpanded(!expanded)}
        className="mt-3 text-[11px] text-purple-300 hover:text-gold transition-colors flex items-center gap-1"
      >
        {expanded ? 'إخفاء الخطوات' : 'عرض خطوات الطقس'}
        <Sun className="w-3 h-3" />
      </button>
    </motion.div>
  );
}

function RitualsTab() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      {SEASON_RITUALS.map((ritual) => (
        <RitualCard key={ritual.id} ritual={ritual} />
      ))}
    </div>
  );
}

/* ============================================================
   MAIN: SpiritualSeasonsSection
   ============================================================ */
export function SpiritualSeasonsSection() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8" >
      <SectionHeader section={sectionMeta}>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs">
          <span className="tag-chip flex items-center gap-1">
            <Sunrise className="w-3 h-3 text-amber-300" /> الانقلابات والاعتدالات
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Moon className="w-3 h-3 text-purple-300" /> الدورات القمرية
          </span>
          <span className="tag-chip flex items-center gap-1">
            <CalendarDays className="w-3 h-3 text-emerald-300" /> التقويم الروحي
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Wand2 className="w-3 h-3 text-pink-300" /> طقوس المواسم
          </span>
        </div>
      </SectionHeader>

      <Tabs dir="rtl" defaultValue="solstices" className="w-full">
        <TabsList className="glass-card p-1.5 h-auto flex flex-wrap gap-1 w-full justify-center">
          <TabsTrigger
            value="solstices"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Sunrise className="w-4 h-4" />
            <span className="hidden sm:inline">الانقلابات والاعتدالات</span>
            <span className="sm:hidden">الانقلابات</span>
          </TabsTrigger>
          <TabsTrigger
            value="moons"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Moon className="w-4 h-4" />
            <span className="hidden sm:inline">الدورات القمرية</span>
            <span className="sm:hidden">القمر</span>
          </TabsTrigger>
          <TabsTrigger
            value="calendar"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <CalendarDays className="w-4 h-4" />
            <span className="hidden sm:inline">التقويم الروحي</span>
            <span className="sm:hidden">التقويم</span>
          </TabsTrigger>
          <TabsTrigger
            value="rituals"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Wand2 className="w-4 h-4" />
            <span className="hidden sm:inline">طقوس المواسم</span>
            <span className="sm:hidden">الطقوس</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="solstices" className="mt-6">
          <SolsticesTab />
        </TabsContent>
        <TabsContent value="moons" className="mt-6">
          <MoonCyclesTab />
        </TabsContent>
        <TabsContent value="calendar" className="mt-6">
          <SpiritualCalendarTab />
        </TabsContent>
        <TabsContent value="rituals" className="mt-6">
          <RitualsTab />
        </TabsContent>
      </Tabs>

      <div className="mt-10 text-center">
        <Badge className="bg-purple-500/20 text-purple-200 border border-purple-500/30 text-[10px]">
          <BookOpen className="w-3 h-3 ms-1" />
          موسمٌ واحدٌ يحمل بوابةً طاقية، اعبرها بوعي
        </Badge>
      </div>
    </div>
  );
}

