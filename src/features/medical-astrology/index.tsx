'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Heart,
  Activity,
  Sun,
  RefreshCw,
  Stethoscope,
  Palette,
  Leaf,
  Eye,
  Soup,
} from 'lucide-react';
import { SectionHeader } from '@/shared/ui/section-header';
import { getSection } from '@/shared/lib/sections-data';
import {
  ZODIAC_HEALTH,
  PLANET_HEALTH,
  COLOR_THERAPY,
  generateHealthReport,
  ZODIAC_ELEMENTS,
  type ZodiacHealth,
  type PlanetHealth,
  type ColorTherapy,
} from '@/shared/lib/data/medical-astrology-data';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/shared/ui/tabs';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/ui/select';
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
import { cn } from '@/shared/lib/utils';

const sectionMeta = getSection('medicalastrology')!;

/* ============================================================
   Zodiac Health Card (Tab 1)
   ============================================================ */
function ZodiacCard({
  zodiac,
  onClick,
}: {
  zodiac: ZodiacHealth;
  onClick: () => void;
}) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.4 }}
      whileHover={{ y: -6, scale: 1.02 }}
      onClick={onClick}
      className="group glass-card p-5 text-start relative overflow-hidden w-full"
      
    >
      <div
        className="absolute -inset-1 -z-10 opacity-0 group-hover:opacity-30 blur-2xl transition-opacity duration-500"
        style={{
          background: 'radial-gradient(circle at center, #8b5cf6, transparent 70%)',
        }}
      />
      <div className="flex items-start justify-between mb-3">
        <div className="w-14 h-14 rounded-2xl flex items-center justify-center font-bold text-3xl bg-gradient-to-br from-purple-600/30 to-amber-500/20 text-gold">
          {zodiac.symbol}
        </div>
        <Badge className="bg-purple-500/15 text-purple-200 border-purple-500/30 text-[9px]">
          {zodiac.arabicElement}
        </Badge>
      </div>
      <h3 className="text-lg font-bold text-gold mb-1">{zodiac.arabicName}</h3>
      <p className="text-[10px] text-gray-400 mb-2">{zodiac.arabicDateRange}</p>
      <p className="text-[11px] text-emerald-300 mb-2 font-semibold">
        {zodiac.arabicBodyPart}
      </p>
      <p className="text-xs text-gray-400 mt-2 line-clamp-2 leading-relaxed">
        {zodiac.description}
      </p>
    </motion.button>
  );
}

function ZodiacDetailDialog({
  zodiac,
  open,
  onOpenChange,
}: {
  zodiac: ZodiacHealth | null;
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  if (!zodiac) return null;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl bg-[#0f0f1a] border-purple-500/30 text-white modal-scroll max-h-[90vh] overflow-x-hidden overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center gap-4 mb-2">
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-4xl bg-gradient-to-br from-purple-600/30 to-amber-500/20 text-gold">
              {zodiac.symbol}
            </div>
            <div>
              <DialogTitle className="text-2xl text-gold">
                {zodiac.arabicName}
              </DialogTitle>
              <DialogDescription className="text-gray-400 text-sm">
                {zodiac.arabicDateRange} - {zodiac.arabicElement}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>
        <div className="space-y-4" >
          <p className="text-gray-300 leading-relaxed text-sm">{zodiac.description}</p>

          <div className="grid grid-cols-2 gap-3">
            <InfoBox label="الكوكب الحاكم" value={zodiac.arabicRulingPlanet} />
            <InfoBox label="العنصر" value={zodiac.arabicElement} />
          </div>

          <div className="glass-card p-4 border-rose-500/20">
            <h4 className="text-rose-300 font-semibold mb-2 text-sm flex items-center gap-2">
              <Stethoscope className="w-4 h-4" /> العضو الحاكم
            </h4>
            <p className="text-gold font-semibold mb-3">{zodiac.arabicBodyPart}</p>
            <div className="flex flex-wrap gap-2">
              {zodiac.organs.map((o) => (
                <span key={o} className="text-[11px] text-gray-200 px-2 py-1 rounded bg-rose-500/10 border border-rose-500/20">
                  {o}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="glass-card p-4 border-emerald-500/20">
              <h4 className="text-emerald-300 font-semibold mb-2 text-sm">نقاط القوة</h4>
              <ul className="space-y-1.5">
                {zodiac.strengths.map((s, i) => (
                  <li key={i} className="text-xs text-gray-300 flex items-start gap-2">
                    <span className="text-emerald-400 mt-0.5">✓</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="glass-card p-4 border-amber-500/20">
              <h4 className="text-amber-300 font-semibold mb-2 text-sm">نقاط الضعف</h4>
              <ul className="space-y-1.5">
                {zodiac.vulnerabilities.map((s, i) => (
                  <li key={i} className="text-xs text-gray-300 flex items-start gap-2">
                    <span className="text-amber-400 mt-0.5">!</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="glass-card p-4 border-sky-500/20">
              <h4 className="text-sky-300 font-semibold mb-2 text-sm flex items-center gap-2">
                <Soup className="w-4 h-4" /> الأطعمة المفيدة
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {zodiac.diet.map((d) => (
                  <span key={d} className="text-[10px] text-gray-200 px-2 py-0.5 rounded bg-sky-500/10 border border-sky-500/20">
                    {d}
                  </span>
                ))}
              </div>
            </div>
            <div className="glass-card p-4 border-emerald-500/20">
              <h4 className="text-emerald-300 font-semibold mb-2 text-sm flex items-center gap-2">
                <Leaf className="w-4 h-4" /> الأعشاب
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {zodiac.herbs.map((d) => (
                  <span key={d} className="text-[10px] text-gray-200 px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20">
                    {d}
                  </span>
                ))}
              </div>
            </div>
            <div className="glass-card p-4 border-purple-500/20">
              <h4 className="text-purple-300 font-semibold mb-2 text-sm flex items-center gap-2">
                <Sun className="w-4 h-4" /> الأحجار الكريمة
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {zodiac.crystals.map((d) => (
                  <span key={d} className="text-[10px] text-gray-200 px-2 py-0.5 rounded bg-purple-500/10 border border-purple-500/20">
                    {d}
                  </span>
                ))}
              </div>
            </div>
            <div className="glass-card p-4 border-pink-500/20">
              <h4 className="text-pink-300 font-semibold mb-2 text-sm flex items-center gap-2">
                <Palette className="w-4 h-4" /> الألوان
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {zodiac.colors.map((d) => (
                  <span key={d} className="text-[10px] text-gray-200 px-2 py-0.5 rounded bg-pink-500/10 border border-pink-500/20">
                    {d}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function InfoBox({ label, value }: { label: string; value: string }) {
  return (
    <div className="glass-card p-3">
      <p className="text-[10px] text-gray-400 mb-1">{label}</p>
      <p className="text-sm text-white font-semibold">{value}</p>
    </div>
  );
}

/* ============================================================
   TAB 1: Zodiac Health
   ============================================================ */
function ZodiacHealthTab() {
  const [selected, setSelected] = React.useState<ZodiacHealth | null>(null);

  return (
    <div className="space-y-6" >
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gold mb-2">الأبراج والجسد</h2>
        <p className="text-gray-400 text-sm max-w-2xl mx-auto">
          كل برج يحكم عضوا في الجسد وله أعشاب وأطعمة وأحجار تفيد صاحبه وتحفظ صحته
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {ZODIAC_HEALTH.map((z) => (
          <ZodiacCard key={z.id} zodiac={z} onClick={() => setSelected(z)} />
        ))}
      </div>

      <ZodiacDetailDialog
        zodiac={selected}
        open={!!selected}
        onOpenChange={(v) => !v && setSelected(null)}
      />

      {/* Elements summary */}
      <div className="glass-card p-6">
        <h3 className="text-lg font-bold text-gold mb-4 text-center">العناصر والصحة</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {Object.entries(ZODIAC_ELEMENTS).map(([elem, info]) => (
            <div key={elem} className="glass-card p-4">
              <h4 className="text-gold font-bold mb-1">{elem}</h4>
              <p className="text-[10px] text-gray-400 mb-2 leading-relaxed">
                {info.description}
              </p>
              <div className="flex flex-wrap gap-1 mb-2">
                {info.healthFocus.map((h) => (
                  <span key={h} className="text-[9px] text-emerald-200 px-1.5 py-0.5 rounded bg-emerald-500/10">
                    {h}
                  </span>
                ))}
              </div>
              <p className="text-[10px] text-purple-300 mt-2 leading-relaxed">
                {info.balancingTip}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   TAB 2: Planets Health
   ============================================================ */
function PlanetsHealthTab() {
  const [selected, setSelected] = React.useState<PlanetHealth | null>(null);

  return (
    <div className="space-y-6" >
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gold mb-2">الكواكب والصحة</h2>
        <p className="text-gray-400 text-sm max-w-2xl mx-auto">
          كل كوكب يحكم عضوا في الجسد، وفهم طاقة الكوكب في خريطتك يكشف لك نقاط قوتك الصحية ومواطن ضعفك
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {PLANET_HEALTH.map((p) => (
          <PlanetCard key={p.id} planet={p} onClick={() => setSelected(p)} />
        ))}
      </div>

      <Dialog open={!!selected} onOpenChange={(v) => !v && setSelected(null)}>
        <DialogContent className="max-w-2xl bg-[#0f0f1a] border-purple-500/30 text-white modal-scroll max-h-[90vh] overflow-x-hidden overflow-y-auto">
          {selected && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-4 mb-2">
                  <div className="w-16 h-16 rounded-full flex items-center justify-center text-3xl bg-gradient-to-br from-amber-500/30 to-purple-600/30 text-gold">
                    {selected.symbol}
                  </div>
                  <div>
                    <DialogTitle className="text-2xl text-gold">
                      {selected.arabicName}
                    </DialogTitle>
                    <DialogDescription className="text-gray-400 text-sm">
                      {selected.name} - {selected.arabicDay}
                    </DialogDescription>
                  </div>
                </div>
              </DialogHeader>
              <div className="space-y-4" >
                <p className="text-gray-300 leading-relaxed text-sm">{selected.description}</p>

                <div className="glass-card p-4 border-emerald-500/20">
                  <h4 className="text-emerald-300 font-semibold mb-2 text-sm">ما يحكمه</h4>
                  <p className="text-gold mb-3">{selected.arabicGoverns}</p>
                  <div className="flex flex-wrap gap-2">
                    {selected.bodyParts.map((b) => (
                      <span key={b} className="text-[11px] text-gray-200 px-2 py-1 rounded bg-emerald-500/10 border border-emerald-500/20">
                        {b}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="glass-card p-4 border-emerald-500/20">
                    <h4 className="text-emerald-300 font-semibold mb-2 text-sm">حين يكون قويا</h4>
                    <p className="text-xs text-gray-300 leading-relaxed">{selected.whenStrong}</p>
                  </div>
                  <div className="glass-card p-4 border-rose-500/20">
                    <h4 className="text-rose-300 font-semibold mb-2 text-sm">حين يكون ضعيفا</h4>
                    <p className="text-xs text-gray-300 leading-relaxed">{selected.whenWeak}</p>
                  </div>
                </div>

                <div className="glass-card p-4 border-purple-500/20">
                  <h4 className="text-purple-300 font-semibold mb-2 text-sm">طرق الموازنة</h4>
                  <div className="flex flex-wrap gap-2">
                    {selected.balancing.map((b) => (
                      <span key={b} className="text-[11px] text-gray-200 px-2 py-1 rounded bg-purple-500/10 border border-purple-500/20">
                        {b}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function PlanetCard({
  planet,
  onClick,
}: {
  planet: PlanetHealth;
  onClick: () => void;
}) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.4 }}
      whileHover={{ y: -6, scale: 1.02 }}
      onClick={onClick}
      className="group glass-card p-5 text-start relative overflow-hidden w-full"
      
    >
      <div
        className="absolute -inset-1 -z-10 opacity-0 group-hover:opacity-30 blur-2xl transition-opacity duration-500"
        style={{
          background: 'radial-gradient(circle at center, #f0c040, transparent 70%)',
        }}
      />
      <div className="flex items-start justify-between mb-3">
        <div className="w-14 h-14 rounded-full flex items-center justify-center text-3xl bg-gradient-to-br from-amber-500/30 to-purple-600/30 text-gold">
          {planet.symbol}
        </div>
        <Badge className="bg-amber-500/15 text-amber-200 border-amber-500/30 text-[9px]">
          {planet.arabicDay}
        </Badge>
      </div>
      <h3 className="text-lg font-bold text-gold mb-1">{planet.arabicName}</h3>
      <p className="text-[11px] text-emerald-300 mb-2">{planet.arabicGoverns}</p>
      <p className="text-xs text-gray-400 mt-2 line-clamp-2 leading-relaxed">
        {planet.description}
      </p>
    </motion.button>
  );
}

/* ============================================================
   TAB 3: Health Calculator
   ============================================================ */
function HealthCalculatorTab() {
  const [selectedZodiac, setSelectedZodiac] = React.useState<string>('');
  const [report, setReport] = React.useState<ReturnType<typeof generateHealthReport> | null>(null);

  const handleGenerate = () => {
    if (!selectedZodiac) {
      toast.error('اختر برجك أولا');
      return;
    }
    const r = generateHealthReport(selectedZodiac);
    if (r) {
      setReport(r);
      toast.success('تم توليد تقريرك الصحي');
    } else {
      toast.error('تعذر توليد التقرير لهذا البرج');
    }
  };

  const handleReset = () => {
    setSelectedZodiac('');
    setReport(null);
  };

  return (
    <div className="space-y-6" >
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gold mb-2">حاسبة الصحة</h2>
        <p className="text-gray-400 text-sm max-w-2xl mx-auto">
          اختر برجك للحصول على تقرير صحي شخصي بأطعمتك وأعشابك وتمارينك وأحجارك وألوانك
        </p>
      </div>

      <div className="glass-card glow-border p-6">
        <label className="text-sm text-gray-300 mb-2 block">اختر برجك الفلكي</label>
        <Select value={selectedZodiac} onValueChange={setSelectedZodiac}>
          <SelectTrigger className="glass-input h-12 text-lg">
            <SelectValue placeholder="اختر البرج" />
          </SelectTrigger>
          <SelectContent >
            {ZODIAC_HEALTH.map((z) => (
              <SelectItem key={z.id} value={z.id}>
                {z.symbol} {z.arabicName} ({z.arabicDateRange})
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <div className="flex gap-3 mt-4">
          <Button
            onClick={handleGenerate}
            className="btn-gradient-gold h-12 px-6 font-semibold"
          >
            <Stethoscope className="w-4 h-4 ms-2" />
            ولّد التقرير الصحي
          </Button>
          {report && (
            <Button
              onClick={handleReset}
              variant="outline"
              className="h-12 px-6 border-purple-500/40 hover:bg-purple-500/10"
            >
              <RefreshCw className="w-4 h-4 ms-2" />
              تقرير جديد
            </Button>
          )}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {report && (
          <motion.div
            key={report.zodiac.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-5"
          >
            {/* Header */}
            <div className="glass-card glow-border p-6 text-center">
              <div className="text-5xl mb-2">{report.zodiac.symbol}</div>
              <h3 className="text-2xl font-bold text-gold mb-1">{report.zodiac.arabicName}</h3>
              <p className="text-xs text-gray-400 mb-3">
                {report.zodiac.arabicDateRange} - {report.zodiac.arabicRulingPlanet}
              </p>
              <p className="text-sm text-emerald-300 font-semibold mb-3">
                العضو الحاكم: {report.zodiac.arabicBodyPart}
              </p>
              <p className="text-sm text-gray-300 leading-relaxed max-w-2xl mx-auto">
                {report.zodiac.description}
              </p>
            </div>

            {/* Watch Areas */}
            <div className="glass-card p-5 border-amber-500/20">
              <h4 className="text-amber-300 font-semibold mb-3 text-sm flex items-center gap-2">
                <Eye className="w-4 h-4" /> مناطق تستحق الانتباه
              </h4>
              <ul className="space-y-2">
                {report.watchAreas.map((w, i) => (
                  <li key={i} className="text-xs text-gray-300 flex items-start gap-2">
                    <span className="text-amber-400 mt-0.5">●</span>
                    <span>{w}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <RecommendationGrid
                title="الأطعمة الموصى بها"
                icon={<Soup className="w-4 h-4" />}
                items={report.recommendedFoods}
                color="sky"
              />
              <RecommendationGrid
                title="الأعشاب الشافية"
                icon={<Leaf className="w-4 h-4" />}
                items={report.herbs}
                color="emerald"
              />
              <RecommendationGrid
                title="التمارين المناسبة"
                icon={<Activity className="w-4 h-4" />}
                items={report.exercises}
                color="purple"
              />
              <RecommendationGrid
                title="الأحجار الكريمة"
                icon={<Sun className="w-4 h-4" />}
                items={report.crystals}
                color="pink"
              />
              <RecommendationGrid
                title="الألوان العلاجية"
                icon={<Palette className="w-4 h-4" />}
                items={report.colors}
                color="amber"
              />
              <RecommendationGrid
                title="نصائح نمط الحياة"
                icon={<Heart className="w-4 h-4" />}
                items={report.lifestyleTips}
                color="rose"
              />
            </div>

            {/* Affirmation */}
            <div className="glass-card glow-border p-6 text-center">
              <h4 className="text-gold font-semibold mb-3 text-sm flex items-center justify-center gap-2">
                <Sun className="w-4 h-4" /> تأكيد الشفاء اليومي
              </h4>
              <p className="text-lg text-purple-200 leading-relaxed font-medium">
                {report.affirmation}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function RecommendationGrid({
  title,
  icon,
  items,
  color,
}: {
  title: string;
  icon: React.ReactNode;
  items: string[];
  color: 'sky' | 'emerald' | 'purple' | 'pink' | 'amber' | 'rose';
}) {
  const colorMap = {
    sky: 'border-sky-500/20 bg-sky-500/10 text-sky-200',
    emerald: 'border-emerald-500/20 bg-emerald-500/10 text-emerald-200',
    purple: 'border-purple-500/20 bg-purple-500/10 text-purple-200',
    pink: 'border-pink-500/20 bg-pink-500/10 text-pink-200',
    amber: 'border-amber-500/20 bg-amber-500/10 text-amber-200',
    rose: 'border-rose-500/20 bg-rose-500/10 text-rose-200',
  };
  const headingColorMap = {
    sky: 'text-sky-300',
    emerald: 'text-emerald-300',
    purple: 'text-purple-300',
    pink: 'text-pink-300',
    amber: 'text-amber-300',
    rose: 'text-rose-300',
  };
  return (
    <div className="glass-card p-4">
      <h4 className={cn('font-semibold mb-3 text-sm flex items-center gap-2', headingColorMap[color])}>
        {icon}
        {title}
      </h4>
      <div className="flex flex-wrap gap-2">
        {items.map((it, i) => (
          <span
            key={i}
            className={cn('text-[11px] px-2.5 py-1 rounded-lg border', colorMap[color])}
          >
            {it}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ============================================================
   TAB 4: Color Therapy
   ============================================================ */
function ColorTherapyTab() {
  const [selected, setSelected] = React.useState<ColorTherapy | null>(null);

  return (
    <div className="space-y-6" >
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gold mb-2">العلاج بالألوان</h2>
        <p className="text-gray-400 text-sm max-w-2xl mx-auto">
          سبعة ألوان طيفية، كل واحد منها يرتبط بشاكرا وعنصر وحالة، اكتشف كيف تستخدم الألوان في الشفاء
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {COLOR_THERAPY.map((c) => (
          <ColorCard key={c.id} color={c} onClick={() => setSelected(c)} />
        ))}
      </div>

      <Dialog open={!!selected} onOpenChange={(v) => !v && setSelected(null)}>
        <DialogContent className="max-w-2xl bg-[#0f0f1a] border-purple-500/30 text-white modal-scroll max-h-[90vh] overflow-x-hidden overflow-y-auto">
          {selected && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-4 mb-2">
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center"
                    style={{
                      background: `linear-gradient(135deg, ${selected.colorHex}60, ${selected.colorHex}20)`,
                      boxShadow: `0 0 30px ${selected.colorHex}80`,
                    }}
                  >
                    <Palette className="w-8 h-8" style={{ color: selected.colorHex }} />
                  </div>
                  <div>
                    <DialogTitle className="text-2xl" style={{ color: selected.colorHex }}>
                      {selected.arabicName}
                    </DialogTitle>
                    <DialogDescription className="text-gray-400 text-sm">
                      شاكرا {selected.arabicChakra} - عنصر {selected.arabicElement}
                    </DialogDescription>
                  </div>
                </div>
              </DialogHeader>
              <div className="space-y-4" >
                <p className="text-gray-300 leading-relaxed text-sm">{selected.description}</p>

                <div className="glass-card p-4">
                  <h4 className="text-gold font-semibold mb-2 text-sm">الخصائص العلاجية</h4>
                  <div className="flex flex-wrap gap-2">
                    {selected.properties.map((p) => (
                      <span key={p} className="text-[11px] text-gray-200 px-2 py-1 rounded bg-purple-500/10 border border-purple-500/20">
                        {p}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="glass-card p-4 border-rose-500/20">
                  <h4 className="text-rose-300 font-semibold mb-2 text-sm">الحالات التي يعالجها</h4>
                  <ul className="space-y-1.5">
                    {selected.conditions.map((c, i) => (
                      <li key={i} className="text-xs text-gray-300 flex items-start gap-2">
                        <span className="text-rose-400 mt-0.5">●</span>
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="glass-card p-4 border-emerald-500/20">
                  <h4 className="text-emerald-300 font-semibold mb-2 text-sm">طرق الاستخدام</h4>
                  <ul className="space-y-1.5">
                    {selected.uses.map((u, i) => (
                      <li key={i} className="text-xs text-gray-300 flex items-start gap-2">
                        <span className="text-emerald-400 mt-0.5">✓</span>
                        <span>{u}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="glass-card p-4 border-amber-500/20">
                  <h4 className="text-amber-300 font-semibold mb-2 text-sm">تأكيدات لونية</h4>
                  <div className="space-y-2">
                    {selected.affirmations.map((a, i) => (
                      <p key={i} className="text-xs text-purple-200 italic">
                        «{a}»
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function ColorCard({
  color,
  onClick,
}: {
  color: ColorTherapy;
  onClick: () => void;
}) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.4 }}
      whileHover={{ y: -6, scale: 1.02 }}
      onClick={onClick}
      className="group glass-card p-5 text-start relative overflow-hidden w-full"
      
    >
      <div
        className="absolute -inset-1 -z-10 opacity-0 group-hover:opacity-40 blur-2xl transition-opacity duration-500"
        style={{
          background: `radial-gradient(circle at center, ${color.colorHex}, transparent 70%)`,
        }}
      />
      <div className="flex items-start justify-between mb-3">
        <div
          className="w-14 h-14 rounded-2xl flex items-center justify-center"
          style={{
            background: `linear-gradient(135deg, ${color.colorHex}60, ${color.colorHex}20)`,
            boxShadow: `0 0 25px ${color.colorHex}80`,
          }}
        >
          <Palette className="w-7 h-7" style={{ color: color.colorHex }} />
        </div>
        <Badge
          className="border text-[9px]"
          style={{
            background: `${color.colorHex}20`,
            color: color.colorHex,
            borderColor: `${color.colorHex}40`,
          }}
        >
          {color.arabicChakra}
        </Badge>
      </div>
      <h3 className="text-lg font-bold mb-1" style={{ color: color.colorHex }}>
        {color.arabicName}
      </h3>
      <p className="text-[10px] text-gray-400 mb-2">العنصر {color.arabicElement}</p>
      <p className="text-xs text-gray-400 mt-2 line-clamp-2 leading-relaxed">
        {color.description}
      </p>
    </motion.button>
  );
}

/* ============================================================
   MAIN: MedicalAstrologySection
   ============================================================ */
export function MedicalAstrologySection() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8" >
      <SectionHeader section={sectionMeta}>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs">
          <span className="tag-chip flex items-center gap-1">
            <Stethoscope className="w-3 h-3 text-purple-300" /> الأبراج والجسد
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Sun className="w-3 h-3 text-amber-300" /> الكواكب والصحة
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Activity className="w-3 h-3 text-emerald-300" /> حاسبة الصحة
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Palette className="w-3 h-3 text-pink-300" /> العلاج بالألوان
          </span>
        </div>
      </SectionHeader>

      <Tabs dir="rtl" defaultValue="zodiac" className="w-full">
        <TabsList className="glass-card p-1.5 h-auto flex flex-wrap gap-1 w-full justify-center">
          <TabsTrigger
            value="zodiac"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Stethoscope className="w-4 h-4" />
            <span className="hidden sm:inline">الأبراج والجسد</span>
            <span className="sm:hidden">الأبراج</span>
          </TabsTrigger>
          <TabsTrigger
            value="planets"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Sun className="w-4 h-4" />
            <span className="hidden sm:inline">الكواكب والصحة</span>
            <span className="sm:hidden">الكواكب</span>
          </TabsTrigger>
          <TabsTrigger
            value="calculator"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Activity className="w-4 h-4" />
            <span className="hidden sm:inline">حاسبة الصحة</span>
            <span className="sm:hidden">الحاسبة</span>
          </TabsTrigger>
          <TabsTrigger
            value="colors"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Palette className="w-4 h-4" />
            <span className="hidden sm:inline">العلاج بالألوان</span>
            <span className="sm:hidden">الألوان</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="zodiac" className="mt-6">
          <ZodiacHealthTab />
        </TabsContent>
        <TabsContent value="planets" className="mt-6">
          <PlanetsHealthTab />
        </TabsContent>
        <TabsContent value="calculator" className="mt-6">
          <HealthCalculatorTab />
        </TabsContent>
        <TabsContent value="colors" className="mt-6">
          <ColorTherapyTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}
