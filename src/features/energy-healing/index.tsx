'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import {
  HeartPulse,
  Gem,
  Waves,
  HandHeart,
  Sun, Circle,
  Compass,
  CheckCircle2,
  Lightbulb,
  Activity,
  AlertTriangle,
  Clock,
} from 'lucide-react';
import { SectionHeader } from '@/shared/ui/section-header';
import { getSection } from '@/shared/lib/sections-data';
import {
  HEALING_CONCERNS,
  CRYSTALS,
  HEALING_FREQUENCIES,
  HEALING_TECHNIQUES,
  type HealingConcern,
  type Crystal,
  type HealingFrequency,
  type HealingTechnique,
} from '@/shared/lib/data/energy-healing-data';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/shared/ui/tabs';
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

const sectionMeta = getSection('energyhealing')!;

const TECHNIQUE_ICONS: Record<string, React.ReactNode> = {
  HandHeart: <HandHeart className="w-5 h-5" />,
  Grid: <Sun className="w-5 h-5" />,
  Waves: <Waves className="w-5 h-5" />,
};

/* ============================================================
   Tab 1: Energy Prescription Tool
   ============================================================ */
function PrescriptionTab() {
  const [selectedId, setSelectedId] = React.useState<string>('');
  const [result, setResult] = React.useState<HealingConcern | null>(null);

  const handleGet = () => {
    if (!selectedId) {
      toast.error('الرجاء اختيار همك الصحي');
      return;
    }
    const concern = HEALING_CONCERNS.find(c => c.id === selectedId);
    if (concern) {
      setResult(concern);
      toast.success('تم تجهيز وصفتك الطاقية');
    }
  };

  return (
    <div className="space-y-6">
      <div className="glass-card p-4 text-sm text-gray-300 flex items-center gap-2" >
        <HeartPulse className="w-5 h-5 text-rose-300 flex-shrink-0" />
        <p>اختر همك الصحي واحصل على وصفة طاقية متكاملة: الحجر الكريم، اللون، التردد، الاتجاه، التقنية، التأكيد.</p>
      </div>

      <div className="glass-card p-6" >
        <label className="block text-sm text-gold font-bold mb-3">اختر همك</label>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2 mb-4">
          {HEALING_CONCERNS.map((c) => (
            <button
              key={c.id}
              onClick={() => setSelectedId(c.id)}
              className={cn(
                'p-3 rounded-lg text-start transition-all border',
                selectedId === c.id ? 'text-white' : 'bg-white/5 text-gray-300 hover:bg-white/10 border-white/10'
              )}
              style={selectedId === c.id ? { background: `${c.color}30`, borderColor: c.color } : undefined}
            >
              <div className="flex items-center gap-2 mb-1">
                <span className="w-3 h-3 rounded-full" style={{ background: c.color }} />
                <span className="font-bold text-sm">{c.arabicName}</span>
              </div>
              <p className="text-xs text-gray-400 line-clamp-2">{c.description}</p>
            </button>
          ))}
        </div>
        <button
          onClick={handleGet}
          className="btn-gradient-purple px-6 py-3 rounded-lg text-white font-bold flex items-center gap-2 mx-auto"
        >
          <Sun className="w-4 h-4" /> احصل على الوصفة
        </button>
      </div>

      {result && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-6 relative overflow-hidden"
          
        >
          <div className="absolute -inset-1 -z-10 opacity-20 blur-3xl" style={{ background: `radial-gradient(circle at center, ${result.color}, transparent 70%)` }} />

          <div className="flex items-center gap-3 mb-6">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center"
              style={{ background: `linear-gradient(135deg, ${result.color}40, ${result.color}20)`, border: `1px solid ${result.color}50`, boxShadow: `0 0 20px ${result.color}40` }}
            >
              <HeartPulse className="w-8 h-8" style={{ color: result.color }} />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gold">{result.arabicName}</h3>
              <p className="text-xs text-gray-400">{result.description}</p>
            </div>
          </div>

          {/* Symptoms */}
          <div className="glass-card p-3 bg-white/5 mb-4">
            <h4 className="text-xs text-gold mb-2 font-bold">الأعراض</h4>
            <div className="flex flex-wrap gap-1.5">
              {result.symptoms.map((s, i) => (
                <span key={i} className="text-[11px] py-1 px-2 rounded-lg bg-white/5 text-gray-300 border border-white/10">{s}</span>
              ))}
            </div>
          </div>

          {/* Prescription Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-4">
            <div className="glass-card p-3 text-center" style={{ background: `${result.color}10`, border: `1px solid ${result.color}40` }}>
              <Gem className="w-5 h-5 mx-auto mb-1" style={{ color: result.color }} />
              <p className="text-[10px] text-gray-400">الحجر</p>
              <p className="text-sm font-bold text-gold">{result.prescription.arabicCrystal}</p>
            </div>
            <div className="glass-card p-3 text-center" style={{ background: `${result.color}10`, border: `1px solid ${result.color}40` }}>
              <Sun className="w-5 h-5 mx-auto mb-1" style={{ color: result.color }} />
              <p className="text-[10px] text-gray-400">اللون</p>
              <p className="text-sm font-bold text-gold">{result.prescription.arabicColor}</p>
            </div>
            <div className="glass-card p-3 text-center" style={{ background: `${result.color}10`, border: `1px solid ${result.color}40` }}>
              <Waves className="w-5 h-5 mx-auto mb-1" style={{ color: result.color }} />
              <p className="text-[10px] text-gray-400">التردد</p>
              <p className="text-sm font-bold text-gold">{result.prescription.frequency}</p>
            </div>
            <div className="glass-card p-3 text-center" style={{ background: `${result.color}10`, border: `1px solid ${result.color}40` }}>
              <Compass className="w-5 h-5 mx-auto mb-1" style={{ color: result.color }} />
              <p className="text-[10px] text-gray-400">الاتجاه</p>
              <p className="text-sm font-bold text-gold">{result.prescription.arabicDirection}</p>
            </div>
            <div className="glass-card p-3 text-center" style={{ background: `${result.color}10`, border: `1px solid ${result.color}40` }}>
              <Clock className="w-5 h-5 mx-auto mb-1" style={{ color: result.color }} />
              <p className="text-[10px] text-gray-400">المدة</p>
              <p className="text-xs font-bold text-gold">{result.prescription.duration}</p>
            </div>
            <div className="glass-card p-3 text-center" style={{ background: `${result.color}10`, border: `1px solid ${result.color}40` }}>
              <HandHeart className="w-5 h-5 mx-auto mb-1" style={{ color: result.color }} />
              <p className="text-[10px] text-gray-400">التقنية</p>
              <p className="text-xs font-bold text-gold">{result.prescription.technique}</p>
            </div>
          </div>

          <div className="glass-card p-3 mb-4 bg-purple-500/10 border-e-2 border-gold">
            <h4 className="text-gold mb-1 text-sm font-bold flex items-center gap-2">
              <Sun className="w-4 h-4 text-yellow-400" /> التأكيد
            </h4>
            <p className="text-base text-gold italic text-center">«{result.affirmation}»</p>
          </div>

          <div className="glass-card p-3">
            <h4 className="text-gold mb-2 text-sm font-bold flex items-center gap-2">
              <Lightbulb className="w-4 h-4" /> نصائح للتطبيق
            </h4>
            <ul className="space-y-1.5">
              {result.tips.map((t, i) => (
                <li key={i} className="text-xs text-gray-300 flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" style={{ color: result.color }} />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      )}
    </div>
  );
}

/* ============================================================
   Tab 2: Crystals
   ============================================================ */
function CrystalCard({ data, index, onClick }: { data: Crystal; index: number; onClick: () => void }) {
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
      <div className="absolute -inset-1 -z-10 opacity-0 group-hover:opacity-30 blur-2xl transition-opacity duration-500" style={{ background: `radial-gradient(circle at center, ${data.hexColor}, transparent 70%)` }} />
      <div
        className="w-14 h-14 rounded-2xl flex items-center justify-center mb-3"
        style={{ background: `linear-gradient(135deg, ${data.hexColor}40, ${data.hexColor}20)`, border: `1px solid ${data.hexColor}50`, boxShadow: `0 0 20px ${data.hexColor}40` }}
      >
        <Gem className="w-6 h-6" style={{ color: data.hexColor }} />
      </div>
      <h3 className="text-lg font-bold text-gold mb-1">{data.arabicName}</h3>
      <p className="text-xs text-purple-300 mb-2">{data.englishName} - {data.color}</p>
      <p className="text-xs text-gray-400 line-clamp-3 leading-relaxed">{data.description}</p>
      <Badge className="mt-3 text-[10px]" style={{ background: `${data.hexColor}20`, color: data.hexColor, border: `1px solid ${data.hexColor}40` }}>
        {data.chakra}
      </Badge>
    </motion.button>
  );
}

function CrystalDialog({ data, open, onOpenChange }: { data: Crystal | null; open: boolean; onOpenChange: (v: boolean) => void }) {
  if (!data) return null;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl bg-[#0f0f1a] border-purple-500/30 text-white modal-scroll max-h-[90vh] overflow-x-hidden overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl text-gold flex items-center gap-2">
            <Gem className="w-6 h-6" style={{ color: data.hexColor }} />
            {data.arabicName}
          </DialogTitle>
          <DialogDescription className="text-gray-400">{data.englishName} - {data.color}</DialogDescription>
        </DialogHeader>
        <div className="space-y-4" >
          <div className="glass-card p-4">
            <p className="text-gray-300 leading-relaxed text-sm">{data.description}</p>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="glass-card p-4">
              <h4 className="text-gold mb-3 text-sm font-bold">الخصائص</h4>
              <ul className="space-y-2">
                {data.properties.map((p, i) => (
                  <li key={i} className="text-xs text-gray-300 flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" style={{ color: data.hexColor }} />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="glass-card p-4">
              <h4 className="text-gold mb-3 text-sm font-bold">الاستخدامات</h4>
              <ul className="space-y-2">
                {data.uses.map((u, i) => (
                  <li key={i} className="text-xs text-gray-300 flex items-start gap-2">
                    <Circle className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" style={{ color: data.hexColor }} />
                    <span>{u}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="glass-card p-4 border-e-2" style={{ borderColor: data.hexColor }}>
            <h4 className="text-gold mb-2 text-sm font-bold flex items-center gap-2">
              <HeartPulse className="w-4 h-4" /> العناية
            </h4>
            <p className="text-gray-200 text-sm leading-relaxed">{data.care}</p>
          </div>
          <div className="glass-card p-4 bg-rose-500/10 border-e-2 border-rose-500">
            <h4 className="text-rose-300 mb-2 text-sm font-bold flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" /> تحذير
            </h4>
            <p className="text-gray-200 text-sm leading-relaxed">{data.warning}</p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function CrystalsTab() {
  const [selected, setSelected] = React.useState<Crystal | null>(null);
  return (
    <div className="space-y-6">
      <div className="glass-card p-4 text-sm text-gray-300 flex items-center gap-2" >
        <Gem className="w-5 h-5 text-purple-300 flex-shrink-0" />
        <p>خمسة أحجار كريمة شفائية. اضغط على أي حجر لرؤية خصائصه واستخداماته وطريقة العناية به وتحذيراته.</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {CRYSTALS.map((c, i) => (
          <CrystalCard key={c.id} data={c} index={i} onClick={() => setSelected(c)} />
        ))}
      </div>

      <CrystalDialog data={selected} open={!!selected} onOpenChange={(v) => !v && setSelected(null)} />
    </div>
  );
}

/* ============================================================
   Tab 3: Healing Frequencies
   ============================================================ */
function FrequencyCard({ data, index }: { data: HealingFrequency; index: number }) {
  const [playing, setPlaying] = React.useState(false);
  const audioRef = React.useRef<{ ctx?: AudioContext; osc?: OscillatorNode; gain?: GainNode }>({});

  const togglePlay = () => {
    if (playing) {
      try {
        audioRef.current.osc?.stop();
        audioRef.current.osc?.disconnect();
        audioRef.current.gain?.disconnect();
        audioRef.current.ctx?.close();
      } catch {
        // ignore
      }
      audioRef.current = {};
      setPlaying(false);
      return;
    }
    try {
      const ctx = new AudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = data.hz;
      gain.gain.setValueAtTime(0.0001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.15, ctx.currentTime + 0.5);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      audioRef.current = { ctx, osc, gain };
      setPlaying(true);
      toast.info(`يتم عزف ${data.arabicHz} هرتز`);
    } catch {
      toast.error('تعذر تشغيل الصوت في متصفحك');
    }
  };

  React.useEffect(() => {
    return () => {
      try {
        audioRef.current.osc?.stop();
        audioRef.current.osc?.disconnect();
        audioRef.current.gain?.disconnect();
        audioRef.current.ctx?.close();
      } catch {
        // ignore
      }
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="glass-card p-5 text-start relative overflow-hidden"
      
    >
      <div className="absolute -inset-1 -z-10 opacity-15 blur-3xl" style={{ background: `radial-gradient(circle at center, ${data.color}, transparent 70%)` }} />
      <div className="flex items-center gap-3 mb-4">
        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center"
          style={{ background: `linear-gradient(135deg, ${data.color}40, ${data.color}20)`, border: `1px solid ${data.color}50`, boxShadow: `0 0 20px ${data.color}40` }}
        >
          <Waves className="w-7 h-7" style={{ color: data.color }} />
        </div>
        <div className="flex-1">
          <h3 className="text-xl font-bold text-gold">{data.arabicName}</h3>
          <p className="text-2xl font-bold" style={{ color: data.color }}>{data.arabicHz} <span className="text-sm">هرتز</span></p>
        </div>
      </div>
      <p className="text-xs text-gray-300 leading-relaxed mb-4">{data.description}</p>

      <div className="mb-4">
        <h4 className="text-xs text-gold mb-2 font-bold">الفوائد</h4>
        <div className="flex flex-wrap gap-1.5">
          {data.benefits.map((b, i) => (
            <span key={i} className="text-[11px] py-1 px-2 rounded-lg" style={{ background: `${data.color}15`, color: data.color, border: `1px solid ${data.color}30` }}>
              {b}
            </span>
          ))}
        </div>
      </div>

      <div className="glass-card p-3 bg-white/5 mb-4">
        <h4 className="text-xs text-gold mb-1 font-bold">طريقة الاستخدام</h4>
        <p className="text-xs text-gray-400 leading-relaxed">{data.how}</p>
      </div>

      <div className="flex items-center justify-between gap-2">
        <Badge className="text-[10px]" style={{ background: `${data.color}20`, color: data.color, border: `1px solid ${data.color}40` }}>
          <Clock className="w-3 h-3 ms-1" /> {data.duration}
        </Badge>
        <button
          onClick={togglePlay}
          className="px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5"
          style={{ background: playing ? '#dc262630' : `${data.color}30`, color: playing ? '#fca5a5' : data.color, border: `1px solid ${playing ? '#dc2626' : data.color}` }}
        >
          {playing ? 'إيقاف' : 'تشغيل'}
        </button>
      </div>
    </motion.div>
  );
}

function FrequenciesTab() {
  return (
    <div className="space-y-6">
      <div className="glass-card p-4 text-sm text-gray-300 flex items-center gap-2" >
        <Waves className="w-5 h-5 text-purple-300 flex-shrink-0" />
        <p>خمسة ترددات علاجية من سولفيدجيو. اضغط تشغيل لسماع التردد مباشرة عبر متصفحك. استخدم سماعات للتركيز الأمثل.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {HEALING_FREQUENCIES.map((f, i) => (
          <FrequencyCard key={f.id} data={f} index={i} />
        ))}
      </div>
    </div>
  );
}

/* ============================================================
   Tab 4: Healing Techniques
   ============================================================ */
function TechniqueCard({ data, index, onClick }: { data: HealingTechnique; index: number; onClick: () => void }) {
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
      <div className="absolute -inset-1 -z-10 opacity-0 group-hover:opacity-30 blur-2xl transition-opacity duration-500" style={{ background: `radial-gradient(circle at center, ${data.color}, transparent 70%)` }} />
      <div
        className="w-14 h-14 rounded-2xl flex items-center justify-center mb-3 text-white"
        style={{ background: `linear-gradient(135deg, ${data.color}40, ${data.color}20)`, boxShadow: `0 0 20px ${data.color}40`, border: `1px solid ${data.color}50` }}
      >
        {TECHNIQUE_ICONS[data.icon] ?? <Circle className="w-5 h-5" />}
      </div>
      <h3 className="text-lg font-bold text-gold mb-1">{data.arabicName}</h3>
      <p className="text-xs text-purple-300 mb-2">{data.englishName}</p>
      <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed">{data.description}</p>
      <Badge className="mt-3 text-[10px]" style={{ background: `${data.color}20`, color: data.color, border: `1px solid ${data.color}40` }}>
        <Clock className="w-3 h-3 ms-1" /> {data.duration}
      </Badge>
    </motion.button>
  );
}

function TechniqueDialog({ data, open, onOpenChange }: { data: HealingTechnique | null; open: boolean; onOpenChange: (v: boolean) => void }) {
  if (!data) return null;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl bg-[#0f0f1a] border-purple-500/30 text-white modal-scroll max-h-[90vh] overflow-x-hidden overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl text-gold flex items-center gap-2">
            <span style={{ color: data.color }}>{TECHNIQUE_ICONS[data.icon]}</span>
            {data.arabicName}
          </DialogTitle>
          <DialogDescription className="text-gray-400">{data.englishName} - {data.duration}</DialogDescription>
        </DialogHeader>
        <div className="space-y-4" >
          <div className="glass-card p-4">
            <p className="text-gray-300 leading-relaxed text-sm">{data.description}</p>
          </div>
          <div className="glass-card p-4">
            <h4 className="text-gold mb-3 text-sm font-bold">الخطوات</h4>
            <ol className="space-y-2">
              {data.steps.map((s, i) => (
                <li key={i} className="text-sm text-gray-300 flex items-start gap-2">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold" style={{ background: `${data.color}30`, color: data.color }}>
                    {['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'][i]}
                  </span>
                  <span>{s}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="glass-card p-4">
              <h4 className="text-gold mb-3 text-sm font-bold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" /> الفوائد
              </h4>
              <ul className="space-y-2">
                {data.benefits.map((b, i) => (
                  <li key={i} className="text-xs text-gray-300 flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" style={{ color: data.color }} />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="glass-card p-4 bg-amber-500/5 border-e-2 border-amber-500">
              <h4 className="text-amber-300 mb-3 text-sm font-bold flex items-center gap-2">
                <AlertTriangle className="w-4 h-4" /> احتياطات
              </h4>
              <ul className="space-y-2">
                {data.precautions.map((p, i) => (
                  <li key={i} className="text-xs text-gray-300 flex items-start gap-2">
                    <span className="text-amber-400 mt-0.5">◆</span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function TechniquesTab() {
  const [selected, setSelected] = React.useState<HealingTechnique | null>(null);
  return (
    <div className="space-y-6">
      <div className="glass-card p-4 text-sm text-gray-300 flex items-center gap-2" >
        <HandHeart className="w-5 h-5 text-purple-300 flex-shrink-0" />
        <p>أربع تقنيات علاج طاقي. اضغط على أي تقنية لرؤية خطواتها وفوائدها واحتياطاتها.</p>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        {HEALING_TECHNIQUES.map((t, i) => (
          <TechniqueCard key={t.id} data={t} index={i} onClick={() => setSelected(t)} />
        ))}
      </div>

      <TechniqueDialog data={selected} open={!!selected} onOpenChange={(v) => !v && setSelected(null)} />
    </div>
  );
}

/* ============================================================
   MAIN: EnergyHealingSection
   ============================================================ */
export function EnergyHealingSection() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8" >
      <SectionHeader section={sectionMeta}>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs">
          <span className="tag-chip flex items-center gap-1">
            <Activity className="w-3 h-3 text-rose-300" /> وصفة طاقية
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Gem className="w-3 h-3 text-purple-300" /> الأحجار الكريمة
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Waves className="w-3 h-3 text-cyan-300" /> الترددات العلاجية
          </span>
          <span className="tag-chip flex items-center gap-1">
            <HandHeart className="w-3 h-3 text-emerald-300" /> تقنيات العلاج
          </span>
        </div>
      </SectionHeader>

      <Tabs dir="rtl" defaultValue="prescription" className="w-full">
        <TabsList className="glass-card p-1.5 h-auto flex flex-wrap gap-1 w-full justify-center">
          <TabsTrigger value="prescription" className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple">
            <Activity className="w-4 h-4" />
            <span className="hidden sm:inline">وصفة طاقية</span>
            <span className="sm:hidden">الوصفة</span>
          </TabsTrigger>
          <TabsTrigger value="crystals" className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple">
            <Gem className="w-4 h-4" />
            <span className="hidden sm:inline">الأحجار الكريمة</span>
            <span className="sm:hidden">الأحجار</span>
          </TabsTrigger>
          <TabsTrigger value="frequencies" className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple">
            <Waves className="w-4 h-4" />
            <span className="hidden sm:inline">الترددات العلاجية</span>
            <span className="sm:hidden">الترددات</span>
          </TabsTrigger>
          <TabsTrigger value="techniques" className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple">
            <HandHeart className="w-4 h-4" />
            <span className="hidden sm:inline">تقنيات العلاج</span>
            <span className="sm:hidden">التقنيات</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="prescription" className="mt-6"><PrescriptionTab /></TabsContent>
        <TabsContent value="crystals" className="mt-6"><CrystalsTab /></TabsContent>
        <TabsContent value="frequencies" className="mt-6"><FrequenciesTab /></TabsContent>
        <TabsContent value="techniques" className="mt-6"><TechniquesTab /></TabsContent>
      </Tabs>
    </div>
  );
}
