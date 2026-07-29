'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AudioWaveform,
  Music,
  Sun,
  Play,
  Square,
  Timer,
  Clock,
  Volume2,
  Brain,
  Heart,
  Wind,
  Disc3,
  Bell,
  Drum,
  Mic,
  Headphones,
  Waves,
  Activity,
} from 'lucide-react';
import { SectionHeader } from '@/shared/ui/section-header';
import { getSection } from '@/shared/lib/sections-data';
import {
  SACRED_FREQUENCIES,
  SOUND_TOOLS,
  SOUND_TECHNIQUES,
  MEDITATION_DURATIONS,
  type SacredFrequency,
  type SoundTool,
  type SoundTechnique,
} from '@/shared/lib/data/sound-healing-data';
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
import { toast } from 'sonner';
import { cn } from '@/shared/lib/utils';

const sectionMeta = getSection('soundhealing')!;

// ============================================================
// Web Audio Hook — generates pure sine-wave tone
// ============================================================
function useAudioTone() {
  const ctxRef = React.useRef<AudioContext | null>(null);
  const oscRef = React.useRef<OscillatorNode | null>(null);
  const gainRef = React.useRef<GainNode | null>(null);
  const [isPlaying, setIsPlaying] = React.useState(false);

  const ensureContext = React.useCallback(() => {
    if (typeof window === 'undefined') return null;
    if (!ctxRef.current) {
      const Ctor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!Ctor) return null;
      ctxRef.current = new Ctor();
    }
    return ctxRef.current;
  }, []);

  const startTone = React.useCallback(
    (frequency: number, volume = 0.08) => {
      const ctx = ensureContext();
      if (!ctx) {
        toast.error('متصفحك لا يدعم Web Audio API');
        return;
      }
      // Stop any existing tone first
      if (oscRef.current && gainRef.current) {
        try {
          gainRef.current.gain.cancelScheduledValues(ctx.currentTime);
          gainRef.current.gain.setValueAtTime(0, ctx.currentTime);
          oscRef.current.stop();
          oscRef.current.disconnect();
          gainRef.current.disconnect();
        } catch {
          /* no-op */
        }
        oscRef.current = null;
        gainRef.current = null;
      }

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = frequency;

      // Fade in (2 seconds) to avoid click
      const now = ctx.currentTime;
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(volume, now + 2);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();

      oscRef.current = osc;
      gainRef.current = gain;
      setIsPlaying(true);
    },
    [ensureContext]
  );

  const stopTone = React.useCallback(() => {
    const ctx = ctxRef.current;
    if (oscRef.current && gainRef.current && ctx) {
      try {
        const now = ctx.currentTime;
        gainRef.current.gain.cancelScheduledValues(now);
        gainRef.current.gain.setValueAtTime(gainRef.current.gain.value, now);
        gainRef.current.gain.linearRampToValueAtTime(0, now + 1.5);
        oscRef.current.stop(now + 1.6);
        oscRef.current.onended = () => {
          try {
            oscRef.current?.disconnect();
            gainRef.current?.disconnect();
          } catch {
            /* no-op */
          }
          oscRef.current = null;
          gainRef.current = null;
        };
      } catch {
        /* no-op */
      }
    }
    setIsPlaying(false);
  }, []);

  // Cleanup on unmount
  React.useEffect(() => {
    return () => {
      try {
        if (oscRef.current) {
          oscRef.current.stop();
          oscRef.current.disconnect();
        }
        if (gainRef.current) gainRef.current.disconnect();
        if (ctxRef.current && ctxRef.current.state !== 'closed') {
          ctxRef.current.close();
        }
      } catch {
        /* no-op */
      }
    };
  }, []);

  return { isPlaying, startTone, stopTone };
}

// ============================================================
// Frequency Card (Tab 1)
// ============================================================
function FrequencyCard({
  freq,
  index,
  isCurrent,
  onToggle,
}: {
  freq: SacredFrequency;
  index: number;
  isCurrent: boolean;
  onToggle: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.4, delay: (index % 4) * 0.05 }}
      whileHover={{ y: -6 }}
      className="glass-card glow-border p-5 text-start relative overflow-hidden"
      
    >
      {/* Chakra color glow */}
      <div
        className="absolute -top-12 -end-12 w-32 h-32 rounded-full opacity-20 blur-3xl"
        style={{ background: freq.chakraColor }}
      />

      <div className="relative flex items-start justify-between mb-4">
        <div>
          <div
            className="text-4xl font-bold text-gradient-purple"
            dir="ltr"
            style={{ display: 'inline-block' }}
          >
            {freq.arabicFreq}
            <span className="text-sm font-normal text-gray-400 me-1">
              هرتز
            </span>
          </div>
          <div className="text-gold text-lg font-semibold mt-1">
            {freq.name}
          </div>
        </div>
        <button
          onClick={onToggle}
          className={cn(
            'w-12 h-12 rounded-full flex items-center justify-center transition-all',
            isCurrent
              ? 'bg-rose-500/20 text-rose-300 shadow-lg shadow-rose-500/30'
              : 'bg-purple-500/15 text-purple-200 hover:bg-purple-500/30'
          )}
          aria-label={isCurrent ? 'إيقاف النغمة' : 'تشغيل النغمة'}
        >
          {isCurrent ? (
            <Square className="w-5 h-5" />
          ) : (
            <Play className="w-5 h-5 me-0.5" />
          )}
        </button>
      </div>

      <div className="relative space-y-3 text-sm">
        <p className="text-gray-300 leading-relaxed">{freq.purpose}</p>

        <div>
          <div className="text-xs text-gold/80 mb-1">الفوائد</div>
          <ul className="space-y-1">
            {freq.benefits.map((b, i) => (
              <li key={i} className="text-gray-400 flex items-start gap-1.5">
                <span className="text-purple-400 mt-1">•</span>
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="text-xs text-gray-500 pt-2 border-t border-white/5">
          <span className="text-gold/80">طريقة الاستعمال:</span>{' '}
          {freq.howToUse}
        </div>

        <div className="flex items-center gap-2 pt-1">
          <Badge
            variant="outline"
            className="border-purple-400/30 text-purple-200"
            style={{ borderColor: freq.chakraColor + '50', color: freq.chakraColor }}
          >
            {freq.chakra}
          </Badge>
        </div>
      </div>
    </motion.div>
  );
}

// ============================================================
// Tool Icon resolver
// ============================================================
function ToolIcon({ id, className }: { id: string; className?: string }) {
  switch (id) {
    case 'tibetan-bowls':
      return <Disc3 className={className} />;
    case 'crystal-bowls':
      return <Sun className={className} />;
    case 'tuning-forks':
      return <Waves className={className} />;
    case 'gongs':
      return <Disc3 className={className} />;
    case 'bells':
      return <Bell className={className} />;
    case 'drums':
      return <Drum className={className} />;
    case 'voice':
      return <Mic className={className} />;
    case 'binaural':
      return <Headphones className={className} />;
    default:
      return <Music className={className} />;
  }
}

// ============================================================
// Sound Tool Card (Tab 2)
// ============================================================
function SoundToolCard({ tool, index }: { tool: SoundTool; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.4, delay: (index % 3) * 0.05 }}
      whileHover={{ y: -4 }}
      className="glass-card glow-border p-6 text-start"
      
    >
      <div className="flex items-start gap-4 mb-4">
        <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-500/20 to-cyan-500/20 flex items-center justify-center text-cyan-300 shrink-0">
          <ToolIcon id={tool.id} className="w-7 h-7" />
        </div>
        <div className="flex-1">
          <h3 className="text-xl font-bold text-gold">{tool.name}</h3>
          <div className="text-xs text-gray-500 mt-0.5" dir="ltr">
            {tool.englishName}
          </div>
        </div>
      </div>

      <p className="text-sm text-gray-300 leading-relaxed mb-4">
        {tool.description}
      </p>

      <div className="space-y-3 text-sm">
        <div>
          <div className="text-xs text-gold/80 mb-1">طريقة الاستعمال</div>
          <p className="text-gray-400 leading-relaxed">{tool.howToUse}</p>
        </div>

        <div>
          <div className="text-xs text-gold/80 mb-1">الفوائد</div>
          <ul className="space-y-1">
            {tool.benefits.map((b, i) => (
              <li key={i} className="text-gray-400 flex items-start gap-1.5">
                <span className="text-cyan-400 mt-1">•</span>
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="pt-3 border-t border-white/5 flex items-center justify-between">
          <span className="text-xs text-gray-500">النطاق السعري</span>
          <Badge variant="outline" className="border-gold/30 text-gold">
            {tool.priceRange}
          </Badge>
        </div>
      </div>
    </motion.div>
  );
}

// ============================================================
// Technique Card (Tab 3)
// ============================================================
function TechniqueCard({
  tech,
  index,
}: {
  tech: SoundTechnique;
  index: number;
}) {
  const [expanded, setExpanded] = React.useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.4, delay: (index % 3) * 0.05 }}
      className="glass-card glow-border p-6 text-start"
      
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-gold font-bold text-xs">
              {String(index + 1)}
            </span>
            <h3 className="text-xl font-bold text-gold">{tech.name}</h3>
          </div>
          <p className="text-sm text-gray-300 leading-relaxed">
            {tech.description}
          </p>
        </div>
        <Badge
          variant="outline"
          className="border-cyan-400/30 text-cyan-200 shrink-0"
        >
          <Clock className="w-3 h-3 ms-1" />
          {tech.duration}
        </Badge>
      </div>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="pt-3 border-t border-white/5 space-y-3 text-sm">
              <div>
                <div className="text-xs text-gold/80 mb-2">الخطوات</div>
                <ol className="space-y-2">
                  {tech.steps.map((s, i) => (
                    <li
                      key={i}
                      className="text-gray-400 flex items-start gap-2"
                    >
                      <span className="text-purple-300 font-bold text-xs bg-purple-500/10 rounded-full w-6 h-6 flex items-center justify-center shrink-0 mt-0.5">
                        {String(i + 1)}
                      </span>
                      <span className="leading-relaxed">{s}</span>
                    </li>
                  ))}
                </ol>
              </div>
              <div>
                <div className="text-xs text-gold/80 mb-1">الفوائد</div>
                <ul className="space-y-1">
                  {tech.benefits.map((b, i) => (
                    <li
                      key={i}
                      className="text-gray-400 flex items-start gap-1.5"
                    >
                      <span className="text-cyan-400 mt-1">•</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setExpanded((v) => !v)}
        className="mt-3 text-xs text-purple-300 hover:text-purple-200 transition-colors"
      >
        {expanded ? 'إخفاء التفاصيل' : 'عرض التفاصيل والخطوات'}
      </button>
    </motion.div>
  );
}

// ============================================================
// Meditation Timer (Tab 4)
// ============================================================
function MeditationTimer() {
  const { isPlaying, startTone, stopTone } = useAudioTone();
  const [freqId, setFreqId] = React.useState<string>(String(SACRED_FREQUENCIES[4]!.frequency));
  const [durationMin, setDurationMin] = React.useState<number>(10);
  const [secondsLeft, setSecondsLeft] = React.useState<number>(0);
  const intervalRef = React.useRef<ReturnType<typeof setInterval> | null>(null);
  const completedRef = React.useRef(false);

  const selectedFreq = React.useMemo(
    () =>
      SACRED_FREQUENCIES.find((f) => String(f.frequency) === freqId) ??
      SACRED_FREQUENCIES[0]!,
    [freqId]
  );

  // Format seconds as mm:ss with Arabic-Indic numerals
  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    const toAr = (n: number) =>
      String(n).padStart(2, '0');
    return `${toAr(m)}:${toAr(s)}`;
  };

  // Progress percentage (0 to 1)
  const totalSec = durationMin * 60;
  const progress = totalSec > 0 ? 1 - secondsLeft / totalSec : 0;

  const clearTick = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const handleStart = () => {
    startTone(selectedFreq.frequency, 0.06);
    setSecondsLeft(durationMin * 60);
    clearTick();
    intervalRef.current = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          completedRef.current = true;
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  React.useEffect(() => {
    if (secondsLeft === 0 && completedRef.current) {
      completedRef.current = false;
      clearTick();
      stopTone();
      toast.success('انتهى التأمل الصوتي');
    }
  }, [secondsLeft, stopTone]);

  const handleStop = () => {
    clearTick();
    stopTone();
    setSecondsLeft(0);
  };

  React.useEffect(() => {
    return () => {
      clearTick();
    };
  }, []);

  // Visual radius for the circular timer
  const R = 110;
  const C = 2 * Math.PI * R;
  const dashOffset = C * (1 - progress);

  return (
    <div className="max-w-2xl mx-auto" >
      <div className="glass-card glow-border p-8 text-center">
        <div className="flex items-center justify-center gap-2 mb-6">
          <Timer className="w-5 h-5 text-gold" />
          <h3 className="text-xl font-bold text-gold">المؤقت الصوتي</h3>
        </div>

        {/* Circular timer display */}
        <div className="relative w-64 h-64 mx-auto mb-6">
          <svg
            className="w-full h-full -rotate-90"
            viewBox="0 0 240 240"
            style={{ direction: 'ltr' }}
          >
            <circle
              cx="120"
              cy="120"
              r={R}
              fill="none"
              stroke="rgba(255,255,255,0.05)"
              strokeWidth="6"
            />
            <circle
              cx="120"
              cy="120"
              r={R}
              fill="none"
              stroke="url(#medGrad)"
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={C}
              strokeDashoffset={dashOffset}
              style={{
                transition: isPlaying
                  ? 'stroke-dashoffset 1s linear'
                  : 'none',
              }}
            />
            <defs>
              <linearGradient id="medGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#2dd4bf" />
                <stop offset="100%" stopColor="#8b5cf6" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div className="text-4xl font-bold text-gradient-purple font-mono">
              {isPlaying || secondsLeft > 0
                ? formatTime(secondsLeft)
                : formatTime(totalSec)}
            </div>
            <div className="text-xs text-gray-500 mt-2">
              {isPlaying ? 'جاري التأمل...' : 'جاهز للبدء'}
            </div>
            {isPlaying && (
              <div className="mt-3 flex items-center gap-1.5 text-cyan-300 text-xs">
                <Volume2 className="w-3 h-3 animate-pulse" />
                <span dir="ltr">
                  {selectedFreq.arabicFreq} هرتز
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Frequency selector */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6 text-start">
          <div>
            <label className="block text-xs text-gold/80 mb-2">
              اختر التردد المقدس
            </label>
            <Select value={freqId} onValueChange={setFreqId} disabled={isPlaying}>
              <SelectTrigger className="glass-input w-full" dir="rtl">
                <SelectValue placeholder="اختر التردد" />
              </SelectTrigger>
              <SelectContent >
                {SACRED_FREQUENCIES.map((f) => (
                  <SelectItem key={f.frequency} value={String(f.frequency)}>
                    <span dir="ltr" style={{ marginInlineStart: 8 }}>
                      {f.arabicFreq} هرتز
                    </span>
                    {' - '}
                    {f.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <label className="block text-xs text-gold/80 mb-2">
              مدة التأمل
            </label>
            <Select
              value={String(durationMin)}
              onValueChange={(v) => setDurationMin(Number(v))}
              disabled={isPlaying}
            >
              <SelectTrigger className="glass-input w-full" dir="rtl">
                <SelectValue placeholder="اختر المدة" />
              </SelectTrigger>
              <SelectContent >
                {MEDITATION_DURATIONS.map((d) => (
                  <SelectItem key={d.minutes} value={String(d.minutes)}>
                    {d.arabicLabel}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Controls */}
        <div className="flex justify-center gap-3">
          {!isPlaying ? (
            <Button
              onClick={handleStart}
              className="btn-gradient-purple px-8 py-3 text-base font-semibold"
            >
              <Play className="w-5 h-5 ms-2" />
              ابدأ التأمل
            </Button>
          ) : (
            <Button
              onClick={handleStop}
              variant="destructive"
              className="px-8 py-3 text-base font-semibold"
            >
              <Square className="w-5 h-5 ms-2" />
              إيقاف
            </Button>
          )}
        </div>

        <p className="text-xs text-gray-500 mt-6 leading-relaxed">
          استلق في مكان هادئ وأغمض عينيك واستسلم للنغمة المقدسة. يفضل استخدام
          سماعات الرأس للحصول على تأثير أعمق. لا ترفع الصوت عاليا إذ يكفي حدث
          المسمع الخافت.
        </p>
      </div>
    </div>
  );
}

// ============================================================
// Main Section
// ============================================================
export function SoundHealingSection() {
  const { isPlaying, startTone, stopTone } = useAudioTone();
  const [currentFreq, setCurrentFreq] = React.useState<number | null>(null);

  const handleToggleFreq = (freq: SacredFrequency) => {
    if (currentFreq === freq.frequency && isPlaying) {
      stopTone();
      setCurrentFreq(null);
    } else {
      startTone(freq.frequency, 0.07);
      setCurrentFreq(freq.frequency);
      toast.success(`تشغيل ${freq.arabicFreq} هرتز`);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl" dir="rtl">
      <SectionHeader
        section={sectionMeta}
      />

      <Tabs dir="rtl" defaultValue="freqs" className="w-full">
        <TabsList className="glass-card p-1.5 grid grid-cols-2 md:grid-cols-4 gap-1 mb-8">
          <TabsTrigger value="freqs" className="flex items-center gap-2">
            <AudioWaveform className="w-4 h-4" />
            <span className="hidden sm:inline">الترددات المقدسة</span>
            <span className="sm:hidden">الترددات</span>
          </TabsTrigger>
          <TabsTrigger value="tools" className="flex items-center gap-2">
            <Music className="w-4 h-4" />
            <span className="hidden sm:inline">أدوات الصوت</span>
            <span className="sm:hidden">الأدوات</span>
          </TabsTrigger>
          <TabsTrigger value="techs" className="flex items-center gap-2">
            <Activity className="w-4 h-4" />
            <span className="hidden sm:inline">تقنيات الشفاء</span>
            <span className="sm:hidden">التقنيات</span>
          </TabsTrigger>
          <TabsTrigger value="meditate" className="flex items-center gap-2">
            <Timer className="w-4 h-4" />
            <span className="hidden sm:inline">التأمل الصوتي</span>
            <span className="sm:hidden">التأمل</span>
          </TabsTrigger>
        </TabsList>

        {/* Tab 1 — Sacred Frequencies */}
        <TabsContent value="freqs">
          <div className="mb-6 text-center">
            <p className="text-gray-400 max-w-3xl mx-auto leading-relaxed">
              الترددات المقدسة هي ذبذبات صوتية اكتشفها القدماء تعيد توازن الجسد
              والروح. اختر ترددا واضغط زر التشغيل لتسمع نغمته النقية عبر مكبر
              الصوت. استعملها بهدوء في مكان خال من الضجيج.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {SACRED_FREQUENCIES.map((f, i) => (
              <FrequencyCard
                key={f.frequency}
                freq={f}
                index={i}
                isCurrent={currentFreq === f.frequency && isPlaying}
                onToggle={() => handleToggleFreq(f)}
              />
            ))}
          </div>
          {isPlaying && (
            <div className="fixed bottom-6 start-1/2 -translate-x-1/2 rtl:translate-x-1/2 z-40">
              <div className="glass-card glow-border px-5 py-3 flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                <span className="text-sm text-cyan-200">
                  نغمة فعالة الآن
                </span>
                <button
                  onClick={() => {
                    stopTone();
                    setCurrentFreq(null);
                  }}
                  className="text-rose-300 hover:text-rose-200 text-xs"
                >
                  إيقاف
                </button>
              </div>
            </div>
          )}
        </TabsContent>

        {/* Tab 2 — Sound Tools */}
        <TabsContent value="tools">
          <div className="mb-6 text-center">
            <p className="text-gray-400 max-w-3xl mx-auto leading-relaxed">
              أدوات الصوت الشفائية أدوات قديمة صنعت لتحريك الطاقة الراكدة في
              الجسد والروح. لكل أداة ترددها الخاص وطريقته في إيقاظ الوعي. تعرف
              على أهم ثماني أدوات يستعملها المعالجون بالصوت.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {SOUND_TOOLS.map((t, i) => (
              <SoundToolCard key={t.id} tool={t} index={i} />
            ))}
          </div>
        </TabsContent>

        {/* Tab 3 — Techniques */}
        <TabsContent value="techs">
          <div className="mb-6 text-center">
            <p className="text-gray-400 max-w-3xl mx-auto leading-relaxed">
              تقنيات الشفاء بالصوت أساليب مدروسة تستعمل الصوت بنية محددة
              لاستهداف خلل ما أو إذابة عقدة في النفس. اختر التقنية التي تناسب
              حاجتك واتبع خطواتها بترتيب.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {SOUND_TECHNIQUES.map((t, i) => (
              <TechniqueCard key={t.id} tech={t} index={i} />
            ))}
          </div>
        </TabsContent>

        {/* Tab 4 — Meditation Timer */}
        <TabsContent value="meditate">
          <div className="mb-6 text-center">
            <p className="text-gray-400 max-w-3xl mx-auto leading-relaxed">
              اختر ترددا من الترددات المقدسة ومدة تناسب وقتك ثم اضغط ابدأ.
              سيتولد النغم عبر مكبر صوت متصفحك ويمضي المؤقت في دائرة هادئة حتى
              ينتهي التأمل تلقائيا.
            </p>
          </div>
          <MeditationTimer />
          <div className="max-w-2xl mx-auto mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="glass-card p-4 text-center stagger-item">
              <Brain className="w-6 h-6 text-purple-300 mx-auto mb-2" />
              <div className="text-xs text-gold/80 mb-1">للتركيز</div>
              <div className="text-sm text-gray-300">
                جرب تردد 741 هرتز لمدة عشر دقائق
              </div>
            </div>
            <div className="glass-card p-4 text-center stagger-item">
              <Heart className="w-6 h-6 text-rose-300 mx-auto mb-2" />
              <div className="text-xs text-gold/80 mb-1">للقلب</div>
              <div className="text-sm text-gray-300">
                جرب تردد 639 هرتز لمدة خمس عشرة دقيقة
              </div>
            </div>
            <div className="glass-card p-4 text-center stagger-item">
              <Wind className="w-6 h-6 text-cyan-300 mx-auto mb-2" />
              <div className="text-xs text-gold/80 mb-1">للنوم</div>
              <div className="text-sm text-gray-300">
                جرب تردد 432 هرتز لمدة عشرين دقيقة
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
